import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const LEAD = "SEC Declares Crypto Officially Dead, Then Fines the Corpse $4.2 Billion for ";
const TAIL = "Trading Without a License";
const HEADLINE = LEAD + TAIL;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HEADLINE, "utf8");
