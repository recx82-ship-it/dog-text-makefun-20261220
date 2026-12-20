// The Funniest Text Your Dog Would Send You — at most 160 characters. Revised after check.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "URGENT: the vacuum is back, I have hidden behind the sofa, and if I don't make it, the treats under the sink are yours to avenge.";
if (line.length > 160) throw new Error(`Line is ${line.length} chars, limit is 160.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
