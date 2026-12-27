export interface Testimonial {
  id: string;
  clientName: string;
  company: string;
  country: string;
  rating: number;
  review: string;
  photo: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
}

const STORAGE_KEY = "ar_testimonials";

// No default testimonials: only real, verified reviews should be added.
const defaults: Testimonial[] = [];

export function loadTestimonials(): Testimonial[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaults;
  } catch { return defaults; }
}

export function getPublishedTestimonials(): Testimonial[] {
  return loadTestimonials().filter((t) => t.published);
}

export function getFeaturedTestimonials(): Testimonial[] {
  return loadTestimonials().filter((t) => t.published && t.featured);
}

export function saveTestimonials(list: Testimonial[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
