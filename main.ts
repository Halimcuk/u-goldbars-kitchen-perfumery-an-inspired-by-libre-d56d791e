// Kitchen Perfumery: an original inspired-by Libre recipe, one 10 g bottle.
// All ten public notes in grams, 1.70 g aromatics + 8.30 g perfumer's
// alcohol (about 17%, eau de parfum strength), 14-day maceration,
// one patch-test safety note. Gate: 1-800 characters (this text: 774).
// Lavender is the largest share and carries from top into the heart.
import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const recipe = `Libre-inspired kitchen perfume, one 10 g spray bottle (original blend, not the proprietary formula).
Top: lavender oil 0.40 g, mandarin oil 0.20 g, blackcurrant absolute 0.08 g, petitgrain oil 0.12 g.
Heart: orange blossom absolute 0.25 g, jasmine absolute 0.15 g (the lavender carries through).
Base: musk accord 0.20 g, vanilla absolute 0.15 g, cedarwood oil 0.10 g, ambergris accord 0.05 g.
Add perfumer's alcohol 8.30 g. Total 10.00 g.
Mix: weigh base, then heart, then top notes into the bottle on a 0.01 g scale; add the alcohol, cap, and shake 30 seconds.
Macerate: rest capped in a dark, cool cupboard 14 days, shaking once daily for the first 7 days, then spray.
Safety: patch-test one spray on the inner elbow and wait 24 hours; do not use if it itches or reddens.`;

if (recipe.length < 1 || recipe.length > 800) {
  throw new Error(`entry recipe must be 1-800 chars, got ${recipe.length}`);
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${recipe.length}-char recipe to ${join(outDir, "entry.txt")}`);
