import { readFile } from "node:fs/promises"
import path from "node:path"
import { parseWords, type WordEntry} from "../shared/wordList.ts";

const DATA_DIR = process.env.DATA_DIR || "data";

export async function loadWords(fileName: string): Promise<WordEntry[]> {
    const filePath = path.resolve(process.cwd(), DATA_DIR, fileName);
    const content = await readFile(filePath, "utf-8");

    // Parse loaded words and return
    return parseWords(content);
}
