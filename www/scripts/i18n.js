export const LANGUAGES = Object.freeze({ en: "English", ta: "தமிழ்", hi: "हिन्दी" });

export function getLanguage(url) {
  const language = new URL(url).searchParams.get("lang");
  return Object.hasOwn(LANGUAGES, language) ? language : "en";
}

export function languageUrl(url, language) {
  const target = new URL(url);
  if (!Object.hasOwn(LANGUAGES, language)) return target.href;
  if (language === "en") target.searchParams.delete("lang");
  else target.searchParams.set("lang", language);
  return target.href;
}

export function translatedPath(path, language) {
  if (language === "en") return path;
  if (path === "README.md") return `docs/translations/${language}/home.md`;
  return `docs/translations/${language}/${path.replace(/^docs\//, "")}`;
}

const tamil = {
  "Back to top": "மேலே செல்ல",
  "Link to this heading": "இந்தத் தலைப்பின் இணைப்பு",
  "Edit this page": "இந்தப் பக்கத்தைத் திருத்த",
  "Translations": "மொழிபெயர்ப்புகள்",
  "Pending": "நிலுவையில்",
  "Unknown": "தெரியவில்லை",
  "Image preview": "படத்தின் முன்னோட்டம்",
  "View image full screen": "படத்தை முழுத் திரையில் பார்க்க",
  "Close image preview": "படத்தின் முன்னோட்டத்தை மூடவும்",
  "Contents": "உள்ளடக்கம்",
  "Breadcrumb": "பக்கத்தின் பாதை",
  "Section navigation": "பக்க வழிகாட்டி",
  "expand all": "அனைத்தையும் விரிக்க",
  "collapse all": "அனைத்தையும் சுருக்க",
  "hide": "மறைக்க",
  "show": "காட்ட",
  "Community": "சமூகம்",
  "Join the Discord": "Discord-இல் இணையுங்கள்",
  "Star on GitHub": "GitHub-இல் Star கொடுங்கள்",
  "Source on GitHub": "GitHub source",
  "Contributors": "பங்களிப்பாளர்கள்",
  "Suggest a resource": "Resource பரிந்துரைக்க",
  "Add a resource": "Resource சேர்க்க",
  "Last updated": "கடைசியாகப் புதுப்பிக்கப்பட்டது",
  "history": "வரலாறு",
  "Previous": "முந்தைய பக்கம்",
  "Next": "அடுத்த பக்கம்",
  "Loading guide.": "வழிகாட்டி ஏற்றப்படுகிறது...",
  "Loading…": "ஏற்றப்படுகிறது...",
  "No preview available.": "முன்னோட்டம் கிடைக்கவில்லை.",
  "Loading section.": "பக்கம் ஏற்றப்படுகிறது...",
  "Couldn't load the guide right now.": "வழிகாட்டியை இப்போது ஏற்ற முடியவில்லை.",
  "Couldn't load this section right now.": "இந்தப் பக்கத்தை இப்போது ஏற்ற முடியவில்லை.",
  "Try again": "மீண்டும் முயற்சி செய்யுங்கள்",
  "Translation unavailable. Showing the English version.": "இந்தப் பக்கத்தின் தமிழ் மொழிபெயர்ப்பு தற்போது கிடைக்கவில்லை. ஆங்கிலப் பதிப்பு காட்டப்படுகிறது.",
  "stars": "stars", "forks": "forks", "watching": "watching",
  "all": "அனைவரும்", "View contributors": "பங்களிப்பாளர்களைப் பாருங்கள்",
  "Search creators": "Creators-ஐத் தேடுங்கள்",
  "Name or topic": "பெயர் அல்லது தலைப்பு",
  "Filter by wiki tag": "தலைப்பின் அடிப்படையில் தேர்வு செய்யுங்கள்",
  "All wiki tags": "அனைத்துத் தலைப்புகளும்",
  "No creators match your search.": "உங்கள் தேடலுக்குப் பொருந்தும் creators கிடைக்கவில்லை.",
  "YouTube creator information is unavailable.": "YouTube creator விவரங்கள் தற்போது கிடைக்கவில்லை.",
  "Some channels could not be loaded from YouTube.": "சில YouTube channels-ஐ ஏற்ற முடியவில்லை.",
  "Learn more": "மேலும் படிக்க",
  "Show less": "சுருக்கமாகக் காட்ட",
  "Copy code": "Code-ஐ copy செய்ய",
  "Copied!": "Copy செய்யப்பட்டது!",
  "Code copied to clipboard.": "Code clipboard-இல் copy செய்யப்பட்டது.",
  "Copy failed. Try again.": "Copy செய்ய முடியவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.",
  "Could not copy code. Select the code to copy it manually.": "Code-ஐ copy செய்ய முடியவில்லை. நீங்களே தேர்ந்தெடுத்து copy செய்யுங்கள்.",
};

const hindi = {
  "Back to top": "ऊपर जाएँ",
  "Link to this heading": "इस शीर्षक का लिंक",
  "Edit this page": "इस पृष्ठ को संपादित करें",
  "Translations": "अनुवाद",
  "Pending": "बाकी",
  "Unknown": "अज्ञात",
  "Image preview": "चित्र का पूर्वावलोकन",
  "View image full screen": "चित्र को पूरी स्क्रीन पर देखें",
  "Close image preview": "चित्र का पूर्वावलोकन बंद करें",
  "Contents": "विषय सूची",
  "Breadcrumb": "पृष्ठ का पथ",
  "Section navigation": "पृष्ठ नेविगेशन",
  "expand all": "सभी खोलें",
  "collapse all": "सभी समेटें",
  "hide": "छिपाएँ",
  "show": "दिखाएँ",
  "Community": "कम्युनिटी",
  "Join the Discord": "Discord से जुड़ें",
  "Star on GitHub": "GitHub पर Star दें",
  "Source on GitHub": "GitHub पर सोर्स",
  "Contributors": "योगदानकर्ता",
  "Suggest a resource": "Resource सुझाएँ",
  "Add a resource": "Resource जोड़ें",
  "Last updated": "आखिरी अपडेट",
  "history": "इतिहास",
  "Previous": "पिछला पृष्ठ",
  "Next": "अगला पृष्ठ",
  "Loading guide.": "गाइड लोड हो रही है...",
  "Loading…": "लोड हो रहा है...",
  "No preview available.": "प्रीव्यू उपलब्ध नहीं है।",
  "Loading section.": "पृष्ठ लोड हो रहा है...",
  "Couldn't load the guide right now.": "अभी गाइड लोड नहीं हो सकी।",
  "Couldn't load this section right now.": "अभी यह पृष्ठ लोड नहीं हो सका।",
  "Try again": "फिर से कोशिश करें",
  "Translation unavailable. Showing the English version.": "इस पृष्ठ का हिन्दी अनुवाद अभी उपलब्ध नहीं है। अंग्रेज़ी संस्करण दिखाया जा रहा है।",
  "stars": "stars", "forks": "forks", "watching": "watching",
  "all": "सभी", "View contributors": "योगदानकर्ता देखें",
  "Search creators": "Creators खोजें",
  "Name or topic": "नाम या विषय",
  "Filter by wiki tag": "विषय के अनुसार फ़िल्टर करें",
  "All wiki tags": "सभी विषय",
  "No creators match your search.": "आपकी खोज से कोई creator नहीं मिला।",
  "YouTube creator information is unavailable.": "YouTube creators की जानकारी उपलब्ध नहीं है।",
  "Some channels could not be loaded from YouTube.": "कुछ YouTube channels लोड नहीं हो सके।",
  "Learn more": "और जानें",
  "Show less": "कम दिखाएँ",
  "Copy code": "Code कॉपी करें",
  "Copied!": "कॉपी हो गया!",
  "Code copied to clipboard.": "Code clipboard में कॉपी हो गया।",
  "Copy failed. Try again.": "कॉपी नहीं हो सका। फिर से कोशिश करें।",
  "Could not copy code. Select the code to copy it manually.": "Code कॉपी नहीं हो सका। उसे चुनकर स्वयं कॉपी करें।",
};

const dictionaries = { ta: tamil, hi: hindi };

export function translateUi(language, text) {
  return dictionaries[language]?.[text] ?? text;
}
