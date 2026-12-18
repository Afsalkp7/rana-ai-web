const LIVE_SITE = "https://ranaai.in";

/** Destinations outside this prototype, on the live RANA AI site. */
export const externalLinks = {
  signIn: `${LIVE_SITE}/login`,
  bookDemo: `${LIVE_SITE}/book-demo`,
  startTrial: `${LIVE_SITE}/ai-calling-trial`,
  pricing: `${LIVE_SITE}/pricing`,
  faq: `${LIVE_SITE}/#faq`,
  anFarms: `${LIVE_SITE}/case-studies/an-farms`,
  industry: (slug: string) => `${LIVE_SITE}/for/${slug}`,
};

export const primaryNav = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Industries", href: "/for" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

/** As published on the live contact page. */
export const contact = {
  phone: { label: "+91 78997 93001", href: "tel:+917899793001" },
  whatsapp: { label: "Chat with our team", href: "https://wa.me/917899793001" },
  email: { label: "hello@ranaai.in", href: "mailto:hello@ranaai.in" },
  hours: "Mon–Sat · 10 am – 7 pm IST",
};

export const footerGroups = [
  { title: "Product", links: primaryNav },
  {
    title: "Company",
    links: [
      { label: "Contact", href: `${LIVE_SITE}/contact` },
      { label: "Careers", href: `${LIVE_SITE}/careers` },
      { label: "Blog", href: `${LIVE_SITE}/blog` },
      { label: "Sign in", href: externalLinks.signIn },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: `${LIVE_SITE}/legal/terms` },
      { label: "Privacy", href: `${LIVE_SITE}/legal/privacy` },
      { label: "Refunds & cancellation", href: `${LIVE_SITE}/legal/refunds` },
      { label: "Shipping & delivery", href: `${LIVE_SITE}/legal/delivery` },
    ],
  },
  {
    title: "Follow",
    links: [
      {
        label: "YouTube",
        href: "https://www.youtube.com/channel/UCgrbxNCSEA3f0A1Tt8VZt2w",
      },
      { label: "Instagram", href: "https://www.instagram.com/ranaai.in/" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/145231982/",
      },
      { label: "Facebook", href: "https://www.facebook.com/1404023779460084" },
    ],
  },
];
