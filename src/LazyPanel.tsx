export default function LazyPanel() {
  return <article className="loaded">
    <p className="eyebrow">MODULE READY</p>
    <h2>Deferred content is here.</h2>
    <p>This component lives in a separate module. The browser requests it only after you press the load button.</p>
    <div className="metrics"><div><strong>1</strong><span>lazy module</span></div><div><strong>650 ms</strong><span>demo delay</span></div><div><strong>0</strong><span>backend calls</span></div></div>
  </article>;
}
