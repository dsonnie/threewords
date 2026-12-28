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
];

// Flat map the letter scores for O(1) lookups
const LETTER_SCORES = new Map<string, number>(
    LETTER_TIERS.flatMap((tier) =>
        tier.letters.map((letter) => [letter.toUpperCase(), tier.points] as const)
    )
);

export function getLetterScore(letter:string): number {
    return LETTER_SCORES.get(letter.toUpperCase()) ?? 0;
}

// Word Score formula is sum of letter scores multiplied by word length
export function getWordScore(word: string): number {
    let score = 0;
    let multiplier = word.length;

    for (const letter of word) {
        if (getLetterScore(letter) > 0)
            score += getLetterScore(letter);
        else
            // invalid characters don't contribute to word-length multiplier
            multiplier--;
    }
    return (score * multiplier);
}

// Verify a word can be spelled with the current letter bank
export function canSpell(word: string, letterBank: string): boolean {
    
    // Sanity checks
    if (word.length < 1 ) return false;
    if (word.length > letterBank.length ) return false;
    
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

