import { test } from "node:test"
import assert from "node:assert/strict"
import { countVowels } from "./vowels.ts"


test("Counts repeated vowels separately", () => {
    assert.equal(countVowels("COOL"), 2);
});