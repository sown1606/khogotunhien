import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleContent } from "@/components/public/article-content";
import { Card, CardContent } from "@/components/ui/card";
import { articles, getArticle } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title} | Đạt Thiên Phú Wood`,
    description: article.description,
    openGraph: { title: article.title, description: article.description, type: "article" },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-4">
        <Link href="/bai-viet" className="text-sm font-semibold text-amber-900 hover:underline">
          ← Tất cả bài viết
        </Link>
        <h1 className="text-4xl leading-tight text-stone-900 md:text-5xl">{article.title}</h1>
        <p className="text-sm text-stone-500">Đạt Thiên Phú Wood · {article.date.split("-").reverse().join("/")}</p>
      </div>
      <Card>
        <CardContent className="p-6 md:p-10">
          <ArticleContent content={article.content} />
        </CardContent>
      </Card>
      <div className="space-y-4">
        <h2 className="text-3xl text-stone-900">Bài viết khác</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {others.map((other) => (
            <Link key={other.slug} href={`/bai-viet/${other.slug}`} className="group">
              <Card className="h-full transition-shadow group-hover:shadow-lg">
                <CardContent className="space-y-2 p-5">
                  <h3 className="text-lg leading-snug text-stone-900 group-hover:text-amber-900">
                    {other.title}
                  </h3>
                  <p className="text-sm font-semibold text-amber-900">Đọc bài viết →</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
