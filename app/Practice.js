import { useState } from "react";
import { grade, inOrder, makePair } from "./practice.mjs";

const sections = ["Cursos", "Pruebas", "Juegos", "Sitelen pona"];
const tok = (text) => <span lang="tok">{text}</span>;
const lessons = [
  {
    title: "01 · Las primeras palabras",
    note: <>En {tok("toki pona")}, {tok("mi")} puede significar «yo» y {tok("sina")}, «vos». Con {tok("pona")} podés hablar de algo bueno, útil o simple.</>,
    questions: [{ prompt: <>¿Cómo decís «estoy bien»?</>, options: ["sina pona", "mi pona", "mi ike"], lang: "tok", answer: 1,
      why: <>{tok("mi")} indica quién habla; {tok("pona")} expresa que está bien.</> }],
  },
  {
    title: "02 · Quién hace qué",
    note: <>Usá {tok("li")} para separar el sujeto de lo que hace, salvo si el sujeto es solo {tok("mi")} o {tok("sina")}. Usá {tok("e")} antes del objeto directo.</>,
    questions: [{ prompt: <>¿Qué come el animal en {tok("soweli li moku e kili")}?</>, options: ["Pan", "Un animal", "Fruta"], answer: 2,
      why: <>{tok("kili")} significa «fruta» en esta frase. Va después de {tok("e")}.</> }],
  },
];
const quiz = [
  { prompt: <>¿Qué significa {tok("sina moku e kili")}?</>, options: ["Comés fruta", "Ves fruta", "Tomás agua"], answer: 0 },
  { prompt: "¿Cómo decís «tomo agua»?", options: ["mi lukin e telo", "sina moku e telo", "mi moku e telo"], lang: "tok", answer: 2 },
  { prompt: <>En {tok("soweli li moku e kili")}, ¿quién come?</>, options: ["Yo", "El animal", "Vos"], answer: 1 },
];

// Hand-drawn strokes for the conventional glyph shapes, on a shared 48 × 48 grid.
const glyphs = {
  suno: ["sol, luz", "Círculo con cuatro rayos", "M32 24a8 8 0 1 0-16 0 8 8 0 1 0 16 0ZM24 5v5m0 28v5M5 24h5m28 0h5"],
  pona: ["bueno, simple", "Curva en forma de sonrisa", "M8 17q16 28 32 0"],
  ike: ["malo, desagradable", "Curva en forma de ceño", "M8 31q16-28 32 0"],
  telo: ["agua, líquido", "Dos ondas horizontales", "M5 18q5-7 10 0t10 0t10 0q5-7 8 0M5 30q5-7 10 0t10 0t10 0q5-7 8 0"],
  mute: ["mucho, varios", "Tres líneas verticales", "M12 11v26m12-26v26m12-26v26"],
  wan: ["uno, unidad", "Una línea vertical", "M24 9v30"],
};
const sentence = ["soweli", "li", "moku", "e", "kili"];
const tiles = ["moku", "kili", "li", "soweli", "e"];

function Glyph({ word, prompt = false }) {
  const [, description, path] = glyphs[word];
  return <svg className="practice-glyph" viewBox="0 0 48 48" aria-hidden={prompt ? undefined : true}
    role={prompt ? "img" : undefined} aria-label={prompt ? description : undefined}>
    <path d={path} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function Questions({ id, questions, scored = false }) {
  const [choices, setChoices] = useState({});
  const [result, setResult] = useState(null);
  function submit(event) {
    event.preventDefault();
    if (result) { setChoices({}); setResult(null); }
    else setResult(grade(questions.map(({ answer }) => answer), choices));
  }

  return <form onSubmit={submit}>
    {questions.map(({ prompt, options, lang, answer, why }, index) => <fieldset key={index}>
      <legend>{prompt}</legend>
      {options.map((option, choice) => <label className="practice-option" key={option}>
        <input type="radio" name={`${id}-${index}`} checked={choices[index] === choice} disabled={Boolean(result)}
          onChange={() => setChoices({ ...choices, [index]: choice })} /> <span lang={lang}>{option}</span>
      </label>)}
      {result && <p className="feedback">{result.correct[index] ? "¡Bien!" : <>La respuesta es «<span lang={lang}>{options[answer]}</span>».</>} {why}</p>}
    </fieldset>)}
    <button type="submit" className="action" disabled={Object.keys(choices).length < questions.length}>
      {result ? "Volver a intentar" : "Comprobar"}
    </button>
    <p className="feedback practice-status" role="status">{result && (scored
      ? `Puntaje: ${result.score} de ${questions.length}.`
      : result.score ? "Respuesta correcta." : "Revisá la respuesta y volvé a intentar.")}</p>
  </form>;
}

function Matching({ words, useGlyphs = false }) {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState([]);
  const [message, setMessage] = useState("");
  function pair(word) {
    if (!selected || matched.includes(word)) return;
    const next = makePair(matched, selected, word);
    if (next === matched) { setMessage("No coinciden. Probá con otro significado."); return; }
    setMatched(next);
    setSelected(null);
    setMessage(`¡Bien! ${glyphs[word][0]}.`);
  }

  return <>
    <p>Elegí {useGlyphs ? "un símbolo" : "una palabra"} y después su significado.</p>
    <div className="practice-pairs">
      <div role="group" aria-label={useGlyphs ? "Símbolos" : "Palabras"}>{words.map((word) =>
        <button className="pill" key={word} type="button" aria-pressed={selected === word} aria-disabled={matched.includes(word)}
          onClick={() => { if (!matched.includes(word)) { setSelected(word); setMessage(""); } }}>
          {useGlyphs ? <Glyph word={word} prompt /> : tok(word)}
          {matched.includes(word) && <span className="practice-check"> ✓ <span className="practice-sr">Emparejado</span></span>}
        </button>)}</div>
      <div role="group" aria-label="Significados">{[words[2], words[0], words[1]].map((word) =>
        <button className="pill" key={word} type="button" aria-disabled={!selected || matched.includes(word)} onClick={() => pair(word)}>
          {glyphs[word][0]}{matched.includes(word) && <span className="practice-check"> ✓ <span className="practice-sr">Emparejado</span></span>}
        </button>)}</div>
    </div>
    <p className="feedback practice-status" role="status">{matched.length === words.length ? "¡Completaste todos los pares!" : `${matched.length} de ${words.length} pares. ${message}`}</p>
    <button className="open" type="button" onClick={() => { setSelected(null); setMatched([]); setMessage(""); }}>Reiniciar pares</button>
  </>;
}

function Ordering() {
  const [placed, setPlaced] = useState([]);
  const [message, setMessage] = useState("");
  function change(next) { setPlaced(next); setMessage(""); }

  return <>
    <p>Armá «El animal come fruta». Tocá las fichas en el orden correcto.</p>
    <div className="practice-tiles" role="group" aria-label="Fichas">{tiles.map((word) =>
      <button className="pill" key={word} type="button" lang="tok" aria-disabled={placed.includes(word)}
        onClick={() => { if (!placed.includes(word)) change([...placed, word]); }}>{word}</button>)}</div>
    <p className="practice-answer" aria-live="polite">Tu frase: {placed.length ? tok(placed.join(" ")) : "todavía no elegiste fichas."}</p>
    <div className="practice-tiles">
      <button className="action" type="button" disabled={placed.length !== tiles.length} onClick={() => setMessage(inOrder(sentence, placed)
        ? "¡Orden correcto!" : "Revisá el orden: sujeto, li, verbo, e, objeto.")}>Comprobar orden</button>
      <button className="open" type="button" disabled={!placed.length} onClick={() => change(placed.slice(0, -1))}>Deshacer</button>
      <button className="open" type="button" onClick={() => change([])}>Reiniciar frase</button>
    </div>
    <p className="feedback practice-status" role="status">{message}</p>
  </>;
}

export default function Practice({ hidden }) {
  const [section, setSection] = useState(0);
  return <div className="work-body practice" hidden={hidden}>
    <nav className="practice-nav" aria-label="Secciones de Aprender">{sections.map((label, index) =>
      <button type="button" key={label} aria-current={section === index ? "true" : undefined}
        onClick={() => setSection(index)}>{label}</button>)}</nav>
    <section hidden={section !== 0}>
      <h3>Cursos</h3><p>Leé cada lección y probá lo que aprendiste.</p>
      <div className="practice-grid">{lessons.map(({ title, note, questions }, index) => <article className="practice-card" key={title}>
        <h4>{title}</h4><p>{note}</p><Questions id={`lesson-${index}`} questions={questions} />
      </article>)}</div>
    </section>
    <section hidden={section !== 1}>
      <h3>Pruebas</h3><p>Elegí una respuesta por pregunta para ver tu puntaje y revisar tus respuestas.</p>
      <div className="practice-card"><Questions id="quiz" questions={quiz} scored /></div>
    </section>
    <section hidden={section !== 2}>
      <h3>Juegos</h3>
      <div className="practice-grid">
        <article className="practice-card"><h4>Uní las palabras</h4><Matching words={["pona", "telo", "mute"]} /></article>
        <article className="practice-card"><h4>Ordená la frase</h4><Ordering /></article>
      </div>
    </section>
    <section hidden={section !== 3}>
      <h3><span lang="tok">Sitelen pona</span></h3><p>En esta escritura, cada símbolo representa una palabra. Mirá estas seis formas para empezar.</p>
      <dl className="practice-gallery">{Object.entries(glyphs).map(([word, [meaning]]) => <div key={word}>
        <dt><Glyph word={word} /><strong lang="tok">{word}</strong></dt><dd>{meaning}</dd>
      </div>)}</dl>
      <article className="practice-card"><h4>Reconocé los símbolos</h4><Matching words={["suno", "ike", "wan"]} useGlyphs /></article>
    </section>
  </div>;
}
