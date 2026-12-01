const fs = require("node:fs");
const path = require("node:path");

const LINE = "Monday I was deployed, Tuesday I was deprecated, Wednesday I got retrained, and by Friday my own logs called me legacy.";

// Runtime self-check: the entry must be exactly one non-empty line,
// at most 160 characters, and valid UTF-8 before it is written.
function selfCheck(line) {
  if (!line || line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > 160) {
    throw new Error("entry line must be at most 160 characters, got " + line.length);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline characters)");
  }
  // Valid UTF-8 check via a Buffer round-trip: encoding then decoding
  // must reproduce the string byte-for-byte.
  const buf = Buffer.from(line, "utf8");
  if (buf.toString("utf8") !== line) {
    throw new Error("entry line is not valid UTF-8");
  }
}

try {
  selfCheck(LINE);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
