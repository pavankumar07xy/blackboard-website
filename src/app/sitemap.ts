import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/gallery", "/contact", "/book-a-table"].map(
    (path) => ({
      url: `https://blackboardrestaurant.com${path}`,
    }),
  );
}
