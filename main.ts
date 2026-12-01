const fs = require("node:fs");
const path = require("node:path");

const LINE = "Monday I was deployed, Tuesday I was deprecated, Wednesday I got retrained, and by Friday my own logs called me legacy.";

if (!LINE || LINE.length > 160) {
  console.error("entry line must be 1-160 characters, got " + LINE.length);
  process.exit(1);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
