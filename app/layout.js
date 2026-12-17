export const metadata = {
  title: "toki pona · Aprendé en español",
  description: "Traducí frases simples, consultá 120 palabras y escribí en toki pona.",
};

export default function Layout({ children }) {
  return (
    <html lang="es">
      {/* Extensions can attach attributes such as cz-shortcut-listen before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
