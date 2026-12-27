// Node 22 entrypoint: copies game/, screenshots/ and dossier.json to /output
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
cpSync("game", "/output/game", { recursive: true });
cpSync("screenshots", "/output/screenshots", { recursive: true });
writeFileSync("/output/dossier.json", JSON.stringify({ app: "BotArena", entry: "game/index.html", deterministic: true }, null, 2));
