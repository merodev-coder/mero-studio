import { env, InferenceSession } from "onnxruntime-web/wasm";
import { encoder } from "./encode";
import { examples } from "./questions";
env.wasm.numThreads = 1;
env.wasm.wasmPaths = {
  mjs: new URL(
    "../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.mjs",
    import.meta.url,
  ).href,
  wasm: new URL(
    "../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm",
    import.meta.url,
  ).href,
};
const labels = Object.entries(examples).flatMap(([name, questions]) =>
  questions.map(() => name),
);
const ready = Promise.all([
  InferenceSession.create("/ai/minilm.onnx", { executionProviders: ["wasm"] }),
  fetch("/ai/vocab.txt").then((r) => r.text()),
  fetch("/ai/questions.bin").then((r) => r.arrayBuffer()),
])
  .then(([session, vocab, data]) => ({
    embed: encoder(session, vocab),
    vectors: new Float32Array(data),
  }))
  .catch(() => null);
self.onmessage = async ({ data }) => {
  try {
    const model = await ready;
    if (!model) throw Error();
    const query = await model.embed(data.text);
    let score = -1,
      topic = "decline";
    labels.forEach((label, i) => {
      const similarity = query.reduce(
        (s, v, j) => s + v * model.vectors[i * 384 + j],
        0,
      );
      if (similarity > score) {
        score = similarity;
        topic = label;
      }
    });
    self.postMessage({ id: data.id, topic, score });
  } catch {
    self.postMessage({ id: data.id, score: 0 });
  }
};
