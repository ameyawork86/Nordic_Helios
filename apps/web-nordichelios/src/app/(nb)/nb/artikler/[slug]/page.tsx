import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/pages/insights-pages";
import { postBySlug, posts } from "@/lib/content/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug.nb }));
}

export async function generateMetadata({ params }: Props) {
  const post = postBySlug((await params).slug, "nb");
  return post ? articleMetadata(post, "nb") : {};
}

export default async function Page({ params }: Props) {
  const post = postBySlug((await params).slug, "nb");
  if (!post) notFound();
  return <ArticlePage post={post} locale="nb" />;
}
