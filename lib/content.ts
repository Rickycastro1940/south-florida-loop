export const tagline = "Discover Local. Experience Miami. Support Broward.";

export const sections = [
  {
    href: "/",
    label: "Discover",
    kicker: "Start here",
    summary: "A first look at the loop between Miami and Broward.",
  },
  {
    href: "/explore",
    label: "Explore",
    kicker: "Neighborhoods",
    summary: "Walkable places to start, from the Grove to Hollywood Beach.",
  },
  {
    href: "/categories",
    label: "Categories",
    kicker: "What you need",
    summary: "Food, water, arts, family time, and everyday local services.",
  },
  {
    href: "/deals",
    label: "Local Deals",
    kicker: "From nearby businesses",
    summary: "The shelf where neighborhood offers will live.",
  },
  {
    href: "/business",
    label: "Business Hub",
    kicker: "For owners",
    summary: "How a Miami or Broward business joins the loop.",
  },
] as const;

export const neighborhoods = [
  {
    name: "Wynwood",
    county: "Miami-Dade",
    note: "Murals, independent kitchens, and a short walk between galleries.",
  },
  {
    name: "Little Havana",
    county: "Miami-Dade",
    note: "Calle Ocho cafecito, ventanitas, and music that spills onto the sidewalk.",
  },
  {
    name: "Coconut Grove",
    county: "Miami-Dade",
    note: "Shade, waterfront parks, and a slower dinner hour.",
  },
  {
    name: "Las Olas",
    county: "Broward",
    note: "Fort Lauderdale’s riverfront strip for a stroll, a shop, and a late table.",
  },
  {
    name: "Hollywood Beach",
    county: "Broward",
    note: "The Broadwalk: ocean on one side, local counters on the other.",
  },
  {
    name: "Dania Beach",
    county: "Broward",
    note: "A smaller shore town between the airport and the beach.",
  },
] as const;

export const categories = [
  {
    name: "Food & drink",
    detail: "Cafes, markets, family restaurants, and late kitchens.",
  },
  {
    name: "Beaches & water",
    detail: "Shore walks, marinas, and parks along the Intracoastal.",
  },
  {
    name: "Arts & culture",
    detail: "Galleries, stages, museums, and neighborhood festivals.",
  },
  {
    name: "Nightlife",
    detail: "Live rooms, lounges, and the places that stay open after dinner.",
  },
  {
    name: "Family",
    detail: "Parks, kid-friendly tables, and daytime plans that do not need a car full of gear.",
  },
  {
    name: "Wellness",
    detail: "Studios, spas, and outdoor time that is not only the beach.",
  },
  {
    name: "Shopping",
    detail: "Independent shops, markets, and the useful errand stops in between.",
  },
  {
    name: "Local services",
    detail: "The everyday businesses neighbors actually call back.",
  },
] as const;

export const sampleDeals = [
  {
    place: "Sample listing",
    offer: "Weekday lunch for two",
    area: "Las Olas, Broward",
    detail: "A placeholder for a restaurant offer. Real deals replace these when a business joins.",
  },
  {
    place: "Sample listing",
    offer: "Morning coffee and a pastry",
    area: "Little Havana, Miami-Dade",
    detail: "Shown so the deals shelf has a shape. This is not a live promotion.",
  },
  {
    place: "Sample listing",
    offer: "Sunset walk add-on",
    area: "Hollywood Beach, Broward",
    detail: "An example of a neighborhood perk. Nothing here can be redeemed yet.",
  },
] as const;

export const hubSteps = [
  {
    title: "Tell us who you are",
    detail: "Name, neighborhood, and the kind of business you run in Miami-Dade or Broward.",
  },
  {
    title: "Choose a category",
    detail: "Food, services, arts, family, or whatever neighbors should look for first.",
  },
  {
    title: "Post a deal when you are ready",
    detail: "Offers stay optional. A listing can exist before a discount does.",
  },
] as const;
