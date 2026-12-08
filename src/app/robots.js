import { SITE_URL } from "@/constants/site";

const PRIVATE = ["/profil", "/sebet", "/odenis-neticesi"];
const LOCALES = ["", "/ru", "/en"];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: LOCALES.flatMap((l) => PRIVATE.map((p) => `${l}${p}`)),
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
