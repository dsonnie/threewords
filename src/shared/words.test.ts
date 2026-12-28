import { test } from "node:test"
import assert from "node:assert/strict"
import { getWordScore, canSpell } from "./words.ts"

test("Score word COACH", () => {
    assert.equal(getWordScore("COACH"), 60);
});

test("Score word LOCATE", () => {
    assert.equal(getWordScore("LOCATE"), 48);
});

test("getWordScore is case insensitive", () => {
    assert.equal(getWordScore("LocatE"), 48);
});

test("getWordScore ignores invalid characters", () => {
    assert.equal(getWordScore("LOCATE3"), 48);
});

test("Can Spell COOL from CHOCOLATE", () => {
    assert.equal(canSpell("COOL", "CHOCOLATE"), true);
});

test("Cannot Spell TOTAL from CHOCOLATE", () => {
    assert.equal(canSpell("TOTAL", "CHOCOLATE"), false);
});

test("canSpell is case insensitive", () => {
    assert.equal(canSpell("cool", "chocolate"), true);
});