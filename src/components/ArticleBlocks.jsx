import Loop from "./Loop";

const Picture = ({ src, label, alt }) => <div className="pair-side"><img src={src} alt={alt || label} loading="lazy" /><b>{label}</b></div>;

// The blocks a breakdown's `body` can hold. README.md, “Add a breakdown”, lists them.
function Block({ block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if (block.h) return <h2>{block.h}</h2>;
  if (block.list) return <ul>{block.list.map((item, i) => <li key={i}>{item}</li>)}</ul>;
  if (block.img) return <figure><img src={block.img} alt={block.alt} loading="lazy" /><figcaption>{block.alt}</figcaption></figure>;
  if (block.clip) return <figure className="wide"><Loop name={block.clip} alt={block.alt} /><figcaption>{block.alt}</figcaption></figure>;
  if (block.pair) return <figure className={`wide pair${block.tall ? " pair-stack" : ""}`}><div>{block.pair.map(side => <Picture key={side.src} {...side} />)}</div>{block.note && <figcaption>{block.note}</figcaption>}</figure>;
  if (block.script) return <div className="script-line"><b>{block.script}</b><p>{block.see}</p>{block.say && <p><b>{block.who}</b> “{block.say}”</p>}</div>;
  if (block.facts) return <dl className="wide facts">{block.facts.map(([number, name]) => <div key={name}><dd>{number}</dd><dt>{name}</dt></div>)}</dl>;
  if (block.credits) return <dl className="credits">{block.credits.map(([who, what]) => <div key={who}><dt>{who}</dt><dd>{what}</dd></div>)}</dl>;
  return null;
}

export default function ArticleBlocks({ body }) {
  return body.map((block, i) => <Block key={i} block={block} />);
}

// Every word of a breakdown, for the search box.
export const wordsIn = (block) => typeof block === "string" ? block
  : [block.h, ...(block.list || []), block.alt, block.note, block.script, block.see, block.say, ...(block.pair || []).map(side => side.label), ...(block.facts || []).flat(), ...(block.credits || []).flat()].filter(Boolean).join(" ");
