// The original wiki topics, with explicit YouTube keyword aliases.
const WIKI_TOPICS = {
  Audio: ["audio programming", "digital signal processing", "dsp"],
  C: [
    "c programming",
    "c language",
    "c programming language",
    "c tutorial",
    "c programming tutorial",
    "learn c",
  ],
  "C++": [
    "cpp",
    "c++ programming",
    "cpp programming",
    "c++ language",
    "c++ tutorial",
    "learn c++",
  ],
  Compilers: ["compiler", "compiler design", "compiler development"],
  "Computer fundamentals": [
    "computer architecture",
    "computer science",
    "data structures",
    "algorithms",
    "computer hardware",
    "computer engineering",
    "computer organization",
    "cpu architecture",
  ],
  "Creative coding": ["generative art", "creative programming"],
  Embedded: [
    "embedded systems",
    "embedded system",
    "embedded programming",
    "embedded c",
    "embedded software",
    "firmware",
    "microcontroller",
    "microcontrollers",
    "microcontroller programming",
    "electronics",
    "arduino",
    "stm32",
    "esp32",
  ],
  "GPU computing": ["gpu", "compute shaders", "cuda", "opencl"],
  "Game engines": [
    "game engine",
    "game engine development",
    "game dev",
    "gamedev",
    "game development",
    "game programming",
  ],
  Graphics: [
    "graphics programming",
    "computer graphics",
    "rendering",
    "shader",
    "shaders",
    "shader programming",
    "glsl",
    "hlsl",
    "opengl",
    "vulkan",
    "directx",
  ],
  Math: ["mathematics", "linear algebra", "calculus"],
  Networking: [
    "network programming",
    "computer networking",
    "network protocols",
  ],
  "Operating systems": [
    "operating system",
    "osdev",
    "linux",
    "unix",
    "windows",
    "windows internals",
    "linux kernel",
    "kernel development",
  ],
  "Programming languages": [
    "programming language",
    "language design",
    "odin",
    "zig",
    "go",
    "golang",
  ],
  Rust: [
    "rust programming",
    "rust language",
    "rust programming language",
    "rust tutorial",
  ],
  Security: [
    "cybersecurity",
    "computer security",
    "reverse engineering",
    "software security",
    "binary exploitation",
  ],
  Systems: [
    "systems programming",
    "system programming",
    "low level",
    "low-level",
    "low level programming",
    "low-level programming",
    "low level coding",
    "low-level coding",
    "assembly",
    "assembly language",
    "memory management",
  ],
  Tools: ["developer tools", "debugging", "debugger", "git"],
};

export function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

const WIKI_TOPIC_LOOKUP = new Map(
  Object.entries(WIKI_TOPICS).flatMap(([topic, aliases]) =>
    [topic, ...aliases].map((tag) => [normalize(tag), topic]),
  ),
);

export function selectWikiTopics(tags) {
  const topics = new Set();
  for (const tag of tags) {
    if (typeof tag === "string") {
      const topic = WIKI_TOPIC_LOOKUP.get(normalize(tag.trim()));
      if (topic) {
        topics.add(topic);
      }
    }
  }
  return [...topics];
}
