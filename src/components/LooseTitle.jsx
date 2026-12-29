import { useState } from "react";

// Faulty by name. Touch a letter and its bolt gives: it swings from one corner until somebody taps it straight.
export default function LooseTitle({ lines, children }) {
  const [loose, setLoose] = useState({ "0-5": true });
  const text = lines.join(" ");
  return <h1 className="ft-loose"><span className="sr-only">{text}</span><span aria-hidden="true">{lines.map((line, l) => <span className="ft-loose-line" key={line}>{[...line].map((ch, i) => { const k = `${l}-${i}`; return <span key={k} className={loose[k] ? "off" : ""} onClick={() => setLoose(s => ({ ...s, [k]: !s[k] }))}>{ch}</span>; })}{l === lines.length - 1 && children}</span>)}</span></h1>;
}
