export interface PricingPlan {
  id: string;
  name: string;
  iconName: 'Zap' | 'Star' | 'Crown';
  priceLabel: string;
  priceNote: string;
  delivery: string;
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
  accentFrom: string;
  accentTo: string;
  iconBg: string;
}

export interface AddonOption {
  id: string;
  name: string;
  priceLabel: string;
}

export const plans: PricingPlan[] = [
  { id: "basic",
    name: "Basic",
    iconName: "Zap",
    priceLabel: "€390+",
    priceNote: "Small business site, from",
    delivery: "5–7 days",
    highlighted: false,
    features: ["1–3 pages website", "Responsive design", "Contact form", "Standard SEO"],
    ctaLabel: "Get a Quote",
    accentFrom: "from-blue-500",
    accentTo: "to-cyan-500",
    iconBg: "bg-blue-50/50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
  { id: "standard",
    name: "Standard",
    iconName: "Star",
    priceLabel: "€790+",
    priceNote: "Business site, from",
    delivery: "7–10 days",
    highlighted: true,
    features: ["4–7 pages website", "SEO setup", "Speed optimization", "Social integration"],
    ctaLabel: "Get a Quote",
    accentFrom: "from-violet-500",
    accentTo: "to-cyan-500",
    iconBg: "bg-violet-50/50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
  },
  { id: "premium",
    name: "Premium",
    iconName: "Crown",
    priceLabel: "€1,490+",
    priceNote: "Advanced solution, from",
    delivery: "10–14 days",
    highlighted: false,
    features: ["8+ pages website", "Custom design", "Advanced features", "Priority support"],
    ctaLabel: "Get a Quote",
    accentFrom: "from-amber-500",
    accentTo: "to-orange-500",
    iconBg: "bg-amber-50/50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
];

export const addons: AddonOption[] = [
  { id: "extra-page", name: "Extra Page", priceLabel: "€60+" },
  { id: "custom-ui", name: "Custom UI Design", priceLabel: "€190+" },
  { id: "logo-design", name: "Logo Design", priceLabel: "€90+" },
  { id: "ecommerce", name: "E-commerce", priceLabel: "€390+" },
  { id: "booking", name: "Booking System", priceLabel: "€190+" },
  { id: "fast-delivery", name: "Fast Delivery", priceLabel: "€90+" },
];

export const maintenanceOption = {
  id: "maintenance",
  name: "Website Update / Maintenance",
  priceLabel: "€99/month+",
};
