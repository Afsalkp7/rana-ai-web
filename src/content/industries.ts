import type { CallScenario, Speaker } from "./types";

const rana: Speaker = { role: "rana", label: "RANA" };

export type FeaturedIndustry = {
  id: string;
  name: string;
  shortName: string;
  outcome: string;
  scenario: string;
  /** Path segment under /for on the live site. */
  slug: string;
  linkLabel: string;
  call: CallScenario;
};

export const featuredIndustries: FeaturedIndustry[] = [
  {
    id: "education",
    name: "Education & Coaching",
    shortName: "Education",
    outcome: "Counsellor callback requested",
    scenario: "Outbound admissions follow-up",
    slug: "education",
    linkLabel: "Explore education use cases",
    call: {
      waveform: {
        label: "Waveform showing RANA outbound call followed by parent response",
        wide: {
          first: [
            12, 24, 36, 20, 32, 16, 28, 40, 24, 12, 28, 36, 20, 12, 24, 32, 16,
            28, 12, 4,
          ],
          second: [
            12, 24, 36, 20, 32, 16, 28, 40, 24, 12, 28, 20, 32, 16, 24, 12, 28,
            16, 8,
          ],
        },
        compact: {
          first: [12, 24, 32, 16, 28, 20, 12, 24, 32, 16, 8],
          second: [12, 24, 32, 20, 28, 16, 24, 12, 20, 8],
        },
      },
      turns: [
        {
          speaker: rana,
          time: "00:02",
          text: "“Hello, this is RANA following up on your entrance coaching enquiry. Is now a good time for a quick chat?”",
        },
        {
          speaker: { role: "caller", label: "Parent" },
          time: "00:08",
          text: "“Yes, we’d like to know the fee structure and weekend batch timings before deciding.”",
        },
      ],
      handoff: {
        title: "Counsellor callback requested",
        rows: [
          { label: "Enquiry", value: "Fees & weekend batch timings" },
          {
            label: "Next step",
            value: "Admissions team to call back",
            isNextStep: true,
          },
        ],
      },
    },
  },
  {
    id: "healthcare",
    name: "Clinics & Healthcare",
    shortName: "Healthcare",
    outcome: "Appointment request passed to clinic",
    scenario: "Inbound clinic enquiry",
    slug: "healthcare",
    linkLabel: "Explore healthcare use cases",
    call: {
      waveform: {
        label:
          "Waveform showing caller appointment enquiry followed by RANA response",
        wide: {
          first: [12, 24, 32, 20, 36, 20, 28, 16, 32, 20, 12, 24, 16, 8],
          second: [
            16, 28, 36, 20, 32, 20, 28, 40, 24, 12, 24, 16, 28, 20, 12, 4,
          ],
        },
        compact: {
          first: [12, 24, 32, 16, 28, 16, 8],
          second: [12, 24, 32, 20, 28, 16, 24, 12],
        },
      },
      turns: [
        {
          speaker: { role: "caller", label: "Caller" },
          time: "00:02",
          text: "“Can I get a consultation slot with the general physician tomorrow morning?”",
        },
        {
          speaker: rana,
          time: "00:07",
          text: "“I’ve noted your morning request. May I take your name so the clinic team can confirm availability?”",
        },
      ],
      handoff: {
        title: "Appointment request",
        rows: [
          { label: "Need", value: "Consultation tomorrow morning" },
          {
            label: "Next step",
            value: "Clinic team to confirm",
            isNextStep: true,
          },
        ],
      },
    },
  },
];

/** Industries that link straight to their page on the live site. */
export const linkedIndustries = [
  { name: "Real Estate", outcome: "Site visit enquiry logged", slug: "real-estate" },
  { name: "Retail & E-commerce", outcome: "Order status or return routed", slug: "ecommerce" },
  { name: "Travel & Hospitality", outcome: "Booking enquiry sent to desk", slug: "hospitality" },
  { name: "BFSI", outcome: "Policy or loan query qualified", slug: "bfsi" },
  { name: "Automotive", outcome: "Test drive or service slot requested", slug: "automobile" },
  { name: "HR & Recruitment", outcome: "Candidate screening summary sent", slug: "hr-recruitment" },
  { name: "IT & Technology", outcome: "Support or sales lead triaged", slug: "it-saas" },
];
