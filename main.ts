import * as fs from "node:fs";

const review =
  "One star: he stays up all night for a job that pays in rent, not salmon, and dates people who won't share the bed. The only good decision he's made is me.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
