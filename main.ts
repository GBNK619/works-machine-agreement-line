import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

// One line, exactly 123 characters, no trailing newline.
const ENTRY =
  "It works on my machine because my machine has seen things your CI never will, and we have an agreement not to discuss them.";

async function main(): Promise<void> {
  if ([...ENTRY].length !== 123 || ENTRY.endsWith("\n")) {
    throw new Error("entry must be exactly 123 characters with no trailing newline");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";

  await mkdir(outputDir, { recursive: true });
  await writeFile(resolve(outputDir, "entry.txt"), ENTRY, {
    encoding: "utf8",
  });
}

await main();
