export const categoryIds = [
  "dining",
  "nightlife",
  "shopping",
  "beauty",
  "services",
  "wellness",
  "entertainment",
] as const;

export type CategoryId = (typeof categoryIds)[number];

export const categories: { id: CategoryId; name: string; detail: string }[] = [
  { id: "dining", name: "Dining", detail: "Kitchens, counters, and the table you actually go back to." },
  { id: "nightlife", name: "Nightlife", detail: "Rooms that start after dinner." },
  { id: "shopping", name: "Shopping", detail: "Stalls, shops, and the errand that turns into a walk." },
  { id: "beauty", name: "Beauty", detail: "Chairs, color, and the appointment that holds a Saturday." },
  { id: "services", name: "Services", detail: "The neighborhood desks people call by name." },
  { id: "wellness", name: "Wellness", detail: "Studios and recovery that are not only the beach." },
  { id: "entertainment", name: "Entertainment", detail: "Walks, shows, and the block that is the plan." },
];

export type PromotionStatus = "approved" | "pending" | "rejected";

export type Promotion = {
  id: string;
  title: string;
  detail: string;
  expiresOn: string;
  status: PromotionStatus;
};

export type Place = {
  slug: string;
  name: string;
  neighborhood: string;
  county: "Miami-Dade" | "Broward";
  category: CategoryId;
  interests: CategoryId[];
  lat: number;
  lng: number;
  summary: string;
  story: string;
  isNewOpening: boolean;
  claimed: boolean;
  paidPlacement: boolean;
  promotions: Promotion[];
  videoSrc?: string;
};

export const places: Place[] = [
  {
    slug: "calle-ocho-window",
    name: "Calle Ocho Window",
    neighborhood: "Little Havana",
    county: "Miami-Dade",
    category: "dining",
    interests: ["dining"],
    lat: 25.7654,
    lng: -80.2196,
    summary: "A preview counter on Calle Ocho for cafecito and a short standing order.",
    story: "The window opens to the sidewalk. The story is the line, the cup, and the block around it.",
    isNewOpening: false,
    claimed: false,
    paidPlacement: false,
    promotions: [
      {
        id: "ocho-expired",
        title: "Morning cortadito add-on",
        detail: "This preview offer is past its date, so it stays off the current deals shelf.",
        expiresOn: "2026-11-01",
        status: "approved",
      },
    ],
  },
  {
    slug: "wynwood-mural-walk",
    name: "Wynwood Mural Walk",
    neighborhood: "Wynwood",
    county: "Miami-Dade",
    category: "entertainment",
    interests: ["entertainment", "shopping"],
    lat: 25.801,
    lng: -80.1994,
    summary: "A preview walking route between murals, with a stop for a cold drink.",
    story: "Start at the wall, turn at the second alley, and let the color decide the next block.",
    isNewOpening: false,
    claimed: false,
    paidPlacement: false,
    promotions: [],
  },
  {
    slug: "las-olas-river-counter",
    name: "Las Olas River Counter",
    neighborhood: "Las Olas",
    county: "Broward",
    category: "dining",
    interests: ["dining", "nightlife"],
    lat: 26.119,
    lng: -80.137,
    summary: "A preview riverfront counter for an early table that can turn into a later drink.",
    story: "The counter faces the river. Daylight is for lunch. The same seats stay for the first set.",
    isNewOpening: false,
    claimed: false,
    paidPlacement: true,
    promotions: [
      {
        id: "olas-tasting",
        title: "Weekday tasting",
        detail: "A preview promotion. It is not redeemable and it leaves the shelf on the expiration date.",
        expiresOn: "2026-12-31",
        status: "approved",
      },
    ],
  },
  {
    slug: "broadwalk-stretch-studio",
    name: "Broadwalk Stretch Studio",
    neighborhood: "Hollywood Beach",
    county: "Broward",
    category: "wellness",
    interests: ["wellness"],
    lat: 26.0112,
    lng: -80.1168,
    summary: "A preview studio a short walk from the Broadwalk.",
    story: "Class ends and the ocean is still the cooldown. The listing is a preview, not a booked schedule.",
    isNewOpening: true,
    claimed: true,
    paidPlacement: false,
    promotions: [],
  },
  {
    slug: "grove-shade-stall",
    name: "Grove Shade Stall",
    neighborhood: "Coconut Grove",
    county: "Miami-Dade",
    category: "shopping",
    interests: ["shopping"],
    lat: 25.727,
    lng: -80.242,
    summary: "A preview market stall under the Grove trees.",
    story: "Shade first, then the table of things you did not plan to carry home.",
    isNewOpening: false,
    claimed: false,
    paidPlacement: false,
    promotions: [
      {
        id: "grove-pending",
        title: "Saturday bundle",
        detail: "Submitted and still awaiting moderation, so it is not a current deal.",
        expiresOn: "2026-12-20",
        status: "pending",
      },
    ],
  },
  {
    slug: "dania-shore-desk",
    name: "Dania Shore Desk",
    neighborhood: "Dania Beach",
    county: "Broward",
    category: "services",
    interests: ["services"],
    lat: 26.0523,
    lng: -80.1439,
    summary: "A preview service desk for the errands between the airport and the sand.",
    story: "The useful stop: keys, a question, and a person who knows the next street.",
    isNewOpening: true,
    claimed: false,
    paidPlacement: false,
    promotions: [],
  },
  {
    slug: "south-beach-late-room",
    name: "South Beach Late Room",
    neighborhood: "South Beach",
    county: "Miami-Dade",
    category: "nightlife",
    interests: ["nightlife", "entertainment"],
    lat: 25.7826,
    lng: -80.134,
    summary: "A preview room for the part of the night that starts after dinner.",
    story: "The door is on a side street. The preview stops at the sidewalk, not a guest list.",
    isNewOpening: false,
    claimed: false,
    paidPlacement: false,
    promotions: [],
  },
  {
    slug: "las-olas-color-chair",
    name: "Las Olas Color Chair",
    neighborhood: "Las Olas",
    county: "Broward",
    category: "beauty",
    interests: ["beauty"],
    lat: 26.1196,
    lng: -80.1415,
    summary: "A preview beauty chair that just opened on the river walk.",
    story: "A new chair, a new sign, and a Saturday that has to be booked before it exists for real.",
    isNewOpening: true,
    claimed: false,
    paidPlacement: false,
    promotions: [
      {
        id: "chair-opening",
        title: "Grand opening week",
        detail: "An approved preview campaign with an expiration date. Nothing can be booked from this page.",
        expiresOn: "2026-12-18",
        status: "approved",
      },
    ],
  },
];

export function categoryName(id: CategoryId) {
  return categories.find((category) => category.id === id)?.name ?? id;
}

export function getPlace(slug: string) {
  return places.find((place) => place.slug === slug);
}

export function isLivePromotion(promotion: Promotion, today = new Date()) {
  if (promotion.status !== "approved") return false;
  const end = new Date(`${promotion.expiresOn}T23:59:59`);
  return end.getTime() >= today.getTime();
}

export function livePromotions(place: Place, today: Date) {
  return place.promotions.filter((promotion) => isLivePromotion(promotion, today));
}

export function recommendationsFor(interestIds: CategoryId[]) {
  if (interestIds.length === 0) return [];
  return places.filter((place) => place.interests.some((interest) => interestIds.includes(interest)));
}

export function directionsUrl(place: Place) {
  return `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
}

export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
