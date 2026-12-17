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
  ['lipu', 'libro|el libro|libros|los libros|papel|el papel'], ['soweli', 'perro|el perro|al perro|gato|el gato|al gato'],
  ['tomo', 'casa|la casa'], ['suno', 'sol|el sol'], ['jan', 'gente|la gente'],
];
const food = ['kili', 'pan'];
const verbs = [
  ['moku', 'comer', 'como comes come comemos coméis comen', food, true],
  ['moku', 'beber', 'bebo bebes bebe bebemos bebéis beben', ['telo'], true],
  ['moku', 'tomar', 'tomo tomas toma tomamos tomáis toman', ['telo'], false],
  ['lape', 'dormir', 'duermo duermes duerme dormimos dormís duermen', [], true],
  ['lukin', 'ver', 'veo ves ve vemos veis ven', null, false],
  ['lukin', 'mirar', 'miro miras mira miramos miráis miran', null, false],
  ['lukin', 'leer', 'leo lees lee leemos leéis leen', ['lipu'], true],
  ['jo', 'tener', 'tengo tienes tiene tenemos tenéis tienen', null, false],
  ['pali', 'trabajar', 'trabajo trabajas trabaja trabajamos trabajáis trabajan', [], true],
];
const desire = 'quiero quieres quiere queremos queréis quieren'.split(' ');
const copulas = ['soy eres es somos sois son', 'estoy estás está estamos estáis están'].map((forms) => forms.split(' '));
const states = new Map([['feliz', 'pilin pona'], ['felices', 'pilin pona'], ['triste', 'pilin ike'], ['tristes', 'pilin ike']]);

export function translate(text) {
  const source = text.normalize('NFC').toLowerCase().trim().replace(/\s+/gu, ' ');
  if (!/^(?:¡[\p{L} ]+!|[\p{L} ]+[.!]?)$/u.test(source)) return null;
  const sentence = source.replace(/^¡|[.!]$/gu, '').trim();
  if (phrases.has(sentence)) return phrases.get(sentence);

  const tokens = sentence.split(' ');
  const first = tokens[0];
  const person = subjects.get(first);
  if (person !== undefined) tokens.shift();
  const negative = tokens[0] === 'no';
  if (negative) tokens.shift();
  const [verb, ...rest] = tokens;
  // Without an explicit subject, only use unambiguous first- and second-person forms.
  const matches = (forms) => person === undefined ? [0, 1, 3, 4].includes(forms.indexOf(verb)) : forms[person] === verb;
  const subject = (forms) => {
    if (first === 'usted') return 'sina';
    if (first === 'ustedes') return 'sina mute li';
    return subjectText[person ?? forms.indexOf(verb)];
  };
  const negate = negative ? ' ala' : '';
  const object = (text, allowed) => objects.find(([word, names]) =>
    (allowed === null || allowed.includes(word)) && names.split('|').includes(text))?.[0];
  const finish = (forms, predicate, target) => `${subject(forms)} ${predicate}${target ? ` e ${target}` : ''}.`;
  const tail = rest.join(' ');
  const copula = copulas.find(matches);
  if (copula && states.has(tail) && tail.endsWith('s') === ((person ?? copula.indexOf(verb)) >= 3)) {
    return finish(copula, states.get(tail) + negate);
  }
  const wants = matches(desire);
  const wantedObject = wants && object(tail, null);
  if (wantedObject) return finish(desire, 'wile' + negate, wantedObject);
  const targetText = wants ? rest.slice(1).join(' ') : tail;
  for (const [predicate, infinitive, conjugation, allowed, optional] of verbs) {
    const forms = wants ? desire : conjugation.split(' ');
    if (wants ? infinitive !== rest[0] : !matches(forms)) continue;
    const target = object(targetText, allowed);
    if (target || (!targetText && optional)) {
      return finish(forms, wants ? `wile${negate} ${predicate}` : predicate + negate, target);
    }
  }
  return null;
}
