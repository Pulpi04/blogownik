import { notFound } from "next/navigation";
import PostGrid from "@/components/PostGrid";
import { getAllPosts } from "@/lib/posts";

type Props = { params: Promise<{ tag: string }> };

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = (await getAllPosts()).filter((post) => post.tags.includes(tag));
  if (posts.length === 0) notFound();

  return (
    <>
      <h1>Wpisy z tagiem „{tag}”</h1>
      <PostGrid posts={posts} />
    </>
  );
}
