import { useState } from "react";
import { useLocation } from "react-router-dom";
import Actor from "../components/Actor";
import PageTitle from "../components/PageTitle";
import TownHead from "../components/TownHead";
import PostList from "../components/PostList";
import { wordsIn } from "../components/ArticleBlocks";
import { breakdowns } from "../content/breakdowns";
import { usePageTitle } from "../lib/usePageTitle";
export default function Breakdowns() {
  usePageTitle("Breakdowns");
  const [query, setQuery] = useState(""), [pen, setPen] = useState(null);
  const location = useLocation();
  const search = query.trim().toLocaleLowerCase();
  const posts = breakdowns.filter(post => [post.title, post.summary, post.category, ...post.body.map(wordsIn)].join(" ").toLocaleLowerCase().includes(search));
  return <><TownHead className="town-breakdowns" title={<PageTitle text="Breakdowns" act="ink" most={112} />} stage={<Actor who="marks" onSay={setPen} label="A character being drawn, one mark at a time. Slide along to draw, tap for somebody else" />}>
      <p className="town-lead">How a drawing becomes a shot: the paintings, the mistakes, and the fixes.</p>
      <p className="now-on">{pen ? <><b>{pen.name}: mark {pen.n} of {pen.total}</b> Slide along to draw. Tap for somebody else.</> : "\u00a0"}</p>
    </TownHead><div className="wrap page">
    {location.state?.notFound && <p className="notice" role="status">That breakdown wasn’t found. Browse the articles below.</p>}
    <div className="search-row"><label htmlFor="post-search">Find a breakdown</label><input id="post-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search episodes, art, or process" /></div>
    <p className="sr-only" role="status">{posts.length} {posts.length === 1 ? "article" : "articles"} found</p>
    {posts.length ? <PostList posts={posts} headingLevel={2} /> : <p className="empty-state">No breakdowns match “{query}”. Try another word or clear your search.</p>}
  </div></>;
}
