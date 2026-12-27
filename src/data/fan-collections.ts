export const FAN_COLLECTIONS = [
  {
    slug: "thalapathy",
    title: "Thalapathy",
    subtitle: "For the fans who bring the first-day energy.",
    image: "/images/product-hukum-tee.jpg",
    accent: "#F5C400",
  },
  {
    slug: "thala",
    title: "Thala",
    subtitle: "A quieter kind of style. An unmistakable kind of fandom.",
    image: "/images/product-oct-tee.jpg",
    accent: "#A64B33",
  },
  {
    slug: "thalaivar",
    title: "Thalaivar",
    subtitle: "Big-screen presence, made for everyday wear.",
    image: "/images/product-royal-tee.jpg",
    accent: "#D4A853",
  },
] as const;

export type FanCollectionSlug = (typeof FAN_COLLECTIONS)[number]["slug"];
