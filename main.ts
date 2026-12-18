// Copies game/ + screenshots/ to /output and writes dossier.json.
// Node 22, standard library only. Run twice -> identical bytes.
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync("game", join(out, "game"), { recursive: true });
cpSync("screenshots", join(out, "screenshots"), { recursive: true });

function list(dir: string, base = ""): string[] {
  return readdirSync(dir).sort().flatMap((n) => {
    const p = join(dir, n), rel = base ? `${base}/${n}` : n;
    return statSync(p).isDirectory() ? list(p, rel) : [rel];
  });
}
const dossier = {
  title: "Emberfall Duels",
  description: "A tiny original browser card duel: strike, shield, poison and draw against Ashgore the Cinder Ogre.",
  entry: "game/index.html",
  files: [...list("game", "game"), ...list("screenshots", "screenshots")].sort(),
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("wrote", join(out, "dossier.json"));
