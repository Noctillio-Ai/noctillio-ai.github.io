import type { MetadataRoute } from "next";
import { nav, projects } from "@/lib/site";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

type RouteMeta = {
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
  images?: string[];
};

const routeMeta: Record<string, RouteMeta> = {
  "/": {
    changeFrequency: "weekly",
    priority: 1.0,
    images: [
      `${SITE_URL}/og-image.png`,
      `${SITE_URL}/logo/noctillio-mark-white.png`,
    ],
  },
  "/projects": {
    changeFrequency: "weekly",
    priority: 0.9,
    images: Array.from(
      new Set(
        projects.flatMap((p) =>
          [p.banner, p.logo].filter((img): img is string => Boolean(img))
        )
      )
    ).map((img) => `${SITE_URL}${img}`),
  },
  "/about": {
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${SITE_URL}/logo/noctillio-mark-white.png`],
  },
  "/contribute": {
    changeFrequency: "monthly",
    priority: 0.8,
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return nav.map((item) => {
    // Match next.config.ts's trailingSlash: true output (avoids a redirect hop),
    // while keeping the bare root URL as "/".
    const path = item.href === "/" ? "/" : `${item.href}/`;
    const meta = routeMeta[item.href];

    return {
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: meta?.changeFrequency ?? "monthly",
      priority: meta?.priority ?? 0.5,
      ...(meta?.images ? { images: meta.images } : {}),
    };
  });
}
