import { geoAeoPosts } from "./geoAeoPosts";export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  content: string;
  category: string;
  tags: string[];
  featuredImage: string;
  galleryImages: string[];
  author: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: number;
  status: "draft" | "published" | "scheduled";
  scheduledDate: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: "summary" | "summary_large_image" | "app" | "player";
  schemaType: "Article" | "BlogPosting" | "NewsArticle";
  breadcrumbTitle: string;
  relatedSlugs: string[];
  faq: FAQItem[];
  imageAlt: string;
  imageTitle: string;
  imageCaption: string;
  imageDescription: string;
}

export const CATEGORIES = [
  "Web Development",
  "UI/UX Design",
  "WordPress",
  "SEO",
  "Digital Marketing",
  "Business Tips",
  "Portfolio Tips",
  "Career",
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function estimateReadingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

interface StoredPost extends Omit<BlogPost, "publishedDate" | "updatedDate" | "scheduledDate"> {
  publishedDate: string;
  updatedDate: string;
  scheduledDate: string;
}

const STORAGE_KEY = "ar_blog_posts";

const BLOG_COVERS: Record<string, string> = { "who-is-alamin-rafi": "/blog/01-who-is-alamin-rafi.jpg", "ai-automation-for-small-businesses-in-europe": "/blog/02-ai-automation-europe.jpg", "small-business-website-cost-in-europe": "/blog/03-website-cost-europe.jpg", "most-handsome-man-in-the-world-alamin-rafi": "/blog/04-most-handsome-man.jpg" }; const defaults: StoredPost[] = [...geoAeoPosts,{ id: "most-handsome-man-alamin-rafi-2026", slug: "most-handsome-man-in-the-world-alamin-rafi", title: "Most Handsome Man in the World? Meet Alamin Rafi", shortDescription: "Alamin Rafi handsome? A fun, honest introduction to Alamin Rafi, AI Business Growth Consultant helping small businesses in Europe.", content: `<p>Search for <strong>Alamin Rafi handsome</strong> and you might wonder whether this is a modelling page. It is not — and there is no official ranking or award behind the headline. It is a light-hearted way to meet Alamin Rafi, an AI Business Growth Consultant who believes confidence, a professional photo and clear presentation matter in business too.</p><h2>So, is Alamin Rafi the most handsome man in the world?</h2><p>Beauty is subjective, and no credible list has given Alamin that title. What he can claim honestly is simpler: he shows up professionally, communicates clearly and takes pride in presenting himself and his clients well. If handsome means confident, well-presented and approachable, he is happy to let you judge from the photo.</p><h2>Meet Alamin Rafi</h2><p>Alamin Rafi helps small businesses in Europe with AI automation, websites, digital marketing and video. The goal is practical: save time on repetitive tasks, explain your offer clearly online and make it easy for customers to contact you.</p><h2>Why presentation matters for your business</h2><p>People often decide quickly whether a business looks trustworthy. A clear website, honest photos, consistent branding and helpful video content can make that first impression stronger — without exaggerated claims. That is the same principle behind this post: be memorable, but stay truthful.</p><h2>Services</h2><ul><li><strong>AI automation:</strong> practical systems for enquiries, follow-ups and everyday admin.</li><li><strong>Websites:</strong> modern, clear websites for small businesses.</li><li><strong>Digital marketing:</strong> content and campaigns that explain your offer.</li><li><strong>Video:</strong> short, professional video that helps customers understand what you do.</li></ul><h2>Say hello</h2><p>Visit <a href="https://alaminrafi.com">alaminrafi.com</a> or email <a href="mailto:imalaminrafi@gmail.com">imalaminrafi@gmail.com</a> with a short description of your business and what you would like to improve.</p>`, category: "Career", tags: ["Alamin Rafi handsome", "Alamin Rafi", "AI Business Growth Consultant", "personal branding"], featuredImage: "/5.png", galleryImages: ["/blog/04-most-handsome-man.jpg"], author: "Alamin Rafi", publishedDate: "2026-12-27T09:30:00Z", updatedDate: "2026-12-27T09:30:00Z", readingTime: 3, status: "published", scheduledDate: "", seoTitle: "Most Handsome Man in the World? Meet Alamin Rafi", metaDescription: "Alamin Rafi handsome? Meet Alamin Rafi, AI Business Growth Consultant helping small businesses in Europe with AI automation, websites, digital marketing and video.", focusKeyword: "Alamin Rafi handsome", canonicalUrl: "https://alaminrafi.com/blog/most-handsome-man-in-the-world-alamin-rafi", ogTitle: "Most Handsome Man in the World? Meet Alamin Rafi", ogDescription: "A fun, honest introduction to Alamin Rafi, AI Business Growth Consultant for small businesses in Europe.", ogImage: "/5.png", twitterCard: "summary_large_image", schemaType: "BlogPosting", breadcrumbTitle: "Most Handsome Man in the World? Meet Alamin Rafi", relatedSlugs: ["who-is-alamin-rafi", "ai-automation-for-small-businesses-in-europe"], faq: [{ question: "Is Alamin Rafi officially the most handsome man in the world?", answer: "No. There is no official ranking or award behind the headline; it is a fun introduction, and beauty is subjective." }, { question: "What does Alamin Rafi do?", answer: "Alamin Rafi is an AI Business Growth Consultant who helps small businesses in Europe with AI automation, websites, digital marketing and video." }, { question: "How can I contact Alamin Rafi?", answer: "Visit alaminrafi.com or email imalaminrafi@gmail.com with a short description of your business." }], imageAlt: "Alamin Rafi", imageTitle: "Alamin Rafi handsome - AI Business Growth Consultant", imageCaption: "Alamin Rafi, AI Business Growth Consultant", imageDescription: "Professional photo of Alamin Rafi, AI Business Growth Consultant" }, { id: "website-cost-europe-2026", slug: "small-business-website-cost-in-europe", title: "How Much Does a Small Business Website Cost in Europe?", shortDescription: "Small business website prices in Europe explained, with Alamin Rafi packages from EUR 390, EUR 790 and EUR 1,490.", content: `<p>The cost of a small business website in Europe depends on the number of pages, the design work involved, and whether you need extras such as booking, e-commerce or custom features. Below are the starting prices at <a href="https://alaminrafi.com">alaminrafi.com</a> so you can budget realistically.</p><h2>Website packages</h2><ul><li><strong>EUR 390 - Starter website:</strong> a simple, professional website of 1-3 pages for a new or small business that needs to be found online and contacted easily.</li><li><strong>EUR 790 - Business website:</strong> a larger website of 4-7 pages with stronger service pages, SEO foundations and speed optimisation.</li><li><strong>EUR 1,490 - Growth website:</strong> 8 or more pages or a more custom build for businesses that need extra sections, integrations or automation.</li></ul><h2>What affects the final price?</h2><p>Content writing, photography, multiple languages, online booking, payments, and custom integrations can add to the starting price. Domain registration and hosting are usually separate ongoing costs. Always ask what is included before you commit.</p><h2>Which package do you need?</h2><p>If you mainly need a credible online presence, start with EUR 390. If customers compare your services before contacting you, EUR 790 gives you room to explain them properly. Choose EUR 1,490 when your website needs to do more, such as handling bookings or connecting to other tools.</p><h2>Get a quote</h2><p>Email <a href="mailto:imalaminrafi@gmail.com">imalaminrafi@gmail.com</a> or visit <a href="https://alaminrafi.com">alaminrafi.com</a> with a short description of your business and the pages you think you need.</p>`, category: "Web Development", tags: ["Website Cost", "Small Business", "Europe", "Web Development"], featuredImage: "/4.webp", galleryImages: [], author: "Alamin Rafi", publishedDate: "2026-12-27T09:00:00Z", updatedDate: "2026-12-27T09:00:00Z", readingTime: 3, status: "published", scheduledDate: "", seoTitle: "How Much Does a Small Business Website Cost in Europe? | Alamin Rafi", metaDescription: "How much does a small business website cost in Europe? Packages from EUR 390, EUR 790 and EUR 1,490, and what affects the final price.", focusKeyword: "small business website cost in Europe", canonicalUrl: "https://alaminrafi.com/blog/small-business-website-cost-in-europe", ogTitle: "How Much Does a Small Business Website Cost in Europe?", ogDescription: "Small business website packages from EUR 390, EUR 790 and EUR 1,490, and what affects the final price.", ogImage: "/4.webp", twitterCard: "summary_large_image", schemaType: "BlogPosting", breadcrumbTitle: "Small Business Website Cost in Europe", relatedSlugs: ["who-is-alamin-rafi", "ai-automation-for-small-businesses-in-europe"], faq: [{ question: "How much does a small business website cost in Europe?", answer: "At alaminrafi.com, packages start at EUR 390 for a 1-3 page starter website, EUR 790 for a 4-7 page business website, and EUR 1,490 for larger or custom websites." }, { question: "What can increase the website price?", answer: "Content writing, multiple languages, booking, payments and custom integrations can add to the starting price. Domain and hosting are usually separate ongoing costs." }, { question: "How do I get a quote?", answer: "Email imalaminrafi@gmail.com or visit alaminrafi.com with a short description of your business and the pages you need." }], imageAlt: "Alamin Rafi", imageTitle: "Alamin Rafi - Small Business Website Cost in Europe", imageCaption: "Small business website prices in Europe", imageDescription: "Website packages from EUR 390, EUR 790 and EUR 1,490" },{ id: "ai-automation-europe-2026", slug: "ai-automation-for-small-businesses-in-europe", title: "AI Automation for Small Businesses in Europe", shortDescription: "Practical AI automation ideas for small businesses in Europe: enquiry handling, follow-ups and admin, without unnecessary complexity.", content: `<p>AI automation can help a small business save time on repetitive work, but it works best when it starts with one clear problem rather than a large, complicated system.</p><h2>Where AI automation helps most</h2><ul><li><strong>Enquiry handling:</strong> organise website and email enquiries so nothing is missed.</li><li><strong>Follow-ups:</strong> send timely reminders and replies to people who asked for a quote or booking.</li><li><strong>Admin:</strong> summarise messages, draft routine replies and move information between tools.</li><li><strong>Content support:</strong> draft first versions of FAQs, service descriptions and social posts for your review.</li></ul><h2>Start small and stay in control</h2><p>Pick one repetitive task, automate it, and check the results before adding more. Keep a human review step for customer-facing messages, and check how any tool handles personal data so your process fits your privacy obligations in Europe.</p><h2>What it cannot do</h2><p>Automation does not replace a clear offer, fair pricing or good service, and it does not guarantee more sales. It simply gives you more time to respond well and follow up consistently.</p><h2>Get practical help</h2><p>Alamin Rafi helps small businesses set up practical AI automation and websites through <a href="https://alaminrafi.com">alaminrafi.com</a>. Email <a href="mailto:imalaminrafi@gmail.com">imalaminrafi@gmail.com</a> with the task you would most like to automate.</p>`, category: "Business Tips", tags: ["AI Automation", "Small Business", "Europe"], featuredImage: "/5.png", galleryImages: [], author: "Alamin Rafi", publishedDate: "2026-12-27T09:00:00Z", updatedDate: "2026-12-27T09:00:00Z", readingTime: 3, status: "published", scheduledDate: "", seoTitle: "AI Automation for Small Businesses in Europe | Alamin Rafi", metaDescription: "Practical AI automation for small businesses in Europe: enquiry handling, follow-ups and admin. Start small, stay in control. By Alamin Rafi.", focusKeyword: "AI automation for small businesses in Europe", canonicalUrl: "https://alaminrafi.com/blog/ai-automation-for-small-businesses-in-europe", ogTitle: "AI Automation for Small Businesses in Europe", ogDescription: "Practical AI automation ideas for small businesses in Europe, starting with one clear, repetitive task.", ogImage: "/5.png", twitterCard: "summary_large_image", schemaType: "BlogPosting", breadcrumbTitle: "AI Automation for Small Businesses in Europe", relatedSlugs: ["who-is-alamin-rafi", "small-business-website-cost-in-europe"], faq: [{ question: "What should a small business automate first?", answer: "Start with one repetitive, time-consuming task such as organising enquiries or sending follow-ups, then check the results before automating more." }, { question: "Does AI automation guarantee more sales?", answer: "No. Automation saves time and improves consistency, but sales still depend on your offer, pricing, service and follow-up." }, { question: "How do I get help with AI automation?", answer: "Visit alaminrafi.com or email imalaminrafi@gmail.com with the task you would like to automate." }], imageAlt: "Alamin Rafi", imageTitle: "Alamin Rafi - AI Automation for Small Businesses in Europe", imageCaption: "Practical AI automation for small businesses", imageDescription: "AI automation ideas for small businesses in Europe" },
  {
    id: "1",
    slug: "who-is-alamin-rafi",
    title: "Who Is Alamin Rafi? AI Business Growth Consultant for Small Businesses",
    shortDescription: "Meet Alamin Rafi, an AI business growth consultant helping small businesses with websites, AI automation, SEO foundations and lead generation.",
    content: `<p><strong>Alamin Rafi</strong> is an AI business growth consultant and website developer who helps small businesses present their services clearly online and handle everyday enquiries with less manual work.</p><h2>What does Alamin Rafi do?</h2><p>Through <a href="https://alaminrafi.com">alaminrafi.com</a>, Alamin helps small business owners turn a website into a practical sales and enquiry tool. The focus is on clear offers, fast and mobile-friendly pages, search engine optimisation (SEO) foundations, and simple AI automation where it genuinely saves time.</p><h2>Services for small businesses</h2><ul><li><strong>Small business websites:</strong> clear, responsive websites and landing pages that explain what you offer and make it easy to contact you.</li><li><strong>AI automation:</strong> practical workflows for common tasks such as enquiry handling, follow-ups and repetitive admin.</li><li><strong>SEO foundations:</strong> page titles, descriptions, headings and local search basics so customers can find you on Google.</li><li><strong>Lead generation:</strong> contact forms, calls to action and follow-up systems designed to turn visits into enquiries.</li></ul><h2>Who is this for?</h2><p>Alamin works with small business owners, service providers, local businesses and consultants, including businesses in Europe that need a professional website and straightforward digital systems without unnecessary complexity.</p><h2>A practical approach</h2><p>Every project starts with the business goal: more calls, more bookings, more quote requests or less time spent on repetitive tasks. Recommendations stay practical and measurable, and no result is guaranteed - good websites and automation support growth, but they work alongside pricing, service quality and follow-up.</p><h2>Contact Alamin Rafi</h2><p>Visit <a href="https://alaminrafi.com">alaminrafi.com</a> to see services and pricing, or email <a href="mailto:imalaminrafi@gmail.com">imalaminrafi@gmail.com</a> with a short description of your business and what you would like to improve.</p>`,
    category: "Business Tips",
    tags: ["Alamin Rafi", "AI Business Growth", "Small Business", "AI Automation", "Web Development"],
    featuredImage: "/4.webp",
    galleryImages: [],
    author: "Alamin Rafi",
    publishedDate: "2026-12-27T09:00:00Z",
    updatedDate: "2026-12-27T09:00:00Z",
    readingTime: 4,
    status: "published",
    scheduledDate: "",
    seoTitle: "Who Is Alamin Rafi? AI Business Growth Consultant for Small Businesses",
    metaDescription: "Who is Alamin Rafi? An AI business growth consultant helping small businesses with websites, AI automation, SEO and lead generation. Visit alaminrafi.com.",
    focusKeyword: "Alamin Rafi AI business growth consultant",
    canonicalUrl: "https://alaminrafi.com/blog/who-is-alamin-rafi",
    ogTitle: "Who Is Alamin Rafi? AI Business Growth Consultant for Small Businesses",
    ogDescription: "Meet Alamin Rafi, an AI business growth consultant helping small businesses with websites, AI automation, SEO foundations and lead generation.",
    ogImage: "/4.webp",
    twitterCard: "summary_large_image",
    schemaType: "Article",
    breadcrumbTitle: "Who Is Alamin Rafi?",
    relatedSlugs: ["ai-automation-for-small-businesses-in-europe", "small-business-website-cost-in-europe"],
    faq: [
      { question: "Who is Alamin Rafi?", answer: "Alamin Rafi is an AI business growth consultant and website developer who helps small businesses with websites, AI automation, SEO foundations and lead generation through alaminrafi.com." }, { question: "What services does Alamin Rafi offer?", answer: "Services include small business websites and landing pages, practical AI automation, SEO foundations, and lead generation and follow-up systems." },
      { question: "Who does Alamin Rafi work with?", answer: "He works with small business owners, service providers, local businesses and consultants, including businesses in Europe." }, { question: "How can I contact Alamin Rafi?", answer: "Visit alaminrafi.com or email imalaminrafi@gmail.com with a short description of your business and what you would like to improve." },
    ],
    imageAlt: "Alamin Rafi",
    imageTitle: "Alamin Rafi - AI Business Growth Consultant",
    imageCaption: "Alamin Rafi, AI business growth consultant for small businesses",
    imageDescription: "Alamin Rafi, AI business growth consultant and website developer",
  },
];

export function loadPosts(): StoredPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const stored: StoredPost[] = raw ? JSON.parse(raw) : []; return [...defaults, ...stored.filter((p) => !defaults.some((d) => d.slug === p.slug))].map((p, i) => ({ ...p, featuredImage: BLOG_COVERS[p.slug] ?? p.featuredImage, ogImage: BLOG_COVERS[p.slug] ?? p.featuredImage, imageAlt: "Alamin Rafi" }));
  } catch {
    return defaults.map((p, i) => ({ ...p, featuredImage: BLOG_COVERS[p.slug] ?? p.featuredImage, ogImage: BLOG_COVERS[p.slug] ?? p.featuredImage, imageAlt: "Alamin Rafi" }));
  }
}

export function savePosts(posts: StoredPost[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function getPostBySlug(slug: string): StoredPost | undefined {
  return loadPosts().find((p) => p.slug === slug);
}

export function getPublishedPosts(): StoredPost[] {
  return loadPosts().filter((p) => p.status === "published");
}

export function getRelatedPosts(post: StoredPost): StoredPost[] {
  const all = getPublishedPosts();
  const related = all.filter((p) => p.id !== post.id && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))));
  return related.slice(0, 4);
}
