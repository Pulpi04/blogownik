import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  const tags = await getAllTags();

  return (
    <div className="blog-layout">
      <div>{children}</div>
      <aside>
        <h2>Tagi</h2>
        <div className="blog-tags">
          {tags.map((tag) => (
            <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="tag">
              {tag}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
