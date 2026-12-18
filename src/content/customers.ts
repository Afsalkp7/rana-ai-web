export const customers: { name: string; industry: string; logo?: string }[] = [
  {
    name: "SVR Travels",
    industry: "Travel",
    logo: "/clients/svr-tours-and-travels.webp",
  },
  {
    name: "The Fashion House",
    industry: "Retail",
    logo: "/clients/fashion-house-premium.webp",
  },
  {
    name: "AN Farms",
    industry: "Poultry & hatcheries",
    logo: "/clients/an-farms-and-hatcheries.webp",
  },
];

/** Figures and their wording come from the AN Farms case study. */
export const anFarmsResult = {
  days: 45,
  calls: { value: "4,509", label: "calls answered" },
  orders: [
    { value: "420", label: "orders booked" },
    { value: "102", label: "later cancelled" },
  ],
};
