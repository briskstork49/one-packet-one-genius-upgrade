import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Brown butter until nutty, whisk in white miso and black vinegar, then crown with charred scallions — the packet broth turns smoky, tangy, and layered like a ramen-shop bowl.";

// The gate refuses whitespace-only entries, so reject any padding too.
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

// This competition caps the entry at 180 characters; enforce that gate here.
if (line.length < 1 || line.length > 180) {
  throw new Error(
    `Entry must be 1-180 characters for this competition, got ${line.length}`,
  );
}

if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
