import type { HandoffRow, Speaker } from "./types";

/**
 * Example calls and their outcomes, as published on the live site.
 * The `translation` lines are ours and are labelled as examples on the page.
 */
type CallLanguage = "hi-Latn" | "te-Latn" | "ta-Latn" | "en";

export type IndustryCall = {
  id: string;
  tab: string;
  tag: string;
  lang: CallLanguage;
  turns: {
    speaker: Speaker["role"];
    text: string;
    translation?: string;
  }[];
  /** How the non-RANA speaker is labelled. */
  callerLabel: "Caller" | "Customer";
  outcome: string;
  summary: HandoffRow[];
};

const summary = (
  direction: "Inbound" | "Outbound",
  language: string,
  sentTo: string,
): HandoffRow[] => [
  { label: "Direction", value: direction },
  { label: "Language", value: language },
  { label: "Sent to", value: sentTo, isNextStep: true },
];

export const industryCalls: IndustryCall[] = [
  {
    id: "call-clinic",
    tab: "Clinic",
    tag: "Inbound · Clinic · Hindi",
    lang: "hi-Latn",
    callerLabel: "Caller",
    turns: [
      {
        speaker: "caller",
        text: "Hello, kal Dr. Sharma available hain? Skin ke liye dikhana hai.",
        translation:
          "Hello, is Dr. Sharma available tomorrow? It’s about my skin.",
      },
      {
        speaker: "rana",
        text: "Namaste! Kal Dr. Sharma 10 se 2 baje tak hain. 11:30 ka slot khaali hai — aapka naam bataiye?",
        translation:
          "Hello! Dr. Sharma is in from 10 to 2 tomorrow. The 11:30 slot is free — may I have your name?",
      },
      {
        speaker: "caller",
        text: "Ritu Verma. 11:30 theek hai.",
        translation: "Ritu Verma. 11:30 is fine.",
      },
      {
        speaker: "rana",
        text: "Ho gaya Ritu ji — kal 11:30, Dr. Sharma. Front desk aapko confirm kar dega.",
        translation:
          "Done, Ritu — tomorrow at 11:30, Dr. Sharma. The front desk will confirm with you.",
      },
    ],
    outcome: "Appointment request",
    summary: summary("Inbound", "Hindi", "Front desk"),
  },
  {
    id: "call-real-estate",
    tab: "Real estate",
    tag: "Outbound · Real estate · Telugu",
    lang: "te-Latn",
    callerLabel: "Customer",
    turns: [
      {
        speaker: "rana",
        text: "Namaskaram Kiran garu, meeru Kokapet 3BHK project gurinchi enquiry chesaru. Rendu nimishalu matladocha?",
        translation:
          "Hello Kiran, you enquired about the Kokapet 3BHK project. Can we talk for two minutes?",
      },
      {
        speaker: "caller",
        text: "Haa cheppandi. Price range enti? Loan facility unda?",
        translation:
          "Yes, go ahead. What’s the price range? Is there a loan facility?",
      },
      {
        speaker: "rana",
        text: "₹1.2 crore nundi start avtundi, bank loan kuda dorukutundi. Ee Sunday site visit ki vastara?",
        translation:
          "It starts from ₹1.2 crore, and a bank loan is available too. Will you come for a site visit this Sunday?",
      },
      {
        speaker: "caller",
        text: "Sunday 4 PM ki vastanu.",
        translation: "I’ll come on Sunday at 4 PM.",
      },
    ],
    outcome: "Hot lead · site visit Sunday 4 PM",
    summary: summary("Outbound", "Telugu", "Sales"),
  },
  {
    id: "call-ecommerce",
    tab: "E-commerce",
    tag: "Outbound · E-commerce · Tamil",
    lang: "ta-Latn",
    callerLabel: "Customer",
    turns: [
      {
        speaker: "rana",
        text: "Vanakkam! Neenga order panna ₹2,499 shoes — cash on delivery confirm pannalama?",
        translation:
          "Hello! The ₹2,499 shoes you ordered — shall we confirm cash on delivery?",
      },
      {
        speaker: "caller",
        text: "Aamaa, aana address maathanum. Anna Nagar.",
        translation: "Yes, but I need to change the address. Anna Nagar.",
      },
      {
        speaker: "rana",
        text: "Sari, Anna Nagar-nu note pannitten. Delivery team ungalai call pannuvaanga.",
        translation:
          "Okay, I’ve noted it as Anna Nagar. The delivery team will call you.",
      },
      { speaker: "caller", text: "Okay, thanks." },
    ],
    outcome: "Order confirmed · address change",
    summary: summary("Outbound", "Tamil", "Ops"),
  },
  {
    id: "call-education",
    tab: "Education",
    tag: "Inbound · Education · Telugu",
    lang: "te-Latn",
    callerLabel: "Caller",
    turns: [
      {
        speaker: "caller",
        text: "Hello, long-term batch fees enti? Weekend classes unnaya?",
        translation:
          "Hello, what are the fees for the long-term batch? Are there weekend classes?",
      },
      {
        speaker: "rana",
        text: "Namaskaram! Undi — weekend batch Saturday, Sunday. Fees EMI lo kuda kattochu. Mee peru cheppandi?",
        translation:
          "Hello! Yes — the weekend batch is Saturday and Sunday. You can also pay the fees in EMIs. May I have your name?",
      },
      {
        speaker: "caller",
        text: "Sneha. Naku repu demo class kavali.",
        translation: "Sneha. I’d like a demo class tomorrow.",
      },
      {
        speaker: "rana",
        text: "Done Sneha garu — repu 11 AM demo class ki mee peru rasanu.",
        translation:
          "Done, Sneha — I’ve put your name down for tomorrow’s 11 AM demo class.",
      },
    ],
    outcome: "Hot lead · demo class",
    summary: summary("Inbound", "Telugu", "Counsellor"),
  },
  {
    id: "call-insurance",
    tab: "Insurance",
    tag: "Outbound · Insurance · Hinglish",
    lang: "hi-Latn",
    callerLabel: "Customer",
    turns: [
      {
        speaker: "rana",
        text: "Hi Mr. Mehta, aapki car insurance 5 din mein expire ho rahi hai. Renewal mein help karun?",
        translation:
          "Hi Mr. Mehta, your car insurance expires in 5 days. Shall I help with the renewal?",
      },
      {
        speaker: "caller",
        text: "Haan, but premium kitna hoga? Last year se kam ho sakta hai?",
        translation:
          "Yes, but how much will the premium be? Can it be lower than last year?",
      },
      {
        speaker: "rana",
        text: "No-claim bonus ke saath premium kam hoga. Hamare advisor aaj hi exact quote ke saath call karenge — 6 baje theek hai?",
        translation:
          "With the no-claim bonus, the premium will be lower. Our advisor will call today with an exact quote — is 6 o’clock okay?",
      },
      {
        speaker: "caller",
        text: "Haan, 6 baje call karo.",
        translation: "Yes, call at 6.",
      },
    ],
    outcome: "Renewal lead · callback 6 PM",
    summary: summary("Outbound", "Hinglish", "Advisor"),
  },
  {
    id: "call-home-services",
    tab: "Home services",
    tag: "Inbound · Home services · English",
    lang: "en",
    callerLabel: "Caller",
    turns: [
      {
        speaker: "caller",
        text: "Hi, my AC stopped cooling since morning. Can someone come today?",
      },
      {
        speaker: "rana",
        text: "Sorry about that! Which area are you in, and is it a split or window AC?",
      },
      { speaker: "caller", text: "Split AC, Madhapur." },
      {
        speaker: "rana",
        text: "Got it — I’ve raised a service request for Madhapur. A technician will call you within the hour.",
      },
    ],
    outcome: "Service request",
    summary: summary("Inbound", "English", "Dispatch"),
  },
];

/** The 11 live languages, in their own scripts. */
export const languages = [
  { lang: "en", name: "English" },
  { lang: "te", name: "తెలుగు" },
  { lang: "hi", name: "हिन्दी" },
  { lang: "ta", name: "தமிழ்" },
  { lang: "kn", name: "ಕನ್ನಡ" },
  { lang: "ml", name: "മലയാളം" },
  { lang: "mr", name: "मराठी" },
  { lang: "bn", name: "বাংলা" },
  { lang: "gu", name: "ગુજરાતી" },
  { lang: "pa", name: "ਪੰਜਾਬੀ" },
  { lang: "or", name: "ଓଡ଼ିଆ" },
];
