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
  "expand all": "அனைத்தையும் விரி",
  "collapse all": "அனைத்தையும் சுருக்கு",
  "hide": "மறை",
  "show": "காட்டு",
  "Community": "Community",
  "Join the Discord": "Discord-ல் சேருங்க",
  "Star on GitHub": "GitHub-ல் Star கொடுங்க",
  "Source on GitHub": "GitHub source",
  "Contributors": "பங்களிப்பாளர்கள்",
  "Suggest a resource": "Resource பரிந்துரைக்க",
  "Add a resource": "Resource சேர்க்க",
  "Last updated": "கடைசியாக update செய்தது",
  "history": "வரலாறு",
  "Previous": "முந்தைய பக்கம்",
  "Next": "அடுத்த பக்கம்",
  "Loading guide.": "Guide load ஆகுது...",
  "Loading…": "Load ஆகுது...",
  "No preview available.": "Preview கிடைக்கல.",
  "Loading section.": "பக்கம் load ஆகுது...",
  "Couldn't load the guide right now.": "Guide-ஐ இப்போது load பண்ண முடியல.",
  "Couldn't load this section right now.": "இந்தப் பக்கத்தை இப்போது load பண்ண முடியல.",
  "Try again": "மீண்டும் முயற்சி செய்யுங்க",
  "Translation unavailable. Showing the English version.": "இந்தப் பக்கத்துக்கான தமிழ் translation இப்போது கிடைக்கல. English version காட்டப்படுகிறது.",
  "stars": "stars", "forks": "forks", "watching": "watching",
  "all": "அனைவரும்", "View contributors": "பங்களிப்பாளர்களைப் பாருங்க",
  "Search creators": "Creators-ஐ தேடுங்க",
  "Name or topic": "பெயர் அல்லது topic",
  "Filter by wiki tag": "Topic மூலம் filter பண்ணுங்க",
  "All wiki tags": "எல்லா topics-ம்",
  "No creators match your search.": "உங்கள் search-க்கு பொருந்தும் creators கிடைக்கல.",
  "YouTube creator information is unavailable.": "YouTube creator information இப்போது கிடைக்கல.",
  "Some channels could not be loaded from YouTube.": "சில YouTube channels-ஐ load பண்ண முடியல.",
  "Learn more": "மேலும் படிக்க",
  "Show less": "சுருக்கமாக காட்டு",
  "Copy code": "Code copy பண்ணுங்க",
  "Copied!": "Copy ஆயிடுச்சு!",
  "Code copied to clipboard.": "Code clipboard-க்கு copy ஆயிடுச்சு.",
  "Copy failed. Try again.": "Copy பண்ண முடியல. மீண்டும் முயற்சி செய்யுங்க.",
  "Could not copy code. Select the code to copy it manually.": "Code-ஐ copy பண்ண முடியல. நீங்களே select பண்ணி copy செய்யுங்க.",
};

export function translateUi(language, text) {
  return language === "ta" ? (tamil[text] ?? text) : text;
}
