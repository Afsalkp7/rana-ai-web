import { featuredIndustries, linkedIndustries } from "./industries";
import { externalLinks, primaryNav } from "./site";

const LIVE_SITE = "https://ranaai.in";
const live = (label: string, path: string) => ({
  label,
  href: `${LIVE_SITE}${path}`,
});

export const footerColumns = [
  { title: "Product", links: primaryNav },
  {
    title: "Industries",
    links: [...featuredIndustries, ...linkedIndustries].map(({ name, slug }) => ({
      label: name,
      href: externalLinks.industry(slug),
    })),
  },
  {
    title: "Company",
    links: [
      live("Contact", "/contact"),
      live("Careers", "/careers"),
      live("Blog", "/blog"),
      { label: "Sign in", href: externalLinks.signIn },
    ],
  },
  {
    title: "Legal",
    links: [
      live("Terms", "/legal/terms"),
      live("Privacy", "/legal/privacy"),
      live("Refunds & cancellation", "/legal/refunds"),
      live("Shipping & delivery", "/legal/delivery"),
    ],
  },
  // The last two columns match the live site's footer.
  {
    title: "Languages & cities",
    links: [
      live("Telugu AI voice agent", "/telugu-ai-voice-agent"),
      live("Hindi AI voice agent", "/hindi-ai-voice-agent"),
      live("Tamil AI voice agent", "/tamil-ai-voice-agent"),
      live("Kannada AI voice agent", "/kannada-ai-voice-agent"),
      live("Hyderabad", "/ai-voice-agent-hyderabad"),
      live("Vijayawada", "/ai-voice-agent-vijayawada"),
      live("Visakhapatnam", "/ai-voice-agent-visakhapatnam"),
      live("Bengaluru", "/ai-voice-agent-bangalore"),
    ],
  },
  {
    title: "Compare & learn",
    links: [
      live("Best AI voice agents in India", "/best-ai-voice-agents-india"),
      live("AI calling cost calculator", "/tools/ai-calling-cost-calculator"),
      live(
        "Telecaller vs AI calling cost",
        "/tools/telecaller-vs-ai-cost-calculator",
      ),
      live("Vapi alternative India", "/vapi-alternative-india"),
      live("RANA AI vs Retell AI", "/compare/rana-ai-vs-retell-ai"),
      live("RANA AI vs Bland AI", "/compare/rana-ai-vs-bland-ai"),
      live("AI vs human telecaller", "/compare/ai-vs-human-telecaller"),
      live("API vs MCP vs webhook", "/blog/api-vs-mcp-vs-webhook"),
      live("TRAI DLT rules", "/glossary/trai-tcccpr-rules"),
      live("Glossary", "/glossary"),
    ],
  },
];

/** The registered office, as published at ranaai.in/legal/contact. */
export const address = [
  "6th Floor, Cyber Towers, HITEC City,",
  "Madhapur, Hyderabad, Telangana 500081, India",
];

export const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCgrbxNCSEA3f0A1Tt8VZt2w",
  },
  { label: "Instagram", href: "https://www.instagram.com/ranaai.in/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/145231982/" },
  { label: "Facebook", href: "https://www.facebook.com/1404023779460084" },
];
