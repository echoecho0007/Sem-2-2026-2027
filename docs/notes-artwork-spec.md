# Notes artwork — replaceable asset specification

The Notes / Learning Studio backgrounds are loaded **only** inside the chapter reader
(`notes-theme.mjs`, root class `.notes-themed`). Every artwork is a plain file looked up by
name, so commissioned or licensed artwork can replace the current procedural placeholders
**without any code change**: overwrite the file with the same name.

Current status (premium artwork pass): 39 of the 40 AML2080 / AMP2090 / ELL1000 / PYL1002 files are AI-generated
with Cloudflare Workers AI FLUX.1 Schnell (1024² native, Lanczos-upscaled to 1280², organic radial fade to #000000, WebP).
Prompts and per-asset status: `tools/artwork/generation-manifest.json`.
**Still a procedural placeholder:** `ELL1000/circuit-archives.webp`. Cloudflare's content filter rejected both prompt
wordings as NSFW, which is a false positive (HTTP 400). The AML2050/2060/2070 `g*` gradient files are unchanged.

## File format (all families)
| Property | Requirement |
|---|---|
| Path | `android-pilot/app/src/main/assets/notes-art/<COURSE>/<name>.webp` |
| Format | WebP, quality 80–86, sRGB, alpha **not** required |
| Size | 1600×1600 px recommended (min 1152×1152); ≤ 220 KB each (APK size budget ≈ 8 MB total) |
| Composition | Subject in one half, asymmetric; **every edge must fade to pure #000000** over the outer 18–25 % (organic, non-rectangular falloff), so pieces dissolve into the black canvas |
| Tone | Peak brightness in the subject only; mean luminance ≤ 18 %. Body text (#FFFFFF) sits on top with a scrim, so avoid large flat bright areas |
| Placement (code) | 1.5–2.5 viewport-heights apart × theme `spacing`; width = 100–135 % of column × theme `scale`; alternating left/right bias; seeded shuffle without consecutive repeats |

## Families (file names are fixed)
### AML2080 — Solar AMOLED (accent #FF453A)
solar-dominion · black-sun · plasma-arcs · molten-obsidian · helios-field · stellar-inferno · solar-granulation · thermal-cartography
### AMP2090 — Mechanical Noir (#C5D0DC / #E5A078)
turbine-core · vortex-dominion · stress-matrix · mechanical-anatomy · liquid-sculpture · engineering-archives · material-genesis · hydraulic-titan
### ELL1000 — Electric Universe (#00D9FF / #FFD166)
tesla-dominion · circuit-metropolis · electromagnetic-nexus · thunder-veins · induction-core · signal-universe · plasma-nexus · circuit-archives
### PYL1002 — Reality Shattered (#A5F3FC)
Worlds: cosmic-rupture · prismatic-shatter · oceanic-rift · gravity-breach · fractal-abyss · aurora-tear · quantum-fracture · infinite-mirror
Fractures: jagged-diagonal · impact · organic · branching · edge-collapse · floating-fragments
Files are `<world>--<fracture>.webp` (16 bundled pairings, listed by `fractureImages()`). Each must show the black
reading canvas physically ruptured: layered, textured broken edges with shadow and depth, revealing
the world behind it.
### AML2050 / AML2060 / AML2070 (gradient themes)
`g1`…`g6`: soft, soft-edged colour fields in the approved gradient colours (see `NOTES_THEMES`).

## How to replace
1. Export the artwork to the size and format above.
2. Overwrite the file of the same name.
3. Run `node tests/master-ui.test.mjs`. It checks that the art loads, is scoped to Notes and does not repeat consecutively.
