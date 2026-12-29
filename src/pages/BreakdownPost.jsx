import { Link, Navigate, useParams } from "react-router-dom";
import FhatReads from "../components/FhatReads";
import Loop from "../components/Loop";
import ArticleBlocks from "../components/ArticleBlocks";
import { breakdowns } from "../content/breakdowns";
import { episodes, watchUrl } from "../content/episodes";
import { formatDate } from "../lib/formatDate";
import { usePageTitle } from "../lib/usePageTitle";
export default function BreakdownPost() {
  const { slug } = useParams();
  const post = breakdowns.find(item => item.slug === slug);
  usePageTitle(post?.title || "Breakdowns", post?.summary);
  if (!post) return <Navigate to="/breakdowns" replace state={{ notFound: true }} />;
  const episode = episodes.find(item => item.id === post.episodeId);
  return <article className="wrap page article-page">
    <Link className="text-link back-link" to="/breakdowns">All breakdowns</Link>
    <header className="article-heading"><p className="post-meta">{post.category} <span aria-hidden="true">/</span> <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p><h1>{post.title}</h1><p className="article-summary">{post.summary}</p></header>
    {post.clip ? <figure className="article-art"><Loop name={post.clip} alt={post.imageAlt} /><figcaption>{post.imageAlt}</figcaption></figure> : <figure className="article-art"><img src={post.image} alt={post.imageAlt} /><figcaption>{post.imageAlt}</figcaption></figure>}
    <div className="article-body"><ArticleBlocks body={post.body} />{post.links && <div className="actions">{post.links.map(l => <a key={l.href} className="button" href={l.href}>{l.label}</a>)}</div>}</div>
    {episode && <aside className="related-episode"><p>Watch the cartoon</p><h2>{episode.title}</h2><a className="button button-yellow" href={watchUrl(episode.videoId)} target="_blank" rel="noreferrer">Watch on YouTube</a><Link className="text-link" to="/episodes">Browse episodes</Link></aside>}
    {post.film && <aside className="related-episode"><p>Watch the film</p><h2>{post.film}</h2><Link className="button button-yellow" to="/films">Go to Films</Link></aside>}
    <FhatReads key={slug} />
  </article>;
}
