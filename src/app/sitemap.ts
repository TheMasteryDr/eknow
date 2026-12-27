import type { MetadataRoute } from "next";
import {
  getPublishedAnalyses,
  getPublishedBlogPosts,
  getPublishedProgrammes,
  getPublishedStrategies,
  getPublishedTeam,
} from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://eknowfx.com").replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/academy",
    "/strategies",
    "/market-analysis",
    "/team",
    "/tools",
    "/tools/position-size-calculator",
    "/blog",
    "/faqs",
    "/contact",
    "/enroll",
    "/privacy-policy",
    "/terms-of-use",
    "/risk-disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1.0 : route === "/academy" || route === "/enroll" ? 0.9 : 0.75,
  }));

  const [programmes, strategies, analyses, posts, team] = await Promise.all([
    getPublishedProgrammes(),
    getPublishedStrategies(),
    getPublishedAnalyses(),
    getPublishedBlogPosts(),
    getPublishedTeam(),
  ]);

  return [
    ...staticRoutes,
    ...programmes.map((p) => ({
      url: `${baseUrl}/academy/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...strategies.map((s) => ({
      url: `${baseUrl}/strategies/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...analyses.map((a) => ({
      url: `${baseUrl}/market-analysis/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...posts.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...team.map((t) => ({
      url: `${baseUrl}/team/${t.slug}`,
      lastModified: t.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
