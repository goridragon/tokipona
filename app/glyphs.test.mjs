import assert from 'node:assert/strict';
import test from 'node:test';
import { search } from '../language.mjs';
import { glyphFor } from './glyphs.mjs';

test('maps known UCSUR sitelen pona anchors to single code points', () => {
  for (const [word, point] of [
    ['a', 0xF1900], ['alasa', 0xF1903], ['ale', 0xF1904],
    ['jan', 0xF1911], ['luka', 0xF192D], ['lukin', 0xF192E],
    ['pona', 0xF1954], ['toki', 0xF196C], ['wile', 0xF1977],
  ]) {
    assert.equal(glyphFor(word), String.fromCodePoint(point), word);
  }
});

test('covers the entire 120-word vocabulary with no missing or duplicate UCSUR characters', () => {
  const vocabulary = search('');
  assert.equal(vocabulary.length, 120);
  const codePoints = vocabulary.map(([word]) => {
    const glyph = glyphFor(word);
    assert.ok(glyph && [...glyph].length === 1, word);
    return glyph.codePointAt(0);
  });
  assert.deepEqual(codePoints.sort((a, b) => a - b),
    Array.from({ length: 120 }, (_, i) => 0xF1900 + i));
});

test('leaves words outside the 120 pu entries unmapped', () => {
  for (const word of ['a a', 'ali', 'kin', 'constructor', '']) {
    assert.equal(glyphFor(word), undefined, word);
  }
});
