import {
  Calendar,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

export type ContactInfoItem = {
  Icon: LucideIcon;
  title: string;
  main: string;
  sub: string;
};

export const contactInfo: ContactInfoItem[] = [
  { Icon: Phone, title: "Call Us", main: "(510) 755-5616", sub: "Mon–Fri, 7:30 AM–5 PM" },
  { Icon: Mail, title: "Email", main: "info@visionablelandscaping.com", sub: "We reply within 24 hours" },
  { Icon: MapPin, title: "Service Area", main: "Bay Area", sub: "Based in Fremont" },
  { Icon: Calendar, title: "Site Visits", main: "7 days a week", sub: "Evenings by appointment" },
];

export const whyChooseItems = [
  "See your yard in 3D in the design phase, before we build",
  "Our own crew, start to finish",
  "Licensed & insured · CSLB #1101860",
  "Techo-Bloc certified Techo-Pro contractor",
  "NDS certified professional drainage contractor",
] as const;

/** The cities the site says we serve, in the order we name them: the four we
 *  most want first, home base last. The homepage FAQ, the business schema's
 *  areaServed and every service page's schema read from this list, so change it
 *  here and nowhere else. Keep public/llms.txt in step by hand. Only some of
 *  these have a city page; those live in src/lib/areas.ts. */
export const serviceCities = [
  "Los Altos",
  "Los Altos Hills",
  "Palo Alto",
  "Saratoga",
  "Los Gatos",
  "Cupertino",
  "Mountain View",
  "Sunnyvale",
  "San Jose",
  "Santa Clara",
  "San Carlos",
  "San Mateo",
  "Atherton",
  "Fremont",
] as const;

/** Used only to pick a city name out of a typed address for analytics (see
 *  ContactForm). It is wider than serviceCities on purpose and is not a public
 *  claim about where we work. */
export const serviceAreas: Record<string, string[]> = {
  "Bay Area": ["Los Altos", "Los Altos Hills", "Palo Alto", "Saratoga", "Los Gatos", "Monte Sereno", "Cupertino", "Mountain View", "Sunnyvale", "San Jose", "Santa Clara", "Menlo Park", "Atherton", "San Carlos", "San Mateo"],
  "Home base": ["Fremont"],
};

export const contactServiceOptions = [
  "Complete Backyard Redesign",
  "Hardscaping / Pavers",
  "Artificial Turf",
  "Pergola / Shade Structures",
  "Outdoor Kitchen",
  "Fencing & Gates",
  "Outdoor Lighting",
  "Irrigation / Drainage",
  "Landscape Design Only",
  "Not sure yet",
] as const;

export const contactSourceOptions = [
  "Google Maps",
  "Google Search",
  "Houzz",
  "Yelp",
  "Nextdoor",
  "ChatGPT or other AI",
  "Referral",
  "Techo-Bloc",
  "Other",
] as const;

export const contactBudgetOptions = [
  "Under $30,000",
  "$30,000–$60,000",
  "$60,000–$100,000",
  "$100,000+",
  "Not sure yet",
] as const;
