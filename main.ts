// Explain Your Job to Grandma in One Line
// One sentence, addressed to Grandma, that names a modern job in plain words
// and lands a laugh; written to /output/entry.txt for the pairwise judge.
// Gate: UTF-8 text of 1-200 characters; the task caps the sentence at 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

// Prompt engineering, translated: polite questions to a clever robot,
// reworded whenever it answers with teenage know-it-all energy.
const line =
  "Grandma, I'm a prompt engineer: I ask a clever robot questions very politely, then reword them when it answers like a know-it-all teenager.";

const words = line.trim().split(/\s+/).length;
if (line.trim().length < 1 || line.length > 200 || words > 25) {
  throw new Error(`line is ${line.length} chars / ${words} words; needs 1-200 chars and at most 25 words`);
}

// Grandma gets exactly the one sentence, nothing before or after it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/200 chars, ${words}/25 words)`);
