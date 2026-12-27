import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedBlogPosts } from "@/lib/site-data";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Educational Resources",
  description:
    "Original forex trading education articles covering market structure, risk management, support and resistance, trading psychology, Smart Money Concepts, and Gold volatility.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allPosts = await getPublishedBlogPosts();
  const categories = ["All", ...Array.from(new Set(allPosts.map((p) => p.category)))];
  const selected = category && category !== "All" ? category : "All";
  const filtered = selected === "All" ? allPosts : allPosts.filter((p) => p.category === selected);

  return (
    <>
      <PageHeader
        eyebrow="EKnowFX Educational Desk"
        title="Trading Guides & Educational Resources"
        description="Structured, hype-free forex education written to strengthen your technical understanding, risk mathematics, and execution psychology."
        breadcrumb={[{ label: "Blog" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "All" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                className={
                  selected === cat
                    ? "rounded-lg border border-[#3A4392] bg-[#EEF1FB] px-3.5 py-2 text-xs font-semibold text-[#0F172A]"
                    : "rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600 hover:text-[#3A4392]"
                }
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <article key={post.id} className="ek-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-[#EEF1FB] px-2.5 py-0.5 font-mono text-[11px] text-[#3A4392]">
                      {post.category}
                    </span>
                    <span className="text-slate-500">{post.readTimeMinutes} min read</span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0F172A]">
                    <Link href={`/blog/${post.slug}`} className="hover:text-[#3A4392] transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs">
                  <span className="text-slate-500">{formatDate(post.publishedAt)}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#3A4392] hover:text-[#3A4392]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
