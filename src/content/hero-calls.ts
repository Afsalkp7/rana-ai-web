import type { CallScenario, ResponsiveCopy, Speaker, WaveformBars } from "./types";
import { languageNames, type LanguageCode } from "./visitor-language";

const rana: Speaker = { role: "rana", label: "RANA" };
const caller: Speaker = { role: "caller", label: "Caller" };

const wide: WaveformBars = {
  first: [
    12, 24, 36, 20, 40, 28, 16, 32, 44, 24, 12, 28, 36, 20, 8, 28, 40, 24, 16,
    32, 20, 8, 24, 12, 4,
  ],
  second: [
    12, 28, 40, 24, 44, 32, 20, 36, 24, 12, 28, 40, 24, 32, 16, 28, 36, 20, 8,
    24, 32, 16, 28, 12, 4,
  ],
};

const compact: WaveformBars = {
  first: [12, 24, 32, 16, 36, 20, 12, 28, 36, 20, 12, 24, 32, 16, 8, 24, 32, 16],
  second: [
    12, 24, 32, 20, 36, 28, 16, 32, 20, 12, 24, 36, 20, 28, 16, 24, 12, 20, 8,
  ],
};

type Lines = [first: string, second: string];

/** Caller, then RANA. */
const clinicLines: Record<LanguageCode, Lines> = {
  en: [
    "Can I see the doctor tomorrow?",
    "May I take your name? I’ll let the clinic know.",
  ],
  te: [
    "రేపు డాక్టర్‌ని కలవడానికి టైమ్ దొరుకుతుందా?",
    "మీ పేరు చెప్పగలరా? నేను క్లినిక్‌కి తెలియజేస్తాను.",
  ],
  hi: [
    "क्या कल डॉक्टर से मिलने का समय मिल सकता है?",
    "क्या आप अपना नाम बता सकते हैं? मैं क्लिनिक को बता दूँगी।",
  ],
  ta: [
    "நாளை டாக்டரைப் பார்க்க நேரம் கிடைக்குமா?",
    "உங்கள் பெயரைச் சொல்ல முடியுமா? நான் கிளினிக்கிற்குத் தெரிவிக்கிறேன்.",
  ],
  kn: [
    "ನಾಳೆ ಡಾಕ್ಟರ್ ಅವರನ್ನು ಭೇಟಿ ಮಾಡಲು ಸಮಯ ಸಿಗುತ್ತದೆಯೇ?",
    "ನಿಮ್ಮ ಹೆಸರು ಹೇಳುತ್ತೀರಾ? ನಾನು ಕ್ಲಿನಿಕ್‌ಗೆ ತಿಳಿಸುತ್ತೇನೆ.",
  ],
  ml: [
    "നാളെ ഡോക്ടറെ കാണാൻ സമയം കിട്ടുമോ?",
    "നിങ്ങളുടെ പേര് പറയാമോ? ക്ലിനിക്കിൽ അറിയിക്കാം.",
  ],
  mr: [
    "उद्या डॉक्टरांना भेटायला वेळ मिळेल का?",
    "तुमचं नाव सांगाल का? मी क्लिनिकला कळवते.",
  ],
  bn: [
    "কাল কি ডাক্তার দেখানোর সময় পাওয়া যাবে?",
    "আপনার নামটা বলবেন? আমি ক্লিনিকে জানিয়ে দেব।",
  ],
  gu: [
    "કાલે ડૉક્ટરને મળવાનો સમય મળશે?",
    "તમારું નામ જણાવશો? હું ક્લિનિકને જાણ કરી દઈશ.",
  ],
  pa: [
    "ਕੀ ਕੱਲ੍ਹ ਡਾਕਟਰ ਨੂੰ ਮਿਲਣ ਦਾ ਸਮਾਂ ਮਿਲ ਸਕਦਾ ਹੈ?",
    "ਕੀ ਤੁਸੀਂ ਆਪਣਾ ਨਾਮ ਦੱਸ ਸਕਦੇ ਹੋ? ਮੈਂ ਕਲੀਨਿਕ ਨੂੰ ਦੱਸ ਦੇਵਾਂਗੀ।",
  ],
  or: [
    "କାଲି ଡାକ୍ତରଙ୍କୁ ଦେଖା କରିବାକୁ ସମୟ ମିଳିବ କି?",
    "ଆପଣଙ୍କ ନାମ କହିବେ କି? ମୁଁ କ୍ଲିନିକକୁ ଜଣାଇଦେବି।",
  ],
};

/** RANA, then the caller. */
const admissionsLines: Record<LanguageCode, Lines> = {
  en: [
    "Hello, this is RANA calling regarding your B.Tech admissions enquiry. Would you like a callback from an academic counsellor?",
    "Yes, please ask a counsellor to call me back tomorrow after 4 PM.",
  ],
  te: [
    "నమస్కారం, మీ B.Tech అడ్మిషన్ ఎంక్వైరీ గురించి RANA నుండి కాల్ చేస్తున్నాను. కౌన్సెలర్ మీకు తిరిగి కాల్ చేయాలా?",
    "అవును, రేపు సాయంత్రం 4 తర్వాత కాల్ చేయమని చెప్పండి.",
  ],
  hi: [
    "नमस्ते, मैं RANA, आपकी B.Tech एडमिशन की पूछताछ के बारे में कॉल कर रही हूँ। क्या आप चाहेंगे कि काउंसलर आपको वापस कॉल करें?",
    "हाँ, काउंसलर से कहिए कि कल शाम 4 बजे के बाद कॉल करें।",
  ],
  ta: [
    "வணக்கம், உங்கள் B.Tech அட்மிஷன் விசாரணை குறித்து RANA பேசுகிறேன். கவுன்சிலர் உங்களைத் திரும்ப அழைக்க வேண்டுமா?",
    "ஆமாம், நாளை மாலை 4 மணிக்குப் பிறகு அழைக்கச் சொல்லுங்கள்.",
  ],
  kn: [
    "ನಮಸ್ಕಾರ, ನಿಮ್ಮ B.Tech ಪ್ರವೇಶ ವಿಚಾರಣೆ ಬಗ್ಗೆ RANA ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ. ಕೌನ್ಸೆಲರ್ ನಿಮಗೆ ಮರಳಿ ಕರೆ ಮಾಡಬೇಕೇ?",
    "ಹೌದು, ನಾಳೆ ಸಂಜೆ 4 ಗಂಟೆಯ ನಂತರ ಕರೆ ಮಾಡಲು ಹೇಳಿ.",
  ],
  ml: [
    "നമസ്കാരം, നിങ്ങളുടെ B.Tech അഡ്മിഷൻ അന്വേഷണത്തെക്കുറിച്ച് RANA വിളിക്കുകയാണ്. കൗൺസിലർ നിങ്ങളെ തിരികെ വിളിക്കണോ?",
    "അതെ, നാളെ വൈകുന്നേരം 4 മണിക്ക് ശേഷം വിളിക്കാൻ പറയൂ.",
  ],
  mr: [
    "नमस्कार, तुमच्या B.Tech प्रवेशाच्या चौकशीबद्दल मी RANA बोलतेय. काउन्सेलरने तुम्हाला परत कॉल करावा का?",
    "हो, उद्या संध्याकाळी 4 नंतर कॉल करायला सांगा.",
  ],
  bn: [
    "নমস্কার, আপনার B.Tech ভর্তির খোঁজখবরের বিষয়ে RANA থেকে বলছি। কাউন্সেলর কি আপনাকে কল ব্যাক করবেন?",
    "হ্যাঁ, কাল বিকেল 4টের পরে কল করতে বলুন।",
  ],
  gu: [
    "નમસ્તે, તમારી B.Tech એડમિશનની પૂછપરછ વિશે હું RANA વાત કરું છું. કાઉન્સેલર તમને પાછો કૉલ કરે?",
    "હા, કાલે સાંજે 4 વાગ્યા પછી કૉલ કરવાનું કહેજો.",
  ],
  pa: [
    "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ RANA, ਤੁਹਾਡੀ B.Tech ਦਾਖਲੇ ਦੀ ਪੁੱਛਗਿੱਛ ਬਾਰੇ ਕਾਲ ਕਰ ਰਹੀ ਹਾਂ। ਕੀ ਕਾਊਂਸਲਰ ਤੁਹਾਨੂੰ ਵਾਪਸ ਕਾਲ ਕਰੇ?",
    "ਹਾਂ, ਕੱਲ੍ਹ ਸ਼ਾਮ 4 ਵਜੇ ਤੋਂ ਬਾਅਦ ਕਾਲ ਕਰਨ ਲਈ ਕਹੋ।",
  ],
  or: [
    "ନମସ୍କାର, ଆପଣଙ୍କ B.Tech ଆଡମିଶନ ବିଷୟରେ ମୁଁ RANA କଥା ହେଉଛି। କାଉନସେଲର ଆପଣଙ୍କୁ ଫେରି କଲ କରିବେ କି?",
    "ହଁ, କାଲି ସନ୍ଧ୍ୟା 4ଟା ପରେ କଲ କରିବାକୁ କୁହନ୍ତୁ।",
  ],
};

/** One spoken line, with its English meaning when it isn't English. */
function line(
  lines: Record<LanguageCode, Lines>,
  language: LanguageCode,
  index: 0 | 1,
) {
  const english = `“${lines.en[index]}”`;
  return language === "en"
    ? { text: english }
    : { lang: language, text: lines[language][index], translation: english };
}

type HeroScenario = {
  id: string;
  tab: ResponsiveCopy;
  tag: string;
  call: CallScenario;
};

/** The hero's two sample calls, spoken in the given language. */
export function getHeroScenarios(language: LanguageCode): HeroScenario[] {
  const languageName = languageNames[language];

  return [
    {
      id: "inbound",
      tab: "Inbound · Clinic",
      tag: `Inbound · Clinic · ${languageName}`,
      call: {
        waveform: {
          label:
            "Call audio waveform showing caller turn followed by RANA response",
          wide,
          compact,
        },
        turns: [
          { speaker: caller, time: "00:02", ...line(clinicLines, language, 0) },
          { speaker: rana, time: "00:06", ...line(clinicLines, language, 1) },
        ],
        handoff: {
          title: "Appointment request",
          rows: [
            { label: "Need", value: "Appointment tomorrow" },
            { label: "Next step", value: "Clinic to confirm", isNextStep: true },
            { label: "Sent to", value: "Clinic team" },
          ],
        },
      },
    },
    {
      id: "outbound",
      tab: { full: "Outbound · Education", compact: "Outbound · Edu" },
      tag: `Outbound · Education · ${languageName}`,
      call: {
        waveform: {
          label:
            "Call audio waveform showing RANA turn followed by caller response",
          wide,
          compact,
        },
        turns: [
          { speaker: rana, time: "00:03", ...line(admissionsLines, language, 0) },
          { speaker: caller, time: "00:09", ...line(admissionsLines, language, 1) },
        ],
        handoff: {
          title: "Counsellor callback",
          rows: [
            { label: "Need", value: "B.Tech admissions callback" },
            {
              label: "Next step",
              value: "Counsellor to call tomorrow after 4 PM",
              isNextStep: true,
            },
            { label: "Sent to", value: "Admissions team" },
          ],
        },
      },
    },
  ];
}
