import { readFile } from "node:fs/promises"
import path from "node:path"
import { parseWords, type WordEntry} from "../shared/wordLists.ts";

const DATA_DIR = process.env.DATA_DIR || "/data";

export async function loadWords(fileName: string): Promise<WordEntry[]> {
    const filePath = path.resolve(process.cwd(), DATA_DIR, fileName);
    const content = await readFile(filePath, "utf-8");

    // Split lines and drop blank lines
    const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);

    // Skip header row
    const [headerLine, ...rows] = lines;
    console.log("Headers: ", headerLine.split("\t").map((h) => h.trim()));

    const wordList = parseWords(rows);
    console.log(rows);

}

loadWords("words.tsv");


