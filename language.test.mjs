import test from 'node:test';
import assert from 'node:assert/strict';
import { translate, search, valid, suggest } from './language.mjs';

test('translates simple sentences and marks the object', () => {
  assert.equal(translate('¡Quiero tomar agua!'), 'mi wile moku e telo.');
  assert.equal(translate('Ella come fruta.'), 'ona li moku e kili.');
  assert.equal(translate('Yo no duermo'), 'mi lape ala.');
  assert.equal(translate('Hola'), 'toki!');
  assert.equal(translate('Te quiero'), 'mi olin e sina.');
  assert.equal(translate('Gracias'), 'pona!');
  assert.equal(translate('Soy feliz'), 'mi pilin pona.');
});
test('composes subjects, conjugated verbs, negation and objects', () => {
  assert.equal(translate('Usted come fruta'), 'sina moku e kili.');
  assert.equal(translate('Tú no ves al perro'), 'sina lukin ala e soweli.');
  assert.equal(translate('Bebemos el agua'), 'mi mute li moku e telo.');
  assert.equal(translate('Ellos quieren leer el libro'), 'ona mute li wile lukin e lipu.');
  assert.equal(translate('Ustedes son felices'), 'sina mute li pilin pona.');
});
test('does not guess unsupported sentences', () => {
  for (const text of ['', 'Quiero tomar agua mañana', 'Yo comes fruta', 'Duerme', '¿Comes fruta?', 'Como. Fruta']) {
    assert.equal(translate(text), null, text);
  }
});
test('searches 120 distinct entries by word and Spanish meaning', () => {
  const words = 'a akesi ala alasa ale anpa ante anu awen e en esun ijo ike ilo insa jaki jan jelo jo kala kalama kama kasi ken kepeken kili kiwen ko kon kule kulupu kute la lape laso lawa len lete li lili linja lipu loje lon luka lukin lupa ma mama mani meli mi mije moku moli monsi mu mun musi mute nanpa nasa nasin nena ni nimi noka o olin ona open pakala pali palisa pan pana pi pilin pimeja pini pipi poka poki pona pu sama seli selo seme sewi sijelo sike sin sina sinpin sitelen sona soweli suli suno supa suwi tan taso tawa telo tenpo toki tomo tu unpa uta utala walo wan waso wawa weka wile'.split(' ');
  assert.deepEqual(search('').map(([word]) => word), words);
  assert.deepEqual(suggest(''), words);
  assert.deepEqual(search('xyz'), []);
  assert.deepEqual(search('agua'), [['telo', 'agua, líquido']]);
  assert.deepEqual(search('LIQUIDO'), search('telo'));
});
test('only accepts complete dictionary words, spaces and punctuation', () => {
  for (const text of ['', ' \n', 'mi moku e telo.\nsina pona!', 'Toki!']) assert.equal(valid(text), true);
  for (const text of ['mi agua', 'mi tel', 'mi1', 'mi 🍎']) assert.equal(valid(text), false);
  assert.deepEqual(suggest('tel'), ['telo']);
  assert.deepEqual(suggest(' SI '), ['sijelo', 'sike', 'sin', 'sina', 'sinpin', 'sitelen']);
  assert.deepEqual(suggest('xyz'), []);
});
