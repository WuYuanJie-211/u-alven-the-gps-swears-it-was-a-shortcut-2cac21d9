import * as fs from "fs";

const line =
  "At exit 12 I panicked, rerouted through a cemetery, and blamed the traffic \u2014 the traffic was three ducks and a tractor.";

const outPath = "/output/entry.txt";
if (line.length === 0 || line.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
}
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
