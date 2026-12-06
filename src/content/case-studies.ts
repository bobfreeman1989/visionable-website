export type CaseStudyPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export interface CaseStudy {
  slug: string;
  updatedAt: string;
  title: string;
  shortTitle: string;
  category: "Outdoor Living" | "Hardscaping" | "Landscaping";
  location: string;
  citySlug?: string;
  summary: string;
  challenge: string;
  solution: string;
  craftDetails: string[];
  scopeTags: string[];
  heroImage: {
    src: string;
    alt: string;
  };
  gallery: CaseStudyPhoto[];
  serviceSlugs: string[];
  defaultContactService: string;
  relatedBlogSlug: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "motorized-pergola-modern-backyard",
    updatedAt: "2026-12-06",
    title: "Modern Backyard with Motorized Louvered Pergola, Decking & Pavers",
    shortTitle: "Motorized Pergola & Paver Backyard",
    category: "Outdoor Living",
    location: "Bay Area",
    summary:
      "A calm, minimalist outdoor room built around a remote-controlled opening pergola, motorized privacy screens, clean-edged composite decking, precision-aligned pavers, integrated lighting, and concealed drainage.",
    challenge:
      "A minimalist yard leaves nowhere to hide sloppy cuts or shifting joints. The homeowners wanted an uncluttered outdoor living room with adjustable shade and weather protection, clean transitions between decking and pavers, and reliable drainage beneath the surface—all coordinated from design through construction by one team.",
    solution:
      "We handled design and build under one roof so every joint line, deck edge, wiring run, and drainage slope lined up on site. Large-format pavers meet clean-edged composite decking beneath a motorized louvered pergola with remote-controlled opening roof blades and drop-down screens. Low-voltage lighting was routed early alongside the sub-base preparation and drainage grading.",
    craftDetails: [
      "Motorized louvered pergola with remote-controlled roof and integrated screens",
      "Precision paver joint alignment paired with clean-edged composite decking",
      "Integrated low-voltage outdoor lighting wired before final surfaces",
      "Engineered sub-base compaction and drainage grading concealed below grade",
      "Curated planting and flagstone side-yard path through river rock",
    ],
    scopeTags: [
      "Complete Backyard Remodel",
      "Motorized Pergola",
      "Paver Patio",
      "Composite Decking",
      "Outdoor Lighting",
      "Drainage & Sub-Base",
    ],
    heroImage: {
      src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/hero.webp",
      alt: "Modern minimalist Bay Area backyard with motorized louvered pergola, composite deck, pavers, and seat wall",
    },
    gallery: [
      {
        src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/gallery-01.webp",
        alt: "Main backyard view showing the louvered pergola, composite deck, and paver patio",
        caption: "Full outdoor living view connecting the lounge deck, pavers, and shade structure",
      },
      {
        src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/gallery-02.webp",
        alt: "Close-up of clean paver joint alignment and edge finishing",
        caption: "Aligned paver joints and crisp perimeter transitions",
      },
      {
        src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/gallery-03.webp",
        alt: "Composite decking meeting surrounding hardscape with clean edge trim",
        caption: "Clean deck edge detailing meeting the hardscape plane",
      },
      {
        src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/gallery-04.webp",
        alt: "Large-format paver patio with a built-in block seat wall",
        caption: "Large-format paver terrace framed by a block seat wall",
      },
      {
        src: "/photos/blog/modern-minimalist-backyard-design-pavers-deck-pergola/gallery-05.webp",
        alt: "Flagstone stepping path through river-rock planting along the side of the house",
        caption: "Flagstone side-yard path set through river rock and planting",
      },
    ],
    serviceSlugs: [
      "complete-backyard-remodel",
      "pergola-installation",
      "paver-installation",
      "outdoor-lighting",
    ],
    defaultContactService: "Complete Backyard Redesign",
    relatedBlogSlug: "modern-minimalist-backyard-design-pavers-deck-pergola",
    featured: true,
  },
  {
    slug: "family-outdoor-kitchen-pergola-play-yard",
    updatedAt: "2026-12-06",
    title: "Family Backyard with Pour-in-Place Outdoor Kitchen, Pergola & Play Yard",
    shortTitle: "Outdoor Kitchen, Pergola & Play Yard",
    category: "Outdoor Living",
    location: "Bay Area",
    summary:
      "A multi-zone family yard combining a pour-in-place concrete outdoor kitchen and bar, Techo-Bloc herringbone pavers, a spacious pergola, artificial turf play zone, and a lit black-stepper side yard.",
    challenge:
      "Families often struggle to fit kids' play space, weekend entertaining, and clean circulation into one cohesive yard without the play equipment feeling like an afterthought. The homeowners wanted distinct zones for cooking, shaded lounging, and active play—all built with durable, low-maintenance materials.",
    solution:
      "We organized the yard into three dedicated zones tied together by Techo-Bloc pavers laid in a classic herringbone pattern. A custom pour-in-place concrete outdoor kitchen anchors the dining and BBQ bar under a spacious pergola, while artificial turf creates a mud-free ground plane for a treehouse-style play structure and climbing wall. Even the side yard was finished with black concrete stepping pads, LED lighting, and polished pebbles.",
    craftDetails: [
      "Pour-in-place concrete outdoor kitchen and bar counter built on site",
      "Techo-Bloc pavers installed in a herringbone pattern",
      "Custom pergola providing filtered shade over the dining and lounge zone",
      "Artificial turf play area surrounding a custom play and climbing structure",
      "Side yard finished with black stepping concrete, LED lighting, and polished pebbles",
    ],
    scopeTags: [
      "Outdoor Kitchen",
      "Techo-Bloc Pavers",
      "Pergola",
      "Artificial Turf",
      "Play Area",
      "Side-Yard Lighting",
    ],
    heroImage: {
      src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/hero.webp",
      alt: "Family backyard with herringbone Techo-Bloc pavers, outdoor kitchen, pergola, and artificial turf play zone",
    },
    gallery: [
      {
        src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/gallery-01.webp",
        alt: "Overview of the family backyard linking patio, turf, play area, and shade structure",
        caption: "Connected family layout with distinct cooking, play, and lounge zones",
      },
      {
        src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/gallery-02.webp",
        alt: "Artificial turf ground surface beneath a children's treehouse play structure",
        caption: "Low-maintenance artificial turf beneath the children's play area",
      },
      {
        src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/gallery-03.webp",
        alt: "Pour-in-place concrete outdoor kitchen bar and BBQ island",
        caption: "Custom pour-in-place concrete outdoor kitchen and bar",
      },
      {
        src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/gallery-04.webp",
        alt: "Black concrete stepping pads with polished pebbles and integrated LED lighting along the side yard",
        caption: "Side-yard circulation with black stepping pads, pebbles, and LED lights",
      },
      {
        src: "/photos/blog/backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola/gallery-05.webp",
        alt: "Spacious custom pergola framing the shaded outdoor lounge",
        caption: "Custom pergola defining the shaded gathering area",
      },
    ],
    serviceSlugs: [
      "outdoor-kitchens",
      "complete-backyard-remodel",
      "paver-installation",
      "artificial-turf",
      "pergola-installation",
    ],
    defaultContactService: "Outdoor Kitchen",
    relatedBlogSlug: "backyard-landscaping-ideas-play-area-outdoor-kitchen-pergola",
    featured: true,
  },
  {
    slug: "backyard-basketball-court-san-jose",
    updatedAt: "2026-12-06",
    title: "San Jose Backyard Basketball Court, Retaining Wall & Garden Zones",
    shortTitle: "San Jose Basketball Court & Turf Yard",
    category: "Outdoor Living",
    location: "San Jose",
    citySlug: "san-jose",
    summary:
      "A custom backyard sport court in San Jose featuring Warriors-inspired modular anti-slip flooring, safety netting, a structural retaining wall, light gray pavers, artificial turf, and raised garden beds.",
    challenge:
      "Fitting a real basketball court onto a residential lot requires level grading, containment so balls stay inside the property, and clean transitions so the yard still functions for gardening and family lounging when no one is playing.",
    solution:
      "We built a level compacted base and structural retaining wall to support modular anti-slip sport flooring in a Warriors-inspired palette, enclosed with perimeter safety netting. Alongside the court, light gray pavers, artificial turf, pebble border lines, and custom raised planting beds turn the rest of the yard into a calm garden and hangout space.",
    craftDetails: [
      "Level base preparation and modular anti-slip sport court flooring",
      "Perimeter safety netting sized for compact residential lots",
      "Structural retaining wall handling grade transitions along the court",
      "Light gray paver circulation paths with pebble border accents",
      "Adjacent artificial turf and raised beds for gardening and rest",
    ],
    scopeTags: [
      "Sport Court",
      "Retaining Wall",
      "Paver Patio",
      "Artificial Turf",
      "Raised Beds",
    ],
    heroImage: {
      src: "/photos/blog/backyard-basketball-court-design-bay-area-families/hero.webp",
      alt: "San Jose backyard basketball court with blue and yellow modular sport flooring, hoop, netting, and pavers",
    },
    gallery: [
      {
        src: "/photos/blog/backyard-basketball-court-design-bay-area-families/gallery-01.webp",
        alt: "Main view of the backyard basketball court and surrounding landscape zones",
        caption: "Main court view framed by safety netting and clean paver walkways",
      },
      {
        src: "/photos/blog/backyard-basketball-court-design-bay-area-families/gallery-02.webp",
        alt: "Custom raised planting beds beside the court zone",
        caption: "Raised planting beds balancing the active court with greenery",
      },
      {
        src: "/photos/blog/backyard-basketball-court-design-bay-area-families/gallery-03.webp",
        alt: "Close-up of Warriors-inspired modular anti-slip sport flooring",
        caption: "Modular anti-slip sport flooring surface and crisp court lines",
      },
      {
        src: "/photos/blog/backyard-basketball-court-design-bay-area-families/gallery-04.webp",
        alt: "Retaining wall and pebble edge transition next to the court",
        caption: "Retaining wall structure and clean pebble edge transition",
      },
      {
        src: "/photos/blog/backyard-basketball-court-design-bay-area-families/gallery-05.webp",
        alt: "Adjacent garden and rest area with pavers and artificial turf",
        caption: "Garden and lounge zone beside the sport court",
      },
    ],
    serviceSlugs: [
      "complete-backyard-remodel",
      "artificial-turf",
      "retaining-walls",
      "paver-installation",
    ],
    defaultContactService: "Complete Backyard Redesign",
    relatedBlogSlug: "backyard-basketball-court-design-bay-area-families",
    featured: true,
  },
  {
    slug: "front-and-backyard-paver-lighting-remodel",
    updatedAt: "2026-12-06",
    title: "Unified Front & Backyard Paver Remodel with Concealed Lighting",
    shortTitle: "Front & Backyard Paver Remodel",
    category: "Hardscaping",
    location: "Bay Area",
    summary:
      "A cohesive front-to-back hardscape renovation built around crisp paver joint alignment, concealed low-voltage lighting, mahogany wood accents, and calm open corners.",
    challenge:
      "Simple, restrained landscapes are unforgiving: with fewer decorative elements competing for attention, every paver joint, border cut, and light fixture placement stands out. The homeowners wanted both the front approach and backyard upgraded together as one unified system.",
    solution:
      "We coordinated materials, sightlines, and lighting warmth from the street to the backyard. Careful layout kept paver joints aligned across patios and walkways, paired with warm mahogany wood details, restrained concealed lighting along paths and corners, and open space that lets the architecture breathe.",
    craftDetails: [
      "Front and backyard hardscape planned as one cohesive property system",
      "Precision paver joint alignment, edge cuts, and border transitions",
      "Warm mahogany wood architectural detail paired with stone surfaces",
      "Integrated outdoor lighting positioned for subtle evening circulation",
      "Finished side-yard walkways linking front curb appeal to the backyard",
    ],
    scopeTags: [
      "Front & Backyard",
      "Paver Installation",
      "Outdoor Lighting",
      "Hardscaping",
    ],
    heroImage: {
      src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/hero.webp",
      alt: "Clean front and backyard paver installation with refined joint lines and subtle outdoor lighting",
    },
    gallery: [
      {
        src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/gallery-01.webp",
        alt: "Upgraded front yard paver walkway and entry approach",
        caption: "Clean front yard paver approach designed for everyday arrival",
      },
      {
        src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/gallery-02.webp",
        alt: "Fence and warm wood detail framing the outdoor perimeter",
        caption: "Warm wood and fence detailing tied into the paver palette",
      },
      {
        src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/gallery-03.webp",
        alt: "Close-up of straight paver joint alignment and edge finishes",
        caption: "Careful joint alignment and edge finishing across the patio",
      },
      {
        src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/gallery-04.webp",
        alt: "Backyard paver terrace with open quiet corners",
        caption: "Backyard paver terrace leaving calm open space around corners",
      },
      {
        src: "/photos/blog/front-and-back-yard-paver-landscape-design-bay-area/gallery-05.webp",
        alt: "Clean paved side yard connecting front and back yards",
        caption: "Finished side-yard route connecting front and back spaces",
      },
    ],
    serviceSlugs: [
      "paver-installation",
      "hardscaping",
      "outdoor-lighting",
      "complete-backyard-remodel",
    ],
    defaultContactService: "Hardscaping / Pavers",
    relatedBlogSlug: "front-and-back-yard-paver-landscape-design-bay-area",
  },
  {
    slug: "modern-stepping-pads-dg-redwood-screen",
    updatedAt: "2026-12-06",
    title: "Modern Backyard with Concrete Stepping Pads, DG Joints & Redwood Screen",
    shortTitle: "Concrete Stepping Pads & Redwood Screen",
    category: "Landscaping",
    location: "Bay Area",
    summary:
      "Transforming a bare yard into an airy California retreat using oversized cool-gray concrete stepping pads, warm decomposed granite joints, a horizontal redwood equipment screen, olive trees, and bird of paradise.",
    challenge:
      "The property started as bare, undeveloped ground with exposed AC equipment and narrow side zones. The homeowners wanted a modern, open look that stayed warm and low-maintenance rather than feeling like a cold slab of concrete.",
    solution:
      "We paired oversized cool-gray concrete stepping pads with warm-toned decomposed granite (DG) joints for permeability and visual warmth. A custom horizontal redwood fence screens the AC equipment while preserving airflow and access, and sculptural plantings—olive trees and bird of paradise—complete the relaxed California mood.",
    craftDetails: [
      "Oversized cool-gray concrete stepping pads creating calm sightlines",
      "Warm decomposed granite (DG) joints balancing concrete structure",
      "Custom horizontal redwood privacy screen concealing AC equipment",
      "Grading and permeable joint transitions planned for winter drainage",
      "Sculptural, low-water California planting with olive trees and bird of paradise",
    ],
    scopeTags: [
      "Concrete Stepping Pads",
      "Decomposed Granite",
      "Redwood Fence Screen",
      "California Planting",
      "Drainage Grading",
    ],
    heroImage: {
      src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/hero.webp",
      alt: "Modern backyard renovation with large concrete stepping pads, decomposed granite joints, and redwood fencing",
    },
    gallery: [
      {
        src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/gallery-01.webp",
        alt: "Overview of the modern backyard with concrete pads, DG infill, and planting",
        caption: "Open layout pairing cool concrete geometry with warm California tones",
      },
      {
        src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/gallery-02.webp",
        alt: "Large-format concrete stepping pads extending along the yard",
        caption: "Large-format concrete stepping pads sized to widen the sightline",
      },
      {
        src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/gallery-03.webp",
        alt: "Decomposed granite joints set cleanly between concrete pads",
        caption: "Decomposed granite joints adding warmth and permeability",
      },
      {
        src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/gallery-04.webp",
        alt: "Horizontal redwood fence screening utility and AC equipment",
        caption: "Custom horizontal redwood fence screening utility equipment",
      },
      {
        src: "/photos/blog/modern-backyard-renovation-concrete-stepping-dg-redwood-fence/gallery-05.webp",
        alt: "Sculptural olive tree and bird of paradise planting detail",
        caption: "Sculptural California planting palette built for low upkeep",
      },
    ],
    serviceSlugs: [
      "landscape-design",
      "fence-and-gate",
      "hardscaping",
      "irrigation-drainage",
    ],
    defaultContactService: "Complete Backyard Redesign",
    relatedBlogSlug: "modern-backyard-renovation-concrete-stepping-dg-redwood-fence",
  },
  {
    slug: "curved-concrete-walkway-raised-garden",
    updatedAt: "2026-12-06",
    title: "Curved Concrete Walkway & Custom Raised Vegetable Garden",
    shortTitle: "Curved Walkway & Raised Garden",
    category: "Landscaping",
    location: "Bay Area",
    summary:
      "A layered backyard garden organized around a generous-radius curved concrete walkway, custom raised vegetable beds, and a calm grey, charcoal, and tan material palette.",
    challenge:
      "Vegetable gardens and flower beds easily look cluttered when paths are improvised. The homeowners wanted a yard that supported active edible gardening alongside a relaxed family retreat, with clean edges and effortless access.",
    solution:
      "We anchored the layout with a generous, confident curved concrete walkway that guides movement around a central garden zone. Custom raised beds give vegetables and herbs defined structure and comfortable reach, while pavers and a neutral grey, charcoal, and tan palette keep the garden tidy in every season.",
    craftDetails: [
      "Large-radius curved concrete walkway organizing yard circulation",
      "Custom raised vegetable and herb garden beds with clean soil separation",
      "Coordinated grey, charcoal, and tan hardscape palette",
      "Durable paver and concrete edge details keeping beds tidy year-round",
      "Accessible side-yard and garden pathways designed for daily use",
    ],
    scopeTags: [
      "Landscape Design",
      "Curved Concrete Walkway",
      "Raised Garden Beds",
      "Paver Details",
    ],
    heroImage: {
      src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/hero.webp",
      alt: "Backyard garden with curved concrete walkway and custom raised planting beds",
    },
    gallery: [
      {
        src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/gallery-01.webp",
        alt: "Main view of the central garden and custom raised beds",
        caption: "Central garden space organized with raised beds and open paths",
      },
      {
        src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/gallery-02.webp",
        alt: "Generous curved concrete walkway framing planting areas",
        caption: "Sweeping curved concrete walkway softening the backyard layout",
      },
      {
        src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/gallery-03.webp",
        alt: "Paver border and transition detail next to the garden",
        caption: "Clean paver detail framing adjacent planting zones",
      },
      {
        src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/gallery-04.webp",
        alt: "Finish detail on curved concrete formwork and joints",
        caption: "Smooth concrete curve finish and clean control joints",
      },
      {
        src: "/photos/blog/backyard-garden-curved-concrete-walkway-raised-beds-bay-area/gallery-05.webp",
        alt: "Finished side yard connecting cleanly to the garden space",
        caption: "Tidy side-yard transition tying into the main garden",
      },
    ],
    serviceSlugs: [
      "landscape-design",
      "complete-backyard-remodel",
      "paver-installation",
    ],
    defaultContactService: "Complete Backyard Redesign",
    relatedBlogSlug: "backyard-garden-curved-concrete-walkway-raised-beds-bay-area",
  },
];

export const featuredCaseStudies: CaseStudy[] = caseStudies.filter((c) => c.featured);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function caseStudiesForService(serviceSlug: string): CaseStudy[] {
  return caseStudies.filter((c) => c.serviceSlugs.includes(serviceSlug));
}

export function caseStudiesForArea(
  areaSlug: string,
  allAreaSlugs: string[],
  count = 3
): { items: CaseStudy[]; hasLocal: boolean } {
  const local = caseStudies.filter((c) => c.citySlug === areaSlug);
  const rest = caseStudies.filter((c) => c.citySlug !== areaSlug);
  const idx = Math.max(0, allAreaSlugs.indexOf(areaSlug));
  const offset = rest.length > 0 ? (idx * 2) % rest.length : 0;
  const rotated = [...rest.slice(offset), ...rest.slice(0, offset)];
  return {
    items: [...local, ...rotated].slice(0, count),
    hasLocal: local.length > 0,
  };
}
