export interface WordEntry { readonly word: string; readonly frequency: number }

export function parseWords(text: string): WordEntry[] {

    // Split lines and drop blank lines
    const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);

    if (lines.length === 0) return [];

    // Skip header row
    const [headerLine, ...rows] = lines;
    console.log("Headers: ", headerLine.split("\t").map((h) => h.trim()));

    const entries: WordEntry[] = rows.map((line) => {
        const [rawWord, rawFreq] = line.split("\t");
        return {
            word: rawWord?.trim() ?? "",
            frequency: Number(rawFreq?.trim() ?? 0),
        };
    });

    return entries;
}
