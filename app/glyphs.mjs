// UCSUR pu block, in code-point order, checked against the named glyphs in
// the cmap of nasin nanpa 4.0.2. Keep it independent of dictionary ordering.
const words = `
  a akesi ala alasa ale anpa ante anu awen e en esun ijo ike ilo insa
  jaki jan jelo jo kala kalama kama kasi ken kepeken kili kiwen ko kon kule kulupu
  kute la lape laso lawa len lete li lili linja lipu loje lon luka lukin lupa
  ma mama mani meli mi mije moku moli monsi mu mun musi mute nanpa nasa nasin
  nena ni nimi noka o olin ona open pakala pali palisa pan pana pi pilin pimeja
  pini pipi poka poki pona pu sama seli selo seme sewi sijelo sike sin sina sinpin
  sitelen sona soweli suli suno supa suwi tan taso tawa telo tenpo toki tomo tu unpa
  uta utala walo wan waso wawa weka wile
`.trim().split(/\s+/);

const glyphs = new Map(words.map((word, index) => [word, String.fromCodePoint(0xF1900 + index)]));

export function glyphFor(word) {
  return glyphs.get(word);
}
