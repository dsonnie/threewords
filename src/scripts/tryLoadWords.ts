import { loadWords } from "./loadWords.ts"

let loadedWords = await loadWords("words.tsv");
console.log(loadedWords);