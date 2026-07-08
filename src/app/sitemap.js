export default async function sitemap() {
  const baseUrl = "https://www.cineplexbd.com";

  // Static paths
  const staticRoutes = [
    "",
    "/showtimes",
    "/news",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic movie paths
  const movies = ["bonolota-express", "toofan", "spider-man", "dune-two"];
  const movieRoutes = movies.map((slug) => ({
    url: `${baseUrl}/movies/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // Dynamic news paths
  const news = [
    "toofan-box-office-record",
    "rajshahi-branch-announcement",
    "avatar-3-development-updates",
  ];
  const newsRoutes = news.map((slug) => ({
    url: `${baseUrl}/news/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...movieRoutes, ...newsRoutes];
}
