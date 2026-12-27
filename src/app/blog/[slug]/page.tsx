import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") return { title: "Article Not Found" };

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

function renderMarkdownBlocks(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="mt-8 font-display text-2xl font-bold text-[#0F172A]">
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }
    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={idx} className="mt-6 font-display text-lg font-semibold text-[#0F172A]">
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    }
    if (trimmed.split("\n").every((line) => line.trim().startsWith("- ") || line.trim().match(/^\d+\.\s/))) {
      const lines = trimmed.split("\n");
      const ordered = lines[0].trim().match(/^\d+\.\s/);
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag
          key={idx}
          className={`mt-4 space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 ${
            ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {lines.map((line, li) => (
            <li key={li}>{line.replace(/^(-|\d+\.)\s+/, "").replace(/\*\*(.*?)\*\*/g, "$1")}</li>
          ))}
        </Tag>
      );
    }
    return (
      <p key={idx} className="mt-4 text-base leading-relaxed text-slate-600">
        {trimmed.replace(/\*\*(.*?)\*\*/g, "$1")}
      </p>
    );
  });
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${post.category} · ${post.readTimeMinutes} min read · ${formatDate(post.publishedAt)}`}
        title={post.title}
        description={post.excerpt}
        breadcrumb={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
      />

      <article className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5 text-xs text-slate-600">
            <span>By {post.authorName}</span>
            <span>Published {formatDate(post.publishedAt)}</span>
          </div>

          <div className="mt-4">{renderMarkdownBlocks(post.content)}</div>

          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-10 rounded-xl border border-amber-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
              <p>
                Educational content only. Forex and leveraged instruments carry significant risk of loss and are not
                suitable for all investors.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A4392] hover:text-[#3A4392]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all articles
            </Link>
            <Link
              href="/enroll"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
            >
              Explore Structured Training
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
