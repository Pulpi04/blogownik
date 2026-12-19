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
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </aside>
    </div>
  );
}
