"use client";

import { useEffect, useId, useRef, useState } from "react";
import { search } from "../language.mjs";
import { glyphFor } from "./glyphs.mjs";
import "./gallery.css";

const descriptions = new Map([
  ["suno", "Círculo con cuatro rayos"],
  ["pona", "Curva en forma de sonrisa"],
  ["ike", "Curva en forma de ceño"],
  ["telo", "Dos ondas horizontales"],
  ["mute", "Tres líneas verticales"],
  ["wan", "Una línea vertical"],
]);
const total = search("").length;
let fontLoad;

function useSitelenFont() {
  const [ready, setReady] = useState(null);
  useEffect(() => {
    let active = true;
    // Only show private-use characters once the specific font face loads.
    fontLoad ??= document.fonts?.load('1em "Sitelen Pona"', glyphFor("a"))
      .then((faces) => faces.length > 0, () => false) ?? Promise.resolve(false);
    fontLoad.then((loaded) => { if (active) setReady(loaded); });
    return () => { active = false; };
  }, []);
  return ready;
}

function GlyphImage({ word, prompt, fontReady }) {
  const glyph = glyphFor(word);
  const showGlyph = fontReady && glyph;
  const waiting = prompt && glyph && fontReady === null;
  const description = (showGlyph || waiting) && descriptions.get(word);
  return <span className={`sitelen-symbol${showGlyph || waiting ? " sitelen-symbol--glyph" : ""}`}
    role={prompt ? "img" : undefined} aria-hidden={prompt ? undefined : true}
    aria-label={prompt ? description || word : undefined} lang={description ? undefined : "tok"}>
    {showGlyph ? glyph : waiting ? "\u00a0" : word}
  </span>;
}

export function Glyph({ word, prompt = false }) {
  const fontReady = useSitelenFont();
  return <GlyphImage word={word} prompt={prompt} fontReady={fontReady} />;
}

export default function Gallery() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const input = useRef(null);
  const fontReady = useSitelenFont();
  const entries = search(query);

  return <div className="sitelen-gallery">
    <label className="field-label" htmlFor={inputId}>Buscá en toki pona o en español</label>
    <div className="sitelen-gallery-search">
      <input ref={input} id={inputId} type="search" value={query}
        onChange={(event) => setQuery(event.target.value)} />
      <button type="button" className="open" disabled={!query} onClick={() => {
        setQuery("");
        input.current?.focus();
      }}>Limpiar</button>
    </div>
    <p className="feedback" role="status">
      {entries.length} de {total} símbolos.{!entries.length && " No hay coincidencias."}
    </p>
    {entries.length > 0 && <dl className="sitelen-gallery-grid">
      {entries.map(([word, gloss]) => <div className="sitelen-gallery-entry" key={word}>
        <dt><GlyphImage word={word} fontReady={fontReady} /><strong lang="tok">{word}</strong></dt>
        <dd>{gloss}</dd>
      </div>)}
    </dl>}
  </div>;
}
