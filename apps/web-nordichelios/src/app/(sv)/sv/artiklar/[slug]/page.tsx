import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/pages/insights-pages";
import { postBySlug, posts } from "@/lib/content/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug.sv }));
}

export async function generateMetadata({ params }: Props) {
  const post = postBySlug((await params).slug, "sv");
  return post ? articleMetadata(post, "sv") : {};
}

export default async function Page({ params }: Props) {
  const post = postBySlug((await params).slug, "sv");
  if (!post) notFound();
  return <ArticlePage post={post} locale="sv" />;
}
