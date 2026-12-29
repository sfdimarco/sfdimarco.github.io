// The top of a page: its name in Mook's hand, a line or two, and somebody from the show standing on the edge.
export default function TownHead({ className = "", title, children, stage }) {
  return <header className={`town ${className}`}><div className="wrap town-row">
    <div className="town-words"><h1>{title}</h1>{children}</div>
    {stage && <div className="town-stage">{stage}</div>}
  </div></header>;
}
