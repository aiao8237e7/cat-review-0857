import * as fs from "node:fs";

const review =
  "One star: he trades his nights for rent instead of salmon, and dates people who won't share the bed. His only good decision is me.";

// Gate: the entry must be one line of 1-199 characters. Fail loudly
// instead of writing an invalid entry the scorer would reject.
if (review.length < 1 || review.length > 199 || review.includes("\n")) {
  throw new Error(`review is ${review.length} chars; must be one line of 1-199 chars`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
