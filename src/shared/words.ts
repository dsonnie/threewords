interface LetterTier {
    readonly points: number;
    readonly letters: readonly string[];
}

// Letter scoring
const LETTER_TIERS: readonly LetterTier[] = [
    { points: 1,  letters: ['A', 'E', 'I', 'O', 'U', 'L', 'N', 'R', 'S', 'T'] },
    { points: 2,  letters: ['D', 'G'] },
    { points: 3,  letters: ['B', 'C', 'M', 'P'] },
    { points: 4,  letters: ['F', 'H', 'V', 'W', 'Y'] },
    { points: 5,  letters: ['K'] },
    { points: 8,  letters: ['J', 'X'] },
    { points: 10, letters: ['Q', 'Z'] },
] as const;

// Flat map the letter scores for O(1) lookups
const LETTER_SCORES = new Map<string, number>(
    LETTER_TIERS.flatMap((tier) =>
        tier.letters.map((letter) => [letter.toUpperCase(), tier.points] as const)
    )
);

// Score a letter
export function getLetterScore(letter:string): number {
    return LETTER_SCORES.get(letter.toUpperCase()) ?? 0;
}

// Score a word
// Current formula is sum of letter scores multiplied by word length
export function getWordScore(word: string): number {
    let score = 0;
    for (const letter of word) {
        score += getLetterScore(letter);
    }
    return (score * word.length);
}

// Verify a word can be spelled with the current letter bank
export function canSpell(word: string, letterBank: string): boolean {
    // Get letter counts for letterBank
    const available = new Map<string, number>();
    for (const letter of letterBank.toUpperCase()) {
        available.set(letter, (available.get(letter) ?? 0) + 1);
    }  

    // Consume letters from target word
    for (const letter of word.toUpperCase()) {
        const count = available.get(letter) ?? 0;
        if (count === 0) {
            return false; // Not enough tiles with this letter
        }
        // Decrement this letter's count
        available.set(letter, count - 1);
    }
    // Word was spelled successfully
    return true;
}

