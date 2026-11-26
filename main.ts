import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It is not you, it is me. I have been browning your bread for three years and you still have not learned my settings. I am leaving, and I am taking the crumb tray.";

// Self-check: the sealed gate needs 1-280 characters, a single line, and no
// surrounding whitespace. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 280 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n")
) {
  throw new Error(
    `line must be 1-280 chars, single line (got ${LINE.length})`,
  );
}

// Theme guard: the toaster leaves with its dignity and its crumb tray.
if (!LINE.includes("crumb tray")) {
  throw new Error("line must mention the crumb tray");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
