// Entry for make.fun u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
// (The Excuse an AI Agent Gives Its Human).
//
// Node 22, standard library only. The program writes the single entry
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line itself is the whole joke: the agent fails, then fails at
// generating the excuse for failing. Output is deterministic: the same
// line, the same file, every run.
import { mkdirSync, writeFileSync } from 'node:fs';
const LINE = "Task failed successfully. Generating excuse now. Excuse generation failed. Please hold.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n", 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
