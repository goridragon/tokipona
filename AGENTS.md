# Guía del proyecto para personas y asistentes de IA

Este archivo sirve con cualquier asistente de programación. Si tu herramienta no lee `AGENTS.md` automáticamente, pedile que lo lea junto con el `README.md` antes de proponer cambios. No necesitás instalar un agente específico.

## Antes de editar

- Confirmá qué quiere lograr la persona y qué comportamiento hay que conservar. Si solo pidió un diagnóstico, no edites archivos.
- Revisá `git status --short` y el código relacionado. Conservá los cambios ajenos. Trabajá en una rama y no publiques, hagas push ni mezcles ramas sin autorización.
- Mantené la experiencia en español con voseo. Usá inglés para identificadores y nombres de pruebas. Escribí *toki pona* en minúsculas.
- La aplicación funciona localmente. No envíes textos ni progreso a servicios externos. Consultá antes de sumar dependencias, cuentas o cambios incompatibles con datos guardados.

## Dónde trabajar

| Área | Archivos | Qué cuidar |
| --- | --- | --- |
| Traducción, búsqueda y editor | `language.mjs`, `language.test.mjs` | Compartí el vocabulario. Si una frase no está cubierta, devolvé `null` en vez de inventar una traducción. |
| Interfaz | `app/page.js`, `app/layout.js`, `app/styles.css` | Conservá los borradores al cambiar de sección. El primer render del servidor y el navegador debe coincidir. |
| Cursos, pruebas y juegos | `app/Practice.js`, `app/practice.mjs` | Separá las reglas de evaluación de los componentes. Probá aciertos, errores y reintentos. |
| Progreso | `app/Progress.js`, `app/progress.mjs` | Usá fechas locales. No dupliques XP por repetir una actividad el mismo día. Probá sin almacenamiento disponible. |
| Sitelen pona | `app/Gallery.js`, `app/glyphs.mjs`, `public/sitelen*` | Conservá la correspondencia entre palabras y glifos, la alternativa en alfabeto latino y la licencia de la fuente. |

## Cómo validar un cambio

1. Usá `npm ci` para instalar desde el archivo de bloqueo y `npm run dev` para levantar la app.
2. Para una regla nueva o un error, escribí primero un caso reproducible en el archivo `*.test.mjs` correspondiente. Verificá que falle por el motivo esperado y que pase después del cambio.
3. Ejecutá `npm test` y `npm run build`. Para cambios visuales, probá escritorio y móvil, teclado, foco y consola del navegador.
4. Revisá `git diff --check` y `git status --short`. No incluyas secretos, archivos de entorno, `.next/` ni `node_modules/`.
5. Resumí los archivos modificados, qué verificaste y qué quedó pendiente. No informes pruebas como aprobadas si no las ejecutaste.

## Ejemplo de pedido para tu asistente

> Revisá cómo se traduce «Ayer comí pan». Mostrame qué regla se aplica y dónde está su prueba. Si encontrás un problema, explicame cómo reproducirlo antes de editar.

## Notas administradas por Next.js

Conservá los siguientes bloques al actualizar esta guía.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
