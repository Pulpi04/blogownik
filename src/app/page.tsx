import Link from "next/link";
import PostGrid from "@/components/PostGrid";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <>
      <header>
        <h1>Blogownik</h1>
        <p>Blog o React, Next.js i TypeScript.</p>
        <Link href="/posts" className="btn btn-primary">Zobacz wszystkie wpisy</Link>
      </header>
      <section>
        <h2>Najnowsze wpisy</h2>
        <PostGrid posts={posts} />
      </section>
    </>
  );
}
