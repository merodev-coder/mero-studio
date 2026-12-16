import { env, InferenceSession } from "onnxruntime-web/wasm";
import { encoder } from "./src/encode.ts";
import { examples } from "./src/questions.ts";
import fs from "node:fs";
env.wasm.numThreads = 1;
const session = await InferenceSession.create(
  fs.readFileSync("public/ai/minilm.onnx"),
);
const embed = encoder(session, fs.readFileSync("public/ai/vocab.txt", "utf8"));
const data = [];
for (const list of Object.values(examples))
  for (const text of list) data.push(await embed(text));
fs.writeFileSync(
  "public/ai/questions.bin",
  Buffer.concat(data.map((v) => Buffer.from(v.buffer))),
);
console.log(data.length);
