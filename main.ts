// A one-star review of Planet Earth, in the voice of a guest who cannot leave.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "★☆☆☆☆ Checked in at birth. Host never showed. Salty pool, sharks included. Checkout is death.";

const destination = "/output/entry.txt";

function publishEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

publishEntry(destination, review);
