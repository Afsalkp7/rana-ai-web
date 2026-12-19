import type { HandoffRow, Speaker } from "./types";

export const clients = [
  {
    name: "SVR Travels",
    sector: "Travel",
    logo: "/clients/svr-tours-and-travels.webp",
  },
  {
    name: "The Fashion House",
    sector: "Fashion retail",
    logo: "/clients/fashion-house-premium.webp",
  },
  {
    name: "AN Farms",
    sector: "Poultry & hatcheries",
    logo: "/clients/an-farms-and-hatcheries.webp",
  },
];

/** Where leads reach RANA from, feeding the flow in "How it works". */
export const leadChannels = [
  "Phone",
  "Ad forms",
  "WhatsApp",
  "Instagram",
  "Facebook",
];

export const steps = [
  {
    title: "Call",
    body: "RANA answers or calls your lead, in their language.",
  },
  {
    title: "Capture",
    body: "It notes who called, what they need and when to call back.",
  },
  {
    title: "Handoff",
    body: "Your team gets a short summary with the next step.",
  },
];

/** The example call in "How it works". Parts with a `note` become that captured note. */
export const storyTurns: {
  speaker: Speaker["role"];
  parts: (string | { text: string; note: number })[];
}[] = [
  {
    speaker: "caller",
    parts: [
      "Hi, this is ",
      { text: "Meera", note: 0 },
      ". I’d like to ",
      { text: "book an appointment", note: 1 },
      ".",
    ],
  },
  {
    speaker: "rana",
    parts: ["Sure, Meera. When should the clinic call you back?"],
  },
  { speaker: "caller", parts: [{ text: "After 4 PM", note: 2 }, ", please."] },
];

export const capturedNotes = [
  { label: "Who called", value: "Meera" },
  { label: "What they need", value: "Book an appointment" },
  { label: "When to call back", value: "After 4 PM" },
];

export const summaryChannels = ["WhatsApp", "Email", "Slack", "Your CRM"];

export const exampleSummary: HandoffRow[] = [
  { label: "Need", value: "Appointment enquiry" },
  { label: "Next step", value: "Call back after 4 PM", isNextStep: true },
  { label: "Owner", value: "Front desk" },
];

export const capabilities = [
  {
    title: "Answers every call, day and night",
    benefit: "no enquiry goes to voicemail",
  },
  {
    title: "Calls your lead lists",
    benefit: "follow-ups happen without your team dialling",
  },
  {
    title: "Scores leads hot, warm or cold",
    benefit: "your team calls the best ones first",
  },
  {
    title: "Choose the voice and language",
    benefit: "callers hear someone familiar",
  },
  {
    title: "You stay in control",
    benefit: "change scripts and rules yourself",
  },
  {
    title: "Business phone numbers",
    benefit: "calls come to a number you own",
  },
];

export const alertDetails: HandoffRow[] = [
  { label: "Intent", value: "Site visit this weekend" },
  { label: "Budget", value: "₹1–1.5 Cr" },
  { label: "Timeline", value: "This month" },
  { label: "Lead score", value: "Hot", isNextStep: true },
];

/** Names and grouping as listed on the live site. */
export const integrationGroups = [
  { label: "Lead alerts", names: ["WhatsApp", "Slack", "Email", "Webhook"] },
  {
    label: "Your CRM & apps",
    names: [
      "HubSpot",
      "Salesforce",
      "Zoho CRM",
      "Google Sheets",
      "Zapier",
      "Make",
    ],
  },
];

export const startSteps = [
  {
    title: "Tell it your business",
    body: "Start from an industry template, add your fees, FAQs and brochure. RANA writes the call playbook for you.",
  },
  {
    title: "Talk to it",
    body: "Test your AI employee in the browser or have it call your own phone. Tweak until it sounds right.",
  },
  {
    title: "Go live",
    body: "Point your calls at it or launch a campaign to your lead list.",
  },
  {
    title: "Watch the leads land",
    body: "Hot leads, follow-ups and every transcript on one dashboard. We review results with you and tune it.",
  },
];

export const faqs = [
  // The first three answers are the live site's own wording.
  {
    question: "Can I keep my existing number?",
    answer:
      "Yes — you can forward your existing number to RANA, or we set up a new Indian number for you. For promotional outbound lists we help you with DLT registration so you stay compliant.",
  },
  {
    question: "What happens when I book a demo?",
    answer:
      "You fill a short form and someone from our team calls you within one working day. On that 20-minute call we learn how your calls work today, then show you an AI employee answering and calling for a business like yours, in your customers’ language. No slides and no obligation.",
  },
  {
    question: "What happens when my minutes run out?",
    answer:
      "Plan minutes are used first. After that, calls continue from a prepaid balance you top up by UPI, card or netbanking — or turn on auto-recharge so campaigns never stop.",
  },
  {
    question: "Which Indian languages does RANA support?",
    answer:
      "RANA speaks English and 10 Indian languages including Malayalam, Hindi, Tamil, Telugu, Kannada, Marathi, Gujarati, Bengali, Punjabi, and Odia, handling natural code-switching mid-call.",
  },
  {
    question: "How does my team receive call summaries?",
    answer:
      "As soon as a call ends, RANA sends a structured summary with the caller’s need, next step, and owner to WhatsApp, email, Slack, or your CRM.",
  },
  {
    question: "How does the ₹2,500 one-time trial work?",
    answer:
      "You test RANA on your own real calls with no auto-renewal, so your team can verify call quality and handoffs before moving to per-minute billing.",
  },
  {
    question: "Does RANA replace our front-desk or sales team?",
    answer:
      "No. RANA answers missed calls and follows up with leads so your staff spend their time on high-priority callbacks and confirmations.",
  },
  // So are the last three.
  {
    question: "Will callers know they’re talking to an AI?",
    answer:
      "It sounds natural and follows the conversation, but we recommend it introduces itself as your assistant. Honesty keeps trust high — and callers mostly care that someone picked up instantly.",
  },
  {
    question: "Is AI calling allowed in India? What about TRAI and DND rules?",
    answer:
      "Yes, when it follows TRAI’s commercial-communication rules. RANA AI only dials inside the calling hours you set (9 AM to 9 PM, Monday to Saturday, by default), keeps a do-not-call list that grows automatically when someone asks not to be called, and stops a campaign outside those hours. For promotional lists you need DLT registration and the right number series, and you should only call people who enquired or agreed to be contacted — we help you set this up.",
  },
  {
    question: "How fast can we go live?",
    answer:
      "Book a demo and we build your first AI employee on your own script, prices and languages. Done-for-you setups with your scripts and data usually take 1–2 weeks.",
  },
];
