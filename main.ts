import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "I kept the plate turning because the magnetron and I share custody of the heat, and tonight wasn't my weekend.";
// The turntable keeps its side of the arrangement.
const target = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
