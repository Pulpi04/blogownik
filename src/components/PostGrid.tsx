import type { Post } from "@/lib/posts";
import PostCard from "./PostCard";

export default function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))" }}>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
