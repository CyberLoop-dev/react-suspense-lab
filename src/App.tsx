import { lazy, Suspense, useState } from "react";

const LazyPanel = lazy(() => new Promise<{ default: React.ComponentType }>((resolve) => {
  window.setTimeout(() => {
    import("./LazyPanel").then((module) => resolve({ default: module.default }));
  }, 650);
}));

export default function App() {
  const [visible, setVisible] = useState(false);
  return <main className="shell">
    <header><p className="eyebrow">REACT / CONCURRENT UI CONCEPTS</p><h1>Suspense Lab</h1><p>Trigger a lazy component and watch React render a fallback while the module loads.</p></header>
    <section className="panel">
      <div className="actions"><button onClick={() => setVisible(true)}>Load lazy panel</button><button className="secondary" onClick={() => setVisible(false)}>Hide panel</button></div>
      {!visible && <div className="empty">The lazy component has not been requested yet.</div>}
      {visible && <Suspense fallback={<div className="fallback" role="status"><span className="spinner" /> Loading the split module…</div>}><LazyPanel /></Suspense>}
    </section>
    <section className="panel explanation"><h2>What to observe</h2><ul><li>The panel is loaded through a dynamic import.</li><li>Suspense displays its fallback while the promise is pending.</li><li>After the module resolves, React replaces the fallback with the component.</li></ul></section>
    <footer>Local learning example · React 18 · TypeScript</footer>
  </main>;
}
