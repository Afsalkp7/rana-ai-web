/** Facts from ranaai.in/pricing, /ai-calling-trial and /legal/terms. */
export const planIncludes = [
  "Answers calls and calls your leads",
  "English and 10 Indian languages",
  "Recording and transcript of every call",
  "Hot, warm or cold lead scores",
  "Alerts on WhatsApp, Slack or email",
  "Do-not-call list and calling hours",
  "Dashboard and report exports",
  "Setup help from our team",
];

/** Illustrative call: each call is rounded up to the next 30 seconds. */
export const billingExample = {
  callSeconds: 70,
  billedSeconds: 90,
  scaleSeconds: 120,
  pulseSeconds: 30,
  call: "1 min 10 sec call",
  billed: "counts as 1 min 30 sec",
};

export const trialContents = [
  "One AI employee, built by our team on your script",
  "Real calls: answering, calling leads, or both",
  "Your customers’ language",
  "Recording, summary and lead score for every call",
  "Script changes as the first calls come in",
];

export const comparison = [
  {
    label: "Cost",
    telecaller: "₹15,000–25,000 a month + incentives",
    rana: "From ₹3 per connected minute",
  },
  { label: "Hours", telecaller: "About 8 hours, 6 days a week", rana: "24×7" },
  { label: "Calls at once", telecaller: "1", rana: "Several" },
  { label: "Languages", telecaller: "1–2", rana: "English and 10 Indian languages" },
];
