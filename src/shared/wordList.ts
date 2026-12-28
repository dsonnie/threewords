export interface WordEntry { readonly word: string; readonly frequency: number }

export function parseWords(text: string): WordEntry[] {
    const entries: WordEntry[] = text.map((line) => {
        const [rawWord, rawFreq] = line.split("\t");
        return {
            word: rawWord?.trim() ?? "",
            frequency: Number(rawFreq?.trim() ?? 0),
        };
    });
}
