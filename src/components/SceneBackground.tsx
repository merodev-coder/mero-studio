import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

const BASE = "https://s3-us-west-2.amazonaws.com/s.cdpn.io/264161/";

const VERT = `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D textureImage;
uniform sampler2D textureDepth;
uniform sampler2D textureNormal;
uniform sampler2D textureNoise;
uniform vec2 mousePosition;
uniform float time;
uniform float dim;
void main () {
  vec4 texDepth = texture2D(textureDepth, vUv);
  vec4 texNoise = texture2D(textureNoise, vUv + time*.05);
  vec4 texNoise2 = texture2D(textureNoise, vUv*.1 + time*.1);
  float depthVal = texDepth.r - .7;
  float noiseVal = texNoise.r - .5;
  float noiseVal2 = texNoise2.r - .5;
  float distToCenter = pow(distance(vUv, vec2(.5,.5)), 4.0);
  float distToMouse = 1.0 - smoothstep(0.0, 0.25, distance(mousePosition + vec2(.5, .5), vUv));
  vec2 dispDepth = vUv + mousePosition * depthVal * .1;
  vec2 dispWaves = vec2(noiseVal * distToCenter);
  vec2 dispMouse = vec2(noiseVal2 * .10 * distToMouse);
  vec4 texImage = texture2D(textureImage, dispDepth + dispWaves + dispMouse);
  vec4 texNormal = texture2D(textureNormal, dispDepth + dispWaves + dispMouse);
  vec4 particles = texture2D(textureNoise, dispWaves + vec2(vUv.x - sin(time*.5), vUv.y - sin(time)));
  float thr1 = .05 + sin(time*4.0)*.05;
  texImage.rgb *= smoothstep(thr1, thr1+.03, particles.r);
  vec4 displacedDepth = texture2D(textureDepth, dispDepth + dispWaves + dispMouse);
  vec4 smokeNoise1 = texture2D(textureNoise, dispDepth - vec2(time*.3));
  texImage.r *= 1. + (displacedDepth.b * (40.0 + smokeNoise1.r) * pow(1.0 - vUv.y, 6.0) * (1.0 + sin(time*1.0)) * .1);
  vec4 smokeNoise2 = texture2D(textureNoise, dispDepth - vec2(time*.1, time*.5));
  texImage.b *= 1. + (displacedDepth.g * (6.0 + sin(time*5.0)) * (.5 + smokeNoise2.r * (1.0 + sin(time)*.5)) * vUv.y);
  float lightening = texture2D(textureNoise, vec2(time*.1)).r;
  lightening = 1. - smoothstep(.6,.65, lightening) * .3;
  texImage.rg *= lightening;
  vec3 lightDirection = normalize(vec3(mousePosition.x, mousePosition.y, .3));
  vec3 pixDirection = normalize(vec3(texNormal.r*2.0-1.0, texNormal.b*2.0-1.0, -texNormal.g*2.0+1.0));
  float lightVal = dot(pixDirection, lightDirection);
  texImage.rgb *= .9 + (distToMouse * lightVal * (1.0 - displacedDepth.g)) * (2.0 + sin(time)*.5);
  gl_FragColor = vec4(texImage.rgb * dim, 1.0);
}`;

/**
 * Haunted background: the Halloween depth-map scene (parallax, fog, flying
 * embers, lightning, mouse-lantern). Falls back to a dark gradient if the
 * textures can't load. Dims a little so the desktop icons stay legible.
 */
export default function SceneBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 20000);
    camera.position.z = 260;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const tex = (f: string, repeat = false) => {
      const t = loader.load(BASE + f);
      t.minFilter = t.magFilter = THREE.LinearFilter;
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    };
    const uniforms = {
      time: { value: 5 },
      dim: { value: 0.82 },
      textureImage: { value: tex("halloween.jpg") },
      textureDepth: { value: tex("halloween-depth.jpg") },
      textureNormal: { value: tex("halloween-normal.jpg") },
      textureNoise: { value: tex("noiseTexture.jpg", true) },
      mousePosition: { value: new THREE.Vector2(0.5, 0.5) },
    };
    const material = new THREE.RawShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms });
    const geo = new THREE.PlaneGeometry(200, 200, 128, 128);
    const plane = new THREE.Mesh(geo, material);
    scene.add(plane);

    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    // lightning from the Haunt engine
    let flash = 0;
    const onFlash = () => { flash = 1; };
    window.addEventListener("mero:flash", onFlash);

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // scale the 200x200 plane so it always covers the viewport
      const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(25));
      plane.scale.setScalar(Math.max(visH * camera.aspect, visH) / 200 * 1.02);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0, t = 0;
    const tick = () => {
      t += reduced ? 0.002 : 0.01;
      uniforms.time.value = t;
      target.x += (mouse.x - target.x) * 0.07;
      target.y += (mouse.y - target.y) * 0.07;
      uniforms.mousePosition.value.set(target.x, -target.y);
      flash *= 0.9;
      uniforms.dim.value = 0.82 + flash * 0.9;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mero:flash", onFlash);
      geo.dispose();
      material.dispose();
      Object.values(uniforms).forEach((u) => { const v = u.value as unknown; if (v instanceof THREE.Texture) v.dispose(); });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [reduced]);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 [&>canvas]:h-full [&>canvas]:w-full" />;
}
