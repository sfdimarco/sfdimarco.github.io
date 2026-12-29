import Actor from "./Actor";
import PageTitle from "./PageTitle";
import TownHead from "./TownHead";

// The top of the Films page: Smite Force already have the good seats.
export default function FilmsHead() {
  return <TownHead className="town-films" title={<PageTitle text="Films" act="pop" most={150} color="#FFEDED" />} stage={<Actor who="smite" label="Bronconius, Rose and Gil, watching the films. Make a noise" />}><p className="town-lead">Music, no voices. Turn the sound on.</p></TownHead>;
}
