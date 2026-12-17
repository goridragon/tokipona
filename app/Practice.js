import { useState } from "react";
import { useProgress } from "./Progress";
import Gallery, { Glyph } from "./Gallery";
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

const meanings = {
  suno: "sol, luz", pona: "bueno, simple", ike: "malo, desagradable",
  telo: "agua, líquido", mute: "mucho, varios", wan: "uno, unidad",
};
const sentence = ["soweli", "li", "moku", "e", "kili"];
const tiles = ["moku", "kili", "li", "soweli", "e"];

function Questions({ award, id, questions, scored = false }) {
  const [choices, setChoices] = useState({});
  const [result, setResult] = useState(null);
  function submit(event) {
    event.preventDefault();
    if (result) { setChoices({}); setResult(null); }
    else {
      const assessment = grade(questions.map(({ answer }) => answer), choices);
      setResult(assessment);
      if (assessment.score === questions.length) award(id);
    }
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

function Matching({ award, words, useGlyphs = false }) {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState([]);
  const [message, setMessage] = useState("");
  function pair(word) {
    if (!selected || matched.includes(word)) return;
    const next = makePair(matched, selected, word);
    if (next === matched) { setMessage("No coinciden. Probá con otro significado."); return; }
    setMatched(next);
    if (next.length === words.length) award(useGlyphs ? "symbols" : "pairs");
    setSelected(null);
    setMessage(`¡Bien! ${meanings[word]}.`);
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
          {meanings[word]}{matched.includes(word) && <span className="practice-check"> ✓ <span className="practice-sr">Emparejado</span></span>}
        </button>)}</div>
    </div>
    <p className="feedback practice-status" role="status">{matched.length === words.length ? "¡Completaste todos los pares!" : `${matched.length} de ${words.length} pares. ${message}`}</p>
    <button className="open" type="button" onClick={() => { setSelected(null); setMatched([]); setMessage(""); }}>Reiniciar pares</button>
  </>;
}

function Ordering({ award }) {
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
      <button className="action" type="button" disabled={placed.length !== tiles.length} onClick={() => {
        const correct = inOrder(sentence, placed);
        if (correct) award("order");
        setMessage(correct ? "¡Orden correcto!" : "Revisá el orden: sujeto, li, verbo, e, objeto.");
      }}>Comprobar orden</button>
      <button className="open" type="button" disabled={!placed.length} onClick={() => change(placed.slice(0, -1))}>Deshacer</button>
      <button className="open" type="button" onClick={() => change([])}>Reiniciar frase</button>
    </div>
    <p className="feedback practice-status" role="status">{message}</p>
  </>;
}

export default function Practice({ hidden }) {
  const [section, setSection] = useState(0);
  const { award, panel } = useProgress();
  return <div className="work-body practice" hidden={hidden}>
    {panel}
    <nav className="practice-nav" aria-label="Secciones de Aprender">{sections.map((label, index) =>
      <button type="button" key={label} aria-current={section === index ? "true" : undefined}
        onClick={() => setSection(index)}>{label}</button>)}</nav>
    <section hidden={section !== 0}>
      <h3>Cursos</h3><p>Leé cada lección y probá lo que aprendiste.</p>
      <div className="practice-grid">{lessons.map(({ title, note, questions }, index) => <article className="practice-card" key={title}>
        <h4>{title}</h4><p>{note}</p><Questions award={award} id={`lesson-${index}`} questions={questions} />
      </article>)}</div>
    </section>
    <section hidden={section !== 1}>
      <h3>Pruebas</h3><p>Elegí una respuesta por pregunta para ver tu puntaje y revisar tus respuestas.</p>
      <div className="practice-card"><Questions award={award} id="quiz" questions={quiz} scored /></div>
    </section>
    <section hidden={section !== 2}>
      <h3>Juegos</h3>
      <div className="practice-grid">
        <article className="practice-card"><h4>Uní las palabras</h4><Matching award={award} words={["pona", "telo", "mute"]} /></article>
        <article className="practice-card"><h4>Ordená la frase</h4><Ordering award={award} /></article>
      </div>
    </section>
    <section hidden={section !== 3}>
      <h3><span lang="tok">Sitelen pona</span></h3>
      <article className="practice-card"><h4>Reconocé los símbolos</h4><Matching award={award} words={["suno", "ike", "wan"]} useGlyphs /></article>
      <Gallery />
    </section>
  </div>;
}
