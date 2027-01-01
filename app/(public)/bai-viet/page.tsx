import type { Metadata } from "next";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Bài viết chia sẻ kinh nghiệm gỗ | Đạt Thiên Phú Wood",
  description:
    "Chia sẻ kinh nghiệm chọn sàn gỗ tự nhiên, gỗ nguyên liệu teak, tần bì, độ ẩm gỗ chuẩn và cách bảo dưỡng sàn gỗ bền đẹp.",
};

export default function ArticlesPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Chia sẻ</p>
        <h1 className="text-5xl leading-tight text-stone-900">Bài viết</h1>
        <p className="max-w-3xl text-stone-700">
          Kinh nghiệm chọn sàn gỗ, gỗ nguyên liệu và bảo dưỡng sàn gỗ tự nhiên từ Đạt Thiên Phú Wood.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link key={article.slug} href={`/bai-viet/${article.slug}`} className="group">
            <Card className="h-full transition-shadow group-hover:shadow-lg">
              <CardContent className="space-y-3 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                  {article.date.split("-").reverse().join("/")}
                </p>
                <h2 className="text-2xl leading-snug text-stone-900 group-hover:text-amber-900">
                  {article.title}
                </h2>
                <p className="text-sm leading-6 text-stone-600">{article.description}</p>
                <p className="text-sm font-semibold text-amber-900">Đọc bài viết →</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
