# delphitools mobile

Mobile-first, privacy-first browser tools. Inspired by [delphitools](https://tools.rmv.fyi/) — no logins, no tracking, everything runs in your browser.

Scaffolded from an iOS UX redesign concept, then extended with 2D/3D models, VRM export, and AI prompt packs (character sheets & ink-twin dual compositions).

## Quick start

```bash
cd delphitools-mobile
npm install
npm run dev
```

Open the printed URL (default `http://localhost:5173`). Use DevTools device mode or your phone on the same network.

```bash
npm run build    # typecheck + production build → dist/
npm run preview  # serve dist/
npm run lint     # oxlint
```

## Features

| Route | Tool | Notes |
|-------|------|--------|
| `/` | Home | Search, categories, featured cards |
| `/models` | **2D / 3D Models** | Layered sprites (PNG/SVG/JSON) · meshes (OBJ/GLB) · VRM |
| `/prompts` | **Prompt Pack** | **90s Ref×3** · Vlog · 情景再现 · Image→Prompt · Ink Twin · 角色卡 |
| `/svg` | SVG AI Editor | Prompt → shape, morph, SVG export |
| `/pixel` | Pixel Studio | 32×32 RPG canvas, PNG export |
| `/sfx` | SFX Library | BBC-style catalog, Web Audio, WAV |
| `/daw` | Ardour DAW | Multi-track companion, session JSON |
| `/export/blender` | Blender package | Scene stub export |
| `/unity` | Wireframe → Unity | Orbit mesh, OBJ / Unity JSON / VRM |
| `/export/vrm` | VRM → VRoid | VRM 0.0 humanoid + Hub/Studio handoff |
| `/tools/palette` | Palette Genny | CSS variables |
| `/tools/qr` | QR Genny | Offline pattern preview |

### Prompt Pack (`/prompts`)

- **Ink Twin** — photoreal subject + charcoal wall-doodle twin (your structured JSON pack). Formats `9:16` (dance) / `4:5` (feed), pose rolls, wall color, prose or JSON, copy & download.
- **Character Sheet** — “角色说明书” template (turnaround, expressions, micro-expressions, clothing detail). Editable fields → filled prompt.

Attach a reference photo in your image model; packs lock identity (face, hair, outfit) and avoid invented details.

### VRM / VRoid

- Local **VRM 0.0** (glTF + humanoid bones). Browser cannot inject into desktop VRoid Studio — download `.vrm`, then File → Open / Import, or upload on [VRoid Hub](https://hub.vroid.com/).

## Design system

- Cream `#f5f0e8` · green `#3d6b4f`
- Large touch targets · bottom tabs · max-width phone shell (480px)
- Optional dark theme toggle (stored as `dt-theme`)

## Stack

- Vite · React 19 · TypeScript
- React Router · Tailwind CSS v4 · Lucide
- Web Audio API (SFX / DAW)

## Privacy

No analytics, accounts, or server-side tool logic. Synthesis and exports stay on-device.

## License

[MIT](./LICENSE) — see `LICENSE` for full text.

## Project layout

```
src/
  components/   # shell, nav, cards
  data/         # tools catalog, models, prompt packs
  lib/          # audio, download, vrm, 2d/3d helpers
  pages/        # route screens
```

## Credits / inspiration

- [delphitools](https://tools.rmv.fyi/) — privacy-first browser tools
- Character sheet workflow ideas shared publicly on X (role-card / 角色卡 structure)
- Ink Twin dual composition prompt structure (real subject + charcoal twin)
