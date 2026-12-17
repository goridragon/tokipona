# Toki practice
Local follow-up on feature/toki-local.
## Specs
S1 “dale con eso a demas de esto” — “cz-shortcut-listen="true"” hydration warning.
S2 “Ampliar las reglas locales (recomendado)” — “preguntas, tiempos y contexto limitado”.
S3 “Cursos interactivos” — “Pruebas” — “Juegos” — “Sitelen pona”.
## Tasks
T1 S1 inline: address extension hydration | done | 6cccc21
T2 S2-S3 workers: expand local translations and learning activities | done | b57b31a, b692836
## Log
L1 dale con eso a demas de esto ## Error Type
Console Error

## Error Message
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch `if (typeof window !== 'undefined')`.
- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch

  ...
    <HotReload globalError={[...]} webSocket={WebSocket} staticIndicatorState={{pathname:null, ...}}>
      <AppDevOverlayErrorBoundary globalError={[...]}>
        <ReplaySsrOnlyErrors>
        <DevRootHTTPAccessFallbackBoundary>
          <HTTPAccessFallbackBoundary notFound={<NotAllowedRootHTTPFallbackError>}>
            <HTTPAccessFallbackErrorBoundary pathname="/" notFound={<NotAllowedRootHTTPFallbackError>} ...>
              <RedirectBoundary>
                <RedirectErrorBoundary router={{...}}>
                  <Head>
                  <__next_root_layout_boundary__>
                    <SegmentViewNode type="layout" pagePath="layout.js">
                      <SegmentTrieNode>
                      <script>
                      <Layout>
                        <html lang="es">
                          <body
-                           cz-shortcut-listen="true"
                          >
                  ...



    at body (<anonymous>:null:null)
    at Layout (app/layout.js:7:26)

## Code Frame
  5 |
  6 | export default function Layout({ children }) {
> 7 |   return <html lang="es"><body>{children}</body></html>;
    |                          ^
  8 | }
  9 |

Next.js version: 16.5.3 (Turbopack)
L2 Ampliar las reglas locales (recomendado)
L3 Verified in Chromium: body attribute warning reproduced before fix, suppressed on body only; main still reports mismatches. Desktop and mobile activities, drafts and translation passed. npm test 13/13; production build passed.
