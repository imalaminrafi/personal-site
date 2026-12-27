import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPostBySlug } from "@/data/blogData";

const SITE = "https://alaminrafi.com";
const pages: Record<string, { title: string; description: string }> = {
  "/": { title: "Alamin Rafi | Web Designer & Developer for Small Businesses", description: "Alamin Rafi designs and builds fast, conversion-focused websites for small businesses, clinics, restaurants and local services." },
  "/blog": { title: "Blog | Web Design & Small Business Website Advice — Alamin Rafi", description: "Practical articles by Alamin Rafi on small-business websites, web-design costs, AI in design and getting more enquiries online." },
  "/portfolio": { title: "Portfolio | Selected Website Projects — Alamin Rafi", description: "Six curated website projects by Alamin Rafi: e-commerce, real estate, dental, restaurant, fitness and local-service websites." },
  "/contact": { title: "Contact Alamin Rafi | Start Your Website Project", description: "Contact Alamin Rafi about a new website or redesign. Email imalaminrafi@gmail.com and tell me about your project." },
  "/about-me": { title: "About Me | Alamin Rafi, Web Designer & Developer", description: "Meet Alamin Rafi, a web designer and developer helping small businesses grow with clear, fast, trustworthy websites." },
  "/about-alamin-rafi": { title: "Who Is Alamin Rafi? | Web Designer & Developer", description: "Learn who Alamin Rafi is, what he builds, and how he helps small businesses turn website visitors into customers." },
  "/books": { title: "Books | Alamin Rafi", description: "Books and reading recommendations from Alamin Rafi." },
  "/pricing": { title: "Website Pricing | Alamin Rafi", description: "Clear website design and development pricing from Alamin Rafi for small businesses." },
  "/faq": { title: "Frequently Asked Questions | Alamin Rafi", description: "Answers to common questions about working with Alamin Rafi on a website project." },
  "/privacy": { title: "Privacy Policy | Alamin Rafi", description: "How alaminrafi.com handles personal information." },
  "/terms": { title: "Terms of Service | Alamin Rafi", description: "Terms for using alaminrafi.com and working with Alamin Rafi." },
  "/sitemap": { title: "Sitemap | Alamin Rafi", description: "All pages, portfolio projects and blog posts on alaminrafi.com." },
  "/professional": { title: "Alamin Rafi — Professional Profile", description: "Professional profile, selected work and contact details for Alamin Rafi." },
  "/testimonials": { title: "Testimonials | Alamin Rafi", description: "What clients say about working with Alamin Rafi." }, "/gallery": { title: "Gallery | Alamin Rafi", description: "Photos and work gallery from Alamin Rafi." },
};
const projects: Record<string, string> = {
  "e-commerce-platform": "E-Commerce Platform",
  "business-dashboard": "Business Dashboard",
  "zenhealth-medical-website": "ZenHealth Medical Website",
  "portfolio-landing-page": "Portfolio Landing Page",
  "saas-application": "SaaS Application",
  "real-estate-portal": "Real Estate Portal",
};

function setMeta(selector: string, attr: string, key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

export default function RouteSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    let meta = pages[path];
    if (!meta && path.startsWith("/blog/")) {
      const post: any = getPostBySlug(path.slice(6));
      if (post) meta = { title: `${post.seoTitle || post.title} | Alamin Rafi`, description: post.metaDescription || post.excerpt || post.description || "An article by Alamin Rafi." };
    }
    if (!meta && path.startsWith("/portfolio/")) {
      const name = projects[path.slice(11)];
      if (name) meta = { title: `${name} | Portfolio — Alamin Rafi`, description: `${name}: a selected website project designed and built by Alamin Rafi.` };
    }
    if (!meta) meta = { title: "Alamin Rafi | Web Designer & Developer", description: "Fast, conversion-focused websites for small businesses by Alamin Rafi." };
    const url = `${SITE}${path === "/" ? "/" : path}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", path.startsWith("/blog/") ? "article" : "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = url;
  }, [pathname]);
  return null;
}
