const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export function countVowels(word: string): number {
    let count = 0;
    for (const letter of word) {
        if (VOWELS.has(letter)) count++;
    }
    return count;
}

