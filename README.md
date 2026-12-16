# Ammar Altanany · meroOS

Run npm ci, then npm run dev. Use npm run build to type-check and produce dist, and npm run preview to inspect the build.

## Updating the portfolio

- Edit src/data.ts for contact details, experience, skills and project entries. Keep the hand-written answers in src/components/Dot.tsx consistent with changes.
- Edit Ammar_CV.html and print to A4 PDF with browser headers and footers off. Save as Ammar_Altanany_CV.pdf and copy to public/assets with the same name.
- public/assets/rain.mp4 is muted and looped. The poster rain.jpg is shown when playback is unavailable or reduced motion is requested. The wallpaper button also pauses Dot’s movement.

## Dot

Dot answers English questions from a fixed portfolio knowledge base. It checks the browser’s LanguageModel API for an already available on-device model. Where supported, it can choose an answer by topic ID. No remote API, key or model download is needed. Unsupported browsers, timeouts and errors use local topic matching. Unrecognized wording can be declined. No question history is stored.
