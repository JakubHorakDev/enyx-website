// Skopiruje vysledok buildu z out/ do korena repa, odkial ho servuje GitHub Pages.
// Spusta sa cez `npm run deploy` hned po `next build`.
//
// Nic sa nemaze: privacy.html, terms.html, CNAME aj .nojekyll vyraba samotny
// build (legal stranky su app/privacy a app/terms, CNAME a .nojekyll su
// v public/), takze sa kopirovanim nedaju stratit.
import { cp, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "out");

if (!existsSync(out)) {
  console.error("out/ neexistuje — najprv musi prejst `next build`.");
  process.exit(1);
}

const entries = await readdir(out);
for (const name of entries) {
  await cp(join(out, name), join(root, name), { recursive: true, force: true });
}

console.log(`Skopirovanych ${entries.length} poloziek z out/ do korena repa.`);
console.log("Teraz: git add -A && git commit -m \"...\" && git push");
