import { Link } from "react-router-dom";
import { PATREON } from "../content/shop";

const Print = () => <svg viewBox="0 0 64 64" aria-hidden="true"><path className="ink" d="M9 7l45-1 1 50-47 2z" fill="#fff" /><path className="ink" d="M16 14l32-1v36l-32 1z" fill="#FFF03C" /><path className="ink" d="M20 19h9v9h-9zM33 17h11v8H33zM19 32h13v12H19zM36 30h9v15h-9z" fill="#6092DB" /></svg>;
const Jar = () => <svg viewBox="0 0 64 64" aria-hidden="true"><path className="ink" d="M20 8h25v6c8 5 7 9 7 17l-2 25q0 3-4 3H18q-4 0-4-3l-2-25c0-8 0-12 8-17z" fill="#fff" /><path className="ink" d="M18 45h9v9h-9zM29 46h9v9h-9zM40 45h8v9h-8z" fill="#EB6D83" /><path className="ink" d="M23 34h9v9h-9zM35 35h9v9h-9z" fill="#6092DB" /><path className="ink drop" d="M27 20h9v9h-9z" fill="#FFF03C" /></svg>;
const Pencil = () => <svg viewBox="0 0 64 64" aria-hidden="true"><path className="ink" d="M8 57l5-15L46 8l10 9-33 35z" fill="#FFF03C" /><path className="ink" d="M8 57l5-15 10 10z" fill="#fff" /><path className="ink" d="M40 14l10 10 6-7-10-9z" fill="#EB6D83" /><path className="ink scribble" d="M30 57c5-6 8 4 13-1s6 2 14-1" fill="none" /></svg>;

// Three things on a shelf at the foot of every page: something to take home, the jar, and a way to hire him.
export default function Shelf({ className = "" }) {
  return <nav className={`shelf ${className}`} aria-label="Shop, Patreon and hiring">
    <Link to="/shop"><Print /><span><b>Shop</b>Mook’s paintings, as prints</span></Link>
    <a href={PATREON.url} target="_blank" rel="noreferrer"><Jar /><span><b>Patreon</b>The tip jar</span></a>
    <Link to="/hire"><Pencil /><span><b>Work with Mook</b>Need something animated?</span></Link>
  </nav>;
}
