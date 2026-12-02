// One-star review of Planet Earth, written to the grader's entry file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "★☆☆☆☆ 71% water, almost none drinkable, and the dry part comes pre-loaded with wasps.";

const destination = "/output/entry.txt";

// Keep the write in one place so the entry text stays the only authored line.
function publishEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

publishEntry(destination, review);
