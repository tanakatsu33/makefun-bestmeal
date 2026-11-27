// make.fun entry: "The Best Meal You Ever Had" (program/v1, judged text).
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence, built from its three beats; joined it must stay byte-identical.
const ENTRY = [
  // The dish and the place.
  "My grandmother's miso soup, eaten at her chipped table",
  // The accident that made the evening happen.
  " the night my flight home was cancelled",
  // The farewell, and the snow that closes the scene.
  " — the last bowl she ever made me, while snow quietly erased the road.",
].join("");

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 code points, got ${length}`);
  }
  // Any Unicode line terminator would break the single-line requirement.
  if (/[\n\v\f\r\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry must not contain line breaks");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
