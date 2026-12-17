const vocabulary = `a	interjección, énfasis
akesi	reptil, anfibio
ala	no, nada, cero
alasa	cazar, buscar, recolectar
ale	todo, abundancia, cien
anpa	abajo, bajo, humilde
ante	diferente, cambiar
anu	o (disyunción)
awen	quedarse, esperar, continuar
e	marca el objeto directo
en	y (entre sujetos)
esun	mercado, comercio
ijo	cosa, objeto
ike	malo, dañino
ilo	herramienta, máquina
insa	interior, centro
jaki	sucio, asqueroso
jan	persona, ser humano
jelo	amarillo, amarillento
jo	tener, sostener
kala	pez, animal acuático
kalama	sonido, hacer ruido
kama	venir, llegar, llegar a ser
kasi	planta, vegetación
ken	poder, capacidad, posibilidad
kepeken	usar, mediante
kili	fruta, verdura
kiwen	piedra, metal, sólido
ko	pasta, polvo, sustancia semisólida
kon	aire, aliento, espíritu
kule	color, colorido
kulupu	grupo, comunidad
kute	escuchar, oído
la	separa el contexto de la frase
lape	dormir, descansar
laso	azul, verde
lawa	cabeza, dirigir
len	tela, ropa
lete	frío, crudo
li	marca el predicado
lili	pequeño, poco
linja	cuerda, hilo, línea
lipu	hoja, papel, libro, documento
loje	rojo, rojizo
lon	existir, estar en, verdadero
luka	mano, brazo, cinco
lukin	ver, mirar, ojo
lupa	agujero, abertura
ma	tierra, lugar, país
mama	progenitor, origen, creador
mani	dinero, riqueza
meli	mujer, femenino
mi	yo, nosotros
mije	hombre, masculino
moku	comer, beber, comida
moli	morir, muerto, matar
monsi	espalda, parte trasera
mu	sonido animal
mun	luna, estrella, astro
musi	juego, diversión, arte
mute	mucho, varios, veinte
nanpa	número, marca de ordinal
nasa	extraño, insólito, ebrio
nasin	camino, método, costumbre
nena	bulto, colina, nariz
ni	esto, eso
nimi	palabra, nombre
noka	pie, pierna, base
o	marca el vocativo o la orden
olin	amar, afecto, amor
ona	él, ella, ellos, ellas
open	abrir, empezar
pakala	romper, dañar, error
pali	hacer, trabajar, construir
palisa	palo, vara, objeto largo y rígido
pan	pan, cereal, grano
pana	dar, enviar, emitir
pi	reagrupa los modificadores
pilin	sentir, sentimiento, corazón
pimeja	negro, oscuro
pini	terminar, cerrar, final
pipi	insecto, bicho
poka	lado, cercanía
poki	recipiente, caja, taza
pona	bueno, útil, arreglar
pu	interactuar con el libro oficial de Toki Pona
sama	igual, similar, como
seli	fuego, calor, cocinar
selo	piel, capa, superficie
seme	qué, cuál (interrogativo)
sewi	arriba, elevado, sagrado
sijelo	cuerpo, forma física
sike	círculo, esfera, ciclo
sin	nuevo, adicional
sina	tú, ustedes, vosotros
sinpin	cara, frente, pared
sitelen	imagen, dibujo, escribir
sona	saber, conocer, conocimiento
soweli	animal terrestre, bestia
suli	grande, importante
suno	sol, luz
supa	superficie horizontal, mesa, cama
suwi	dulce, tierno
tan	origen, causa, desde
taso	solo, pero
tawa	ir, moverse, hacia
telo	agua, líquido
tenpo	tiempo, momento
toki	hablar, idioma, hola
tomo	casa, edificio, habitación
tu	dos, dividir
unpa	sexo, sexual
uta	boca, labios
utala	lucha, conflicto, competir
walo	blanco, claro
wan	uno, unir
waso	ave, criatura voladora
wawa	fuerza, energía, fuerte
weka	lejos, ausente, quitar
wile	querer, necesitar, desear`.split('\n').map((row) => row.split('\t'));

const words = new Set(vocabulary.map(([word]) => word));
const fold = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

export function search(query) {
  const term = fold(query.trim());
  return vocabulary.filter(([word, gloss]) => word.includes(term) || fold(gloss).includes(term))
    .map(([word, gloss]) => [word, gloss]);
}

export function valid(text) {
  return text.toLowerCase().split(/[\s.,;:!?¡¿…"'“”‘’«»()[\]—–-]+/u)
    .every((word) => !word || words.has(word));
}

export function suggest(prefix) {
  const term = prefix.trim().toLowerCase();
  return [...words].filter((word) => word.startsWith(term));
}

const phrases = new Map([['hola', 'toki!'], ['gracias', 'pona!'], ['te quiero', 'mi olin e sina.']]);
const subjects = new Map(Object.entries({
  yo: 0, tú: 1, él: 2, ella: 2, usted: 2, nosotros: 3, nosotras: 3,
  vosotros: 4, vosotras: 4, ellos: 5, ellas: 5, ustedes: 5,
}));
const subjectText = ['mi', 'sina', 'ona li', 'mi mute li', 'sina mute li', 'ona mute li'];
const objects = [
  ['telo', 'agua|el agua'], ['kili', 'fruta|la fruta|frutas|las frutas'], ['pan', 'pan|el pan'],
  ['lipu', 'libro|el libro|un libro|libros|los libros|papel|el papel'], ['soweli', 'perro|el perro|al perro|gato|el gato|al gato'],
  ['tomo', 'casa|la casa'], ['suno', 'sol|el sol'], ['jan', 'gente|la gente'],
];
const food = ['kili', 'pan'];
const days = new Map([['hoy', [0, 'ni']], ['ayer', [1, 'pini']], ['mañana', [2, 'kama']]]);
const conjugate = (infinitive, present, past, stem = infinitive) => [
  present.split(' '), past.split(' '), 'é ás á emos éis án'.split(' ').map((ending) => stem + ending),
];
const verbs = [
  ['moku', 'comer', food, true, 'como comes come comemos coméis comen', 'comí comiste comió comimos comisteis comieron'],
  ['moku', 'beber', ['telo'], true, 'bebo bebes bebe bebemos bebéis beben', 'bebí bebiste bebió bebimos bebisteis bebieron'],
  ['moku', 'tomar', ['telo'], false, 'tomo tomas toma tomamos tomáis toman', 'tomé tomaste tomó tomamos tomasteis tomaron'],
  ['lape', 'dormir', [], true, 'duermo duermes duerme dormimos dormís duermen', 'dormí dormiste durmió dormimos dormisteis durmieron'],
  ['lukin', 'ver', null, false, 'veo ves ve vemos veis ven', 'vi viste vio vimos visteis vieron'],
  ['lukin', 'mirar', null, false, 'miro miras mira miramos miráis miran', 'miré miraste miró miramos mirasteis miraron'],
  ['lukin', 'leer', ['lipu'], true, 'leo lees lee leemos leéis leen', 'leí leíste leyó leímos leísteis leyeron'],
  ['jo', 'tener', null, false, 'tengo tienes tiene tenemos tenéis tienen', 'tuve tuviste tuvo tuvimos tuvisteis tuvieron', 'tendr'],
  ['pali', 'trabajar', [], true, 'trabajo trabajas trabaja trabajamos trabajáis trabajan', 'trabajé trabajaste trabajó trabajamos trabajasteis trabajaron'],
].map(([predicate, infinitive, allowed, optional, ...forms]) =>
  [predicate, infinitive, allowed, optional, conjugate(infinitive, ...forms)]);
const desire = conjugate('querer', 'quiero quieres quiere queremos queréis quieren', 'quise quisiste quiso quisimos quisisteis quisieron', 'querr');
const copulas = ['soy eres es somos sois son', 'estoy estás está estamos estáis están'].map((forms) => forms.split(' '));
const states = new Map([['feliz', 'pilin pona'], ['felices', 'pilin pona'], ['triste', 'pilin ike'], ['tristes', 'pilin ike']]);

function parsePredicate(tokens, person, tense) {
  const negative = tokens[0] === 'no';
  if (negative) tokens.shift();
  const [verb, ...rest] = tokens;
  // Without a written or shared subject, infer only first and second person.
  const matches = (forms) => person === undefined ? [0, 1, 3, 4].includes(forms.indexOf(verb)) : forms[person] === verb;
  const negate = negative ? ' ala' : '';
  const object = (text, allowed) => objects.find(([word, names]) =>
    (allowed === null || allowed.includes(word)) && names.split('|').includes(text))?.[0];
  const finish = (forms, predicate, target) => [person ?? forms.indexOf(verb), `${predicate}${target ? ` e ${target}` : ''}`];
  const tail = rest.join(' ');
  const copula = tense === 0 && copulas.find(matches);
  if (copula && states.has(tail) && tail.endsWith('s') === ((person ?? copula.indexOf(verb)) >= 3)) {
    return finish(copula, states.get(tail) + negate);
  }
  const wantedObject = matches(desire[tense]) && object(tail, null);
  if (wantedObject) return finish(desire[tense], 'wile' + negate, wantedObject);
  // A present-tense wish can place the action of its infinitive tomorrow.
  const wants = matches(desire[tense]) ? desire[tense] : tense === 2 && matches(desire[0]) && desire[0];
  const targetText = wants ? rest.slice(1).join(' ') : tail;
  for (const [predicate, infinitive, allowed, optional, conjugation] of verbs) {
    const forms = wants || conjugation[tense];
    if (wants ? infinitive !== rest[0] : !matches(forms)) continue;
    const target = object(targetText, allowed);
    if (target || (!targetText && optional)) {
      return finish(forms, wants ? `wile${negate} ${predicate}` : predicate + negate, target);
    }
  }
  return null;
}

export function translate(text) {
  const source = text.normalize('NFC').toLowerCase().trim().replace(/\s+/gu, ' ');
  if (!/^(?:¿?[\p{L} ]+\?|¡[\p{L} ]+!|[\p{L} ]+[.!]?)$/u.test(source)) return null;
  const question = source.endsWith('?');
  const sentence = source.replace(/^[¡¿]|[.!?]$/gu, '').trim();
  if (!question && phrases.has(sentence)) return phrases.get(sentence);

  const tokens = sentence.split(' ');
  const day = days.has(tokens[0]) ? tokens.shift() : days.has(tokens.at(-1)) ? tokens.pop() : undefined;
  const [tense, time] = days.get(day) ?? [0, null];
  const first = tokens[0];
  let person = subjects.get(first);
  if (person !== undefined) tokens.shift();

  const predicates = [];
  for (const clause of tokens.join(' ').split(' y ')) {
    const parsed = parsePredicate(clause.split(' '), person, tense);
    if (!parsed) return null;
    person = parsed[0];
    predicates.push(parsed[1]);
  }
  const subject = first === 'usted' ? 'sina' : first === 'ustedes' ? 'sina mute li' : subjectText[person];
  const context = time ? `tenpo suno ${time} la ` : '';
  return `${context}${subject} ${predicates.join(' li ')}${question ? ' anu seme?' : '.'}`;
}
