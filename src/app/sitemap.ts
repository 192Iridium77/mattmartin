import type { MetadataRoute } from "next";

const site = "https://www.mattmartin.au";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${site}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site}/blog/capital-guarded-by-social-proof`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${site}/blog/recursive-human-improvement`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${site}/blog/how-to-build-apps-with-parallel-agents`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site}/apps`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/games`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site}/books`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site}/certifications`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
