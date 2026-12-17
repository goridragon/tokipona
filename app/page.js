"use client";

import { useRef, useState } from "react";
import { search, suggest, translate, valid } from "../language.mjs";
import Practice from "./Practice";
import "./styles.css";
import "./practice.css";

const initial = "Quiero tomar agua";
const examples = ["Hola", "Ella come fruta", "Yo no duermo", "Te quiero", "Soy feliz",
  "¿Comes fruta?", "Ayer comí pan", "Mañana beberé agua", "Como pan y bebo agua"];
const views = ["Traductor", "Diccionario", "Editor", "Aprender"];

function Sun({ className }) {
  return <svg className={className} viewBox="0 0 160 160" aria-hidden="true" fill="none">
    <path d="M80 6v22m0 104v22M6 80h22m104 0h22M28 28l15 15m74 74 15 15M28 132l15-15m74-74 15-15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <circle cx="80" cy="80" r="42" fill="var(--sun)" stroke="currentColor" strokeWidth="3" />
    <path d="M67 74v5m26-5v5m-24 9q11 13 22 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M48 84q3 23 29 28" stroke="#fff4af" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

function activeWord(text, caret) {
  const left = text.slice(0, caret).match(/[a-z]+$/i)?.[0] || "";
  const right = text.slice(caret).match(/^[a-z]+/i)?.[0] || "";
  return { word: left + right, start: caret - left.length, end: caret + right.length };
}

export default function Home() {
  const [view, setView] = useState(0);
  const [source, setSource] = useState(initial);
  const [submitted, setSubmitted] = useState(initial);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [caret, setCaret] = useState(0);
  const [notice, setNotice] = useState("");
  const editor = useRef(null);
  const result = submitted === source && source.trim() ? translate(source) : null;
  const entries = view === 1 ? search(query) : [];
  const complete = valid(draft);
  const active = activeWord(draft, caret);
  const choices = active.word && !valid(active.word) ? suggest(active.word).slice(0, 8) : [];

  function changeDraft({ target, nativeEvent }) {
    const next = target.value;
    const position = target.selectionStart;
    const { word, start, end } = activeWord(next, position);
    const prefix = word && suggest(word).length && valid(`${next.slice(0, start)} ${next.slice(end)}`);
    if (valid(next) || nativeEvent.inputType?.startsWith("delete") || prefix) {
      setDraft(next);
      setCaret(position);
      setNotice("");
    } else {
      setNotice("Usá solo palabras de toki pona.");
    }
  }

  function pasteDraft(event) {
    const { selectionStart, selectionEnd } = event.currentTarget;
    const pasted = event.clipboardData.getData("text/plain");
    if (!valid(pasted) || !valid(draft.slice(0, selectionStart) + pasted + draft.slice(selectionEnd))) {
      event.preventDefault();
      setNotice("No se pegó el texto: usá solo palabras completas de toki pona.");
    }
  }

  function completeWord(word) {
    const next = draft.slice(0, active.start) + word + draft.slice(active.end);
    const position = active.start + word.length;
    setDraft(next);
    setCaret(position);
    setNotice("");
    requestAnimationFrame(() => { editor.current?.focus(); editor.current?.setSelectionRange(position, position); });
  }

  function openResult() {
    const next = draft.trim() && draft !== result ? `${draft}\n${result}` : result;
    setDraft(next);
    setCaret(next.length);
    setNotice("");
    setView(2);
    requestAnimationFrame(() => { editor.current?.focus(); editor.current?.setSelectionRange(next.length, next.length); });
  }

  return <main className="book">
    <header className="masthead">
      <div className="brand"><Sun className="brand-mark" /><span>toki pona</span></div>
      <nav aria-label="Herramientas">{views.map((name, index) =>
        <button key={name} type="button" aria-current={view === index ? "true" : undefined} onClick={() => setView(index)}>{name}</button>
      )}</nav>
    </header>
    <section className="intro" aria-labelledby="title">
      <div><p className="eyebrow"><span /> CUADERNO DE IDIOMAS</p><h1 id="title">Aprendé <em>toki pona.</em></h1>
        <p>Un idioma chiquito, un mundo de ideas. Traducí frases simples, explorá 120 palabras y animate a escribir.</p></div>
      <figure className="stamp"><Sun className="hero-sun" /><figcaption lang="tok">suno <span>·</span> sol</figcaption></figure>
    </section>

    <section className="workspace" aria-labelledby="view-title">
      <div className="workspace-title"><span className="index">0{view + 1}</span><h2 id="view-title">{views[view]}</h2>
        <span className="workspace-note">{["ESPAÑOL → TOKI PONA", "120 PALABRAS", "ESCRITURA LIBRE", "CUADERNO DE PRÁCTICA"][view]}</span></div>
      {view === 0 && <>
        <div className="translation">
          <form className="source" onSubmit={(event) => { event.preventDefault(); setSubmitted(source); }}>
            <label className="field-label" htmlFor="source">Español</label>
            <textarea id="source" value={source} placeholder="Escribí una frase simple" onChange={(event) => setSource(event.target.value)} />
            <button className="action" type="submit" disabled={!source.trim()}>Traducir <span aria-hidden="true">→</span></button>
          </form>
          <div className="result">
            <p className="field-label">Toki pona</p>
            <div aria-live="polite">{result ? <p className="translated" lang="tok">{result}</p> : <p className="feedback">
              {submitted === source && source.trim() ? "No reconozco esa frase todavía. Probá con una más simple o elegí un ejemplo." : "La traducción aparece acá."}
            </p>}</div>
            {result && <button className="open" type="button" onClick={openResult}>Abrir en el editor <span aria-hidden="true">↗</span></button>}
          </div>
        </div>
        <div className="strip"><h3>Probá con</h3>{examples.map((example) => <button className="pill" type="button" key={example} onClick={() => { setSource(example); setSubmitted(example); }}>{example}</button>)}</div>
        {result && <div className="strip breakdown"><h3>Palabra por palabra</h3>{[...new Set(result.toLowerCase().match(/[a-z]+/g))].map((word) => {
          const gloss = search(word).find(([entry]) => entry === word)?.[1];
          return <span key={word}><strong lang="tok">{word}</strong> <span aria-hidden="true">·</span> {gloss}</span>;
        })}</div>}
      </>}
      {view === 1 && <div className="work-body">
        <label className="field-label" htmlFor="dictionary">Buscá en español o en toki pona</label>
        <input id="dictionary" type="search" placeholder="Ej.: agua, pona…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <p className="feedback" role="status">{entries.length ? `${entries.length} ${entries.length === 1 ? "palabra" : "palabras"}` : "No hay coincidencias. Probá con otra palabra."}</p>
        <dl className="entries">{entries.map(([word, gloss]) => <div key={word}><dt lang="tok">{word}</dt><dd>{gloss}</dd></div>)}</dl>
      </div>}
      {view === 2 && <div className="work-body">
        <label className="field-label" htmlFor="editor">Tu texto en toki pona</label>
        <p className="feedback" id="editor-help">Escribí con palabras del diccionario. Si dejás una a medias, elegí una sugerencia.</p>
        <textarea id="editor" ref={editor} lang="tok" spellCheck={false} autoCapitalize="off" aria-describedby="editor-help editor-status"
          aria-invalid={!complete} value={draft} placeholder="mi toki pona…" onChange={changeDraft} onPaste={pasteDraft}
          onDrop={(event) => event.preventDefault()} onSelect={(event) => setCaret(event.currentTarget.selectionStart)} />
        <p className="feedback" id="editor-status" role="status">{notice || (complete ? (draft.trim() ? "Tu texto es válido." : "Todavía no escribiste nada.") : "Completá o corregí las palabras antes de copiar el texto.")}</p>
        {choices.length > 0 && <div className="strip suggestions"><h3>Sugerencias</h3>{choices.map((word) => <button className="pill" lang="tok" key={word} type="button" onClick={() => completeWord(word)}>{word}</button>)}</div>}
        <button className="action" type="button" disabled={!complete || !draft.trim()} onClick={async () => {
          try { await navigator.clipboard.writeText(draft); setNotice("Texto copiado."); }
          catch { setNotice("No pude copiarlo. Seleccioná el texto y copialo desde tu dispositivo."); }
        }}>Copiar texto</button>
      </div>}
      <Practice hidden={view !== 3} />
    </section>
    <footer><strong lang="tok">toki pona</strong><span>Hecho para aprender, sin servicios externos.</span></footer>
  </main>;
}
