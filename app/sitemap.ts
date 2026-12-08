import { MetadataRoute } from "next";
import { tours } from "@/lib/tours/data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://phinova.co.za";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/products/legion`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/products/invitro`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/products/cocm`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/products/concord`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/products/tours`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...tours.map((t) => ({
      url: `${BASE_URL}/products/tours/${t.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5,
    })),
  ];
}
