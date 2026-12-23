import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/pages/insights-pages";
import { postBySlug, posts } from "@/lib/content/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug.da }));
}

export async function generateMetadata({ params }: Props) {
  const post = postBySlug((await params).slug, "da");
  return post ? articleMetadata(post, "da") : {};
}

export default async function Page({ params }: Props) {
  const post = postBySlug((await params).slug, "da");
  if (!post) notFound();
  return <ArticlePage post={post} locale="da" />;
}
