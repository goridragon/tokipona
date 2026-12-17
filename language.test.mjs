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
  assert.equal(translate('No quiero agua'), 'mi wile ala e telo.');
  assert.equal(translate('Ustedes son felices'), 'sina mute li pilin pona.');
});
const assertTranslations = (examples) => {
  for (const [source, expected] of examples) {
    const result = translate(source);
    assert.equal(result, expected, source);
    assert.equal(valid(result), true, source);
  }
};

test('forms productive yes/no questions', () => {
  assertTranslations([
    ['¿Comes fruta?', 'sina moku e kili anu seme?'],
    ['¿Usted no bebe agua?', 'sina moku ala e telo anu seme?'],
    ['¿Ella es feliz?', 'ona li pilin pona anu seme?'],
  ]);
});

test('uses an explicit day context with supported Spanish verb forms', () => {
  assertTranslations([
    ['Ayer comí pan', 'tenpo suno pini la mi moku e pan.'],
    ['Mañana beberé agua', 'tenpo suno kama la mi moku e telo.'],
    ['Quiero tomar agua mañana', 'tenpo suno kama la mi wile moku e telo.'],
    ['Hoy leo un libro', 'tenpo suno ni la mi lukin e lipu.'],
    ['Ella durmió ayer', 'tenpo suno pini la ona li lape.'],
    ['¿Mañana leerás un libro?', 'tenpo suno kama la sina lukin e lipu anu seme?'],
  ]);
});

test('joins complete predicates that agree with the same subject', () => {
  assertTranslations([
    ['Como pan y bebo agua', 'mi moku e pan li moku e telo.'],
    ['Ella come fruta y no bebe agua', 'ona li moku e kili li moku ala e telo.'],
    ['Ayer comí pan y bebí agua', 'tenpo suno pini la mi moku e pan li moku e telo.'],
  ]);
});

test('does not guess unsupported sentences', () => {
  for (const text of ['', 'Yo comes fruta', 'Duerme', 'Como. Fruta']) {
    assert.equal(translate(text), null, text);
  }
});

test('rejects questions, time contexts and coordination outside the supported grammar', () => {
  for (const text of [
    '¿Qué comes?', '¿Comes fruta', '¿Come fruta?', '¿Comes fruta o pan?',
    'Ayer como pan', 'Mañana bebí agua', 'Hoy beberé agua', 'Hoy como pan mañana',
    'Como pan y bebes agua', 'Como pan y ella bebe agua', 'Como pan y fruta',
  ]) {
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
