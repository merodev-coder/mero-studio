import * as T from "three";

export function mountCat(
  canvas: HTMLCanvasElement,
  state: { moving: boolean; open: boolean; busy: boolean },
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(256, 256, false);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 30);
  camera.position.set(0, 0.1, 8);
  camera.lookAt(0, 0, 0);
  const group = (parent: T.Object3D, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const body = group(scene, 0, -0.12),
    head = group(body, 0, 0.53),
    eyes = group(head);
  const ball = new T.SphereGeometry(1, 32, 24);
  const metal = (color: number) =>
    new T.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.18 });
  const fur = metal(0x323448),
    dark = metal(0x0e101c),
    red = metal(0xe51839),
    pink = metal(0xfe6177),
    silver = metal(0xaab3cc),
    cream = new T.MeshBasicMaterial({ color: 0xfff2bf });
  const mesh = (
    p: T.Object3D,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    geo: T.BufferGeometry = ball,
  ) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    p.add(m);
    return m;
  };
  mesh(body, fur, 0, -0.69, 0, 0.63, 0.71, 0.49);
  mesh(body, dark, 0, -0.81, 0.33, 0.42, 0.46, 0.2);
  mesh(head, fur, 0, 0, 0, 1.04, 0.84, 0.79);
  mesh(head, dark, 0, -0.11, 0.44, 0.92, 0.61, 0.47);
  const limbs: T.Group[] = [];
  for (const s of [-1, 1]) {
    const ear = group(head, 0.66 * s, 0.73);
    ear.rotation.z = -s * 0.31;
    const cone = new T.ConeGeometry(1, 2, 4);
    cone.rotateY(Math.PI / 4);
    mesh(ear, fur, 0, 0, 0, 0.62, 0.64, 0.5, cone);
    mesh(ear, pink, 0, 0.03, 0.17, 0.36, 0.39, 0.33, cone);
    mesh(eyes, cream, 0.36 * s, -0.1, 0.88, 0.104, 0.204, 0.069);
    mesh(head, pink, 0.626 * s, -0.29, 0.765, 0.086, 0.032, 0.03);
    const arm = group(body, s * 0.52, -0.46, 0);
    mesh(arm, fur, s * 0.1, -0.25, 0.13, 0.214, 0.372, 0.23).rotation.z =
      0.3 * s;
    mesh(arm, silver, s * 0.17, -0.43, 0.17, 0.219, 0.088, 0.24).rotation.z =
      0.3 * s;
    const foot = group(body, 0.32 * s, -1.02);
    mesh(foot, dark, 0, -0.28, 0.13, 0.268, 0.26, 0.364);
    mesh(foot, silver, 0, -0.43, 0.14, 0.253, 0.116, 0.352);
    limbs.push(arm, foot);
  }
  const jewel = mesh(
    head,
    red,
    0,
    0.52,
    0.65,
    0.137,
    0.19,
    0.11,
    new T.OctahedronGeometry(),
  );
  jewel.rotation.x = -0.4;
  const curve = (
    p: T.Group,
    mat: T.Material,
    points: number[][],
    radius: number,
  ) =>
    mesh(
      p,
      mat,
      0,
      0,
      0,
      1,
      1,
      1,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v))),
        24,
        radius,
        10,
      ),
    );
  curve(
    head,
    cream,
    [
      [-0.135, -0.32, 0.89],
      [-0.07, -0.36, 0.88],
      [0, -0.314, 0.9],
      [0.07, -0.36, 0.88],
      [0.135, -0.32, 0.89],
    ],
    0.018,
  );
  const tail = group(body, 0.42, -1.09, -0.25);
  curve(
    tail,
    fur,
    [
      [0, 0, 0],
      [0.64, 0.1, 0],
      [0.94, 0.63, 0],
      [0.8, 0.83, 0],
    ],
    0.126,
  );
  mesh(tail, silver, 0.8, 0.83, 0, 0.136, 0.136, 0.136);
  mesh(body, red, 0, -0.235, 0, 0.77, 0.221, 0.67).rotation.z = 0.095;
  mesh(
    body,
    red,
    -0.24,
    -0.445,
    0.482,
    0.353,
    0.367,
    0.169,
    new T.OctahedronGeometry(),
  );
  const scarf = group(body, 0.45, -0.245, -0.24);
  curve(
    scarf,
    red,
    [
      [0, 0, 0],
      [0.45, 0.04, 0],
      [0.84, 0.26, 0],
      [1.1, 0.21, 0],
    ],
    0.124,
  );
  mesh(scarf, red, 0.58, -0.084, 0, 0.535, 0.123, 0.1).rotation.z = -0.19;
  scene.add(new T.HemisphereLight(0xe7f2ff, 0xb59bba, 1.65));
  for (const [x, y, z, c, i] of [
    [-4, 6, 4, 0xffffff, 3],
    [3, 2, -4, 0xb4dbff, 7],
    [-3, -1, -2, 0xfe2641, 3],
  ]) {
    const light = new T.DirectionalLight(c, i);
    light.position.set(x, y, z);
    scene.add(light);
  }
  let frame = 0,
    last = -100,
    clock = 0,
    old = "";
  function animate(now: number) {
    frame = requestAnimationFrame(animate);
    const key = String(state.moving) + state.open + state.busy;
    if (now - last < 33 || (!state.moving && key === old)) return;
    if (state.moving) clock += Math.min(now - last, 66) * 0.001;
    last = now;
    old = key;
    const t = clock,
      walking = !state.open && state.moving && !canvas.matches(":hover");
    const phase = walking ? Math.sin(t * 8) : 0;
    body.position.y = -0.115 + Math.abs(phase) * 0.065;
    body.rotation.y = walking
      ? -0.28 * Math.tanh(6 * Math.sin((t * Math.PI) / 12))
      : 0;
    head.rotation.z = state.busy ? 0.19 : Math.sin(t * 2) * 0.048;
    head.rotation.x = state.open ? -0.14 : Math.sin(t * 3) * 0.044;
    eyes.scale.y = t % 3.7 > 3.56 ? 0.08 : 1;
    tail.rotation.z = Math.sin(t * 2) * 0.23;
    scarf.rotation.z = Math.sin(t * 5) * 0.1;
    limbs.forEach(
      (l, i) => (l.rotation.x = phase * [0.56, -0.61, -0.56, 0.61][i]),
    );
    renderer.render(scene, camera);
  }
  animate(0);
  return () => {
    cancelAnimationFrame(frame);
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
  };
}
