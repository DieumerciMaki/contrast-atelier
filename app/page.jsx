import Dashboard from "./dashboard";
export default function Home() {
 return <>
  <a className="skip" href="#workspace">Skip to tool</a>
  <header className="shell masthead"><strong>Contrast Atelier</strong><span>Color and accessibility</span></header>
  <main className="shell" id="workspace">
   <section className="intro"><h1>Put color to the test.</h1><p>Pick two colors and preview them together. Get the contrast ratio, the WCAG text thresholds and a CSS snippet you can copy.</p></section>
   <Dashboard />
  </main>
  <footer className="shell"><span>Contrast Atelier</span><a href="https://www.w3.org/TR/css-color-4/#named-colors">CSS Color 4 · WCAG 2.2 ↗</a></footer>
 </>;
}
