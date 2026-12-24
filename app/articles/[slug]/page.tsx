import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticleDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const article = articles.find((item) => item.slug === resolvedParams.slug);
  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-black">
          <p className="text-sm uppercase tracking-[0.35em] text-black/70 mb-4">{article.category}</p>
          <h1 className="text-lg sm:text-xl font-bold leading-tight mb-6">{article.title}</h1>
          <div className="flex flex-col gap-3 text-sm md:text-base text-black/80">
            <span>{article.date}</span>
          </div>
        </div>
      </section>

      <section className="max-w-auto mx-auto px-6 py-16">
        <div className=" p-10">
            <div className="space-y-6 text-[#333333] leading-relaxed font-sans text-base sm:text-lg">
              {article.content.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 pt-8">
              <Link href="/articles" className="text-[#111111] font-bold uppercase tracking-[0.25em] hover:text-[#2e7d32]">
                ← Back to Articles
              </Link>
              <div className="text-sm text-[#444444]">Explore more expert content for food safety and process improvement.</div>
            </div>
          </div>
      </section>
    </main>
  );
}
