import { Tensor, type InferenceSession } from "onnxruntime-web/wasm";

// BERT uncased WordPiece, followed by normalized mean pooling.
export function encoder(session: InferenceSession, vocabulary: string) {
  const vocab = new Map(vocabulary.split(/\r?\n/).map((w, i) => [w, i]));
  return async (sentence: string) => {
    const ids = [101];
    for (const word of sentence
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .match(/[a-z0-9]+|[^\s]/gu) ?? []) {
      let start = 0;
      const pieces: number[] = [];
      while (start < word.length) {
        let end = word.length,
          id;
        while (end > start) {
          id = vocab.get((start ? "##" : "") + word.slice(start, end));
          if (id !== undefined) break;
          end--;
        }
        if (id === undefined) {
          pieces.splice(0, pieces.length, 100);
          break;
        }
        pieces.push(id);
        start = end;
      }
      ids.push(...pieces);
      if (ids.length >= 63) break;
    }
    ids.push(102);
    const tensor = (a: number[]) =>
      new Tensor("int64", BigInt64Array.from(a.map(BigInt)), [1, a.length]);
    const outputs = await session.run({
      input_ids: tensor(ids),
      attention_mask: tensor(ids.map(() => 1)),
      token_type_ids: tensor(ids.map(() => 0)),
    });
    const values = outputs[session.outputNames[0]].data as Float32Array;
    const result = new Float32Array(384);
    for (let i = 0; i < values.length; i++) result[i % 384] += values[i];
    const length = Math.hypot(...result) || 1;
    return result.map((x) => x / length);
  };
}
