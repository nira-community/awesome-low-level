export const LANGUAGES = Object.freeze({ en: "English", ta: "தமிழ்" });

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

export function translateUi(language, text) {
  return language === "ta" ? (tamil[text] ?? text) : text;
}
