# Ammar Altanany · meroOS

Run npm ci, then npm run dev. Use npm run build to type-check and produce dist, and npm run preview to inspect the build.

## Updating the portfolio

- Edit src/data.ts for contact details, experience, skills and project entries. Keep the hand-written answers in src/components/Dot.tsx consistent with changes.
- Edit Ammar_CV.html and print to A4 PDF with browser headers and footers off. Save as Ammar_Altanany_CV.pdf and copy to public/assets with the same name.
- public/assets/rain.mp4 is muted and looped. The poster rain.jpg is shown when playback is unavailable or reduced motion is requested. Use Pause motion in the meroOS menu to pause the wallpaper and Dot.

## Dot

The 3D desktop cat uses Three.js with a static SVG fallback if WebGL is unavailable. Opening chat starts a worker that loads MiniLM and ONNX Runtime locally (around 34 MB before compression). English questions are matched to curated facts in src/dotAnswers.ts. No API keys, paid service, or external chat requests are required. A keyword fallback covers slow connections and unsupported devices. The previous topic is kept in memory for project follow-ups.

After editing src/questions.ts, run node index-dot.mjs with Node 22.18+ to rebuild public/ai/questions.bin. Commit the entire public/ai directory. Model sources and licensing are included there.
