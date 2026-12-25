import { CHANNEL_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from "../content/show";

// The address is also plain text: a mailto link does nothing in a browser with no mail app set up.
export default function ContactLinks() {
  return <div className="contact-links">
    <div className="actions"><a className="button button-yellow" href={`mailto:${EMAIL}`}>Email Mook</a><span className="contact-address">{EMAIL}</span></div>
    <div className="actions contact-places">
      <a className="text-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
      <a className="text-link" href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
      <a className="text-link" href={CHANNEL_URL} target="_blank" rel="noreferrer">YouTube</a>
    </div>
  </div>;
}
