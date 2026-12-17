# ☀️ Aprendé toki pona

**¿Cómo pedirías un vaso de agua si solo tuvieras 120 palabras para elegir?**

Probá con *mi wile moku e telo*. Significa «quiero tomar agua». ¿Y si cambiás *telo* por *pan*? Ahora querés comer pan. La gracia está en *moku*: según el contexto, puede significar tanto «beber» como «comer».

Este proyecto es un cuaderno interactivo en español para explorar **toki pona**, la lengua creada por Sonja Lang. Partimos de las 120 palabras del vocabulario clásico para jugar con una idea: ¿cuánto podés decir combinando unas pocas palabras?

![Captura del traductor: «Quiero tomar agua» en toki pona, con el significado de cada palabra](docs/toki-pona.png)

## ¿Para quién es?

Si recién escuchaste hablar de toki pona, empezá por **Aprender → Cursos**. Si ya conocés algunas palabras, probá escribir una frase sin mirar el diccionario. Y si te gustan los acertijos, andá directo a los juegos.

| Si querés… | Probá esto |
| --- | --- |
| Entender una frase | En **Traductor**, escribí «¿Comes fruta?» y explorá el resultado palabra por palabra. |
| Encontrar una palabra | En **Diccionario**, buscá «agua» o *telo*. Funciona en los dos sentidos. |
| Escribir por tu cuenta | En **Editor**, escribí *mi wile* y usá las sugerencias para completar tu idea. |
| Leer símbolos | En **Aprender → Sitelen pona**, buscá *suno* y fijate si reconocés al personaje de la portada. |
| Superar tu marca | Resolvé las pruebas, uní pares u ordená frases. Cada actividad bien resuelta suma 10 XP una vez al día. Cada 50 XP subís un nivel. |

El traductor usa reglas locales para frases simples. Si no reconoce una construcción, te lo dice. El editor comprueba el vocabulario, no la gramática. No necesitás una cuenta ni una API de IA: el texto se procesa en tu navegador y el progreso se guarda ahí mismo.

## Cómo ejecutarlo en tu compu

Necesitás **Node.js 22 o 24** y **npm**.

```sh
git clone https://github.com/goridragon/tokipona.git
cd tokipona
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000) o la dirección que indique la terminal.

## Cómo contribuir

**No hace falta saber programar.** Si encontrás una traducción rara, [abrí un issue](https://github.com/goridragon/tokipona/issues/new) con la frase original, el resultado que viste y tu propuesta. Contanos en qué contexto la usarías: puede haber más de una respuesta válida.

¿Querés sumar código, una lección o un juego?

1. Hacé un *fork*, cloná tu copia y creá una rama para el cambio.
2. Seguí la [guía del proyecto](AGENTS.md). Si cambiás una regla, agregá un ejemplo que la ponga a prueba.
3. Ejecutá `npm test` y `npm run build`. Si tocaste la interfaz, probala también en una pantalla chica.
4. Abrí un *pull request* hacia `main`. Explicá qué cambiaste, cómo probarlo y adjuntá una captura si hay cambios visuales.

## Créditos y licencia

Código bajo [licencia MIT](LICENSE). Los símbolos usan [nasin nanpa 4.0.2](public/sitelen-source.txt), de jan Itan, distribuida con su [licencia MIT](public/sitelen-LICENSE.txt).
