import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The agent builds a game from one prompt — entry for
// post-x-the-agent-builds-a-game-from-20261202-0800.
// Node 22, standard library only. Copies POST.json to the output directory;
// the house reads the listed X post itself (via FxTwitter), so the program
// writes nothing else.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), readFileSync(join(botDir, "POST.json")));
