import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Milo the Orange Cat and the Rain Lantern: a repeatable AI video formula.
// One character sheet, one seed, one voice and one look, carried scene to scene.
const LINES: string[] = [
  "MILO FORMULA — one cat, one voice, one look.",
  "TEMPLATE: [Milo: small orange tabby, big green eyes, blue knitted scarf] + [action] + [place, time] + [warm light] + [slow push-in] + [sound].",
  "CHAIN: Midjourney v6.1 stills (milo_ref.png) → Runway Gen-4 img2video, seed 481516 → ElevenLabs 'Milo-warm' → CapCut 9:16, 1080x1920, 24fps.",
  "CHARACTER: same sheet, seed 481516, ref image every scene; check scarf, eyes, tail stripes before rendering.",
  "SOUND: one voice per character; rain -18dB, same 8-bar piano loop 72bpm C major, Milo meows warm tenor only.",
  "QUALITY: Pixar-style 3D, soft warm light, motion 5/10, no cuts inside a scene.",
  "S1 7pm Maple Lane: Milo walks alone in gentle rain, lantern unlit.",
  "S2 7:12pm: lantern flares warm gold, rain turns to sparkles, Milo gasps.",
  "S3 7:20pm: under one big red umbrella Milo shares the light with Pip the sparrow and Nori the frog — glow doubles.",
  "CARRY: last frame of each scene seeds the next; same seed, ref, voice, LUT.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINES.join("\n"), "utf8");
