import { Link } from "react-router-dom";
import Actor from "../components/Actor";
import PageTitle from "../components/PageTitle";
import { usePageTitle } from "../lib/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return <div className="lost"><div className="wrap"><h1><PageTitle text="Lost" act="fall" most={170} /></h1><p>There’s no page here. Otis is looking for it.</p><div className="actions"><Link className="button" to="/">Go home</Link><Link className="text-link" to="/episodes">Episodes</Link><Link className="text-link" to="/films">Films</Link><Link className="text-link" to="/shop">Shop</Link></div></div>
    <Actor who="otis" label="Otis, sniffing around for the page. Call him" /></div>;
}
