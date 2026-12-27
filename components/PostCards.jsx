import Cover from "@/components/Cover";
import { nice } from "@/lib/date";
export default function PostCards({ posts, big }) {
  return (
    <ul className={big || posts.length === 1 ? "posts has-big" : "posts"}>
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/blog/${p.slug}`}>
            <Cover art={p.art} cat={p.cat} />
            <div><h3>{p.title}</h3><p>{p.excerpt}</p><small>{p.catName}, <time dateTime={p.date}>{nice(p.date)}</time>, {p.minutes} min read</small></div>
          </a>
        </li>
      ))}
    </ul>
  );
}
