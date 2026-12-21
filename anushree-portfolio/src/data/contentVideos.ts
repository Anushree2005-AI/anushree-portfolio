export type ContentVideo = {
  id: string;
  title: string;
  kind: "film" | "short";
  url: string;
  thumbnail: string;
  published: string;
  duration?: string;
};

export const youtubeChannel = {
  name: "Anushree Chikkamadaiah",
  handle: "@anushreechikkamadaiah",
  url: "https://www.youtube.com/@anushreechikkamadaiah",
  videosUrl: "https://www.youtube.com/@anushreechikkamadaiah/videos",
  shortsUrl: "https://www.youtube.com/@anushreechikkamadaiah/shorts",
};

export const explorerTopics = [
  "Artificial Intelligence",
  "Machine Learning",
  "AI tools and technologies",
  "Technology concepts and tutorials",
  "Practical AI experiments",
  "Creative technology projects",
];

export const contentVideos: ContentVideo[] = [
  {
    id: "eZE_DHYu3dU",
    title: "How does AI predict the weather?",
    kind: "film",
    url: "https://www.youtube.com/watch?v=eZE_DHYu3dU",
    thumbnail: "/videos/eZE_DHYu3dU.webp",
    published: "2026-09-12",
    duration: "3:06",
  },
  {
    id: "bQyvINVzAhs",
    title: "What is AI Hallucination?",
    kind: "film",
    url: "https://www.youtube.com/watch?v=bQyvINVzAhs",
    thumbnail: "/videos/bQyvINVzAhs.webp",
    published: "2026-08-07",
    duration: "4:08",
  },
  {
    id: "UnM_B4GQ5FU",
    title: "How AI Really Learns",
    kind: "film",
    url: "https://www.youtube.com/watch?v=UnM_B4GQ5FU",
    thumbnail: "/videos/UnM_B4GQ5FU.webp",
    published: "2026-07-09",
    duration: "4:11",
  },
  {
    id: "dv4wl7wduyc",
    title: "Its Already July",
    kind: "film",
    url: "https://www.youtube.com/watch?v=dv4wl7wduyc",
    thumbnail: "/videos/dv4wl7wduyc.webp",
    published: "2026-07-01",
    duration: "4:43",
  },
  {
    id: "MHvJ5NuuDpw",
    title: "How AI Understands Data",
    kind: "film",
    url: "https://www.youtube.com/watch?v=MHvJ5NuuDpw",
    thumbnail: "/videos/MHvJ5NuuDpw.webp",
    published: "2026-06-22",
    duration: "8:09",
  },
  {
    id: "hAfu1og8ocQ",
    title: "Types of AI, Different Fields and Why Data Matters",
    kind: "film",
    url: "https://www.youtube.com/watch?v=hAfu1og8ocQ",
    thumbnail: "/videos/hAfu1og8ocQ.webp",
    published: "2026-06-09",
    duration: "6:20",
  },
  {
    id: "yKDF_So2UIg",
    title: "Welcome to Channel",
    kind: "film",
    url: "https://www.youtube.com/watch?v=yKDF_So2UIg",
    thumbnail: "/videos/yKDF_So2UIg.webp",
    published: "2026-06-08",
    duration: "4:52",
  },
  {
    id: "Tl8-9etghSU",
    title: "How Your Keyboard Knows Your Next Word",
    kind: "short",
    url: "https://www.youtube.com/shorts/Tl8-9etghSU",
    thumbnail: "/videos/Tl8-9etghSU.webp",
    published: "2026-12-06",
  },
  {
    id: "6u5HSWebU5M",
    title: "How AI Cameras Check Your Pizza Before Delivery",
    kind: "short",
    url: "https://www.youtube.com/shorts/6u5HSWebU5M",
    thumbnail: "/videos/6u5HSWebU5M.webp",
    published: "2026-11-21",
  },
  {
    id: "XzP5RLwRU3M",
    title: "How Bengaluru Police Used AI During Deepavali",
    kind: "short",
    url: "https://www.youtube.com/shorts/XzP5RLwRU3M",
    thumbnail: "/videos/XzP5RLwRU3M.webp",
    published: "2026-11-10",
  },
  {
    id: "ArE3okkJZVE",
    title: "Would You Buy a ₹40,000+ AI Toothbrush? Dyson CameraJet",
    kind: "short",
    url: "https://www.youtube.com/shorts/ArE3okkJZVE",
    thumbnail: "/videos/ArE3okkJZVE.webp",
    published: "2026-11-08",
  },
  {
    id: "kGnYPh1UV_8",
    title: "Kannada Has Its Own GPT? Namma Kannada GPT Explained",
    kind: "short",
    url: "https://www.youtube.com/shorts/kGnYPh1UV_8",
    thumbnail: "/videos/kGnYPh1UV_8.webp",
    published: "2026-11-01",
  },
  {
    id: "MV3dY3xYaoo",
    title: "RAG (Retrieval-Augmented Generation)",
    kind: "short",
    url: "https://www.youtube.com/shorts/MV3dY3xYaoo",
    thumbnail: "/videos/MV3dY3xYaoo.webp",
    published: "2026-08-23",
  },
];

const films = contentVideos.filter((video) => video.kind === "film");

export const featuredFilm = films[0];
export const moreFilms = films.slice(1, 3);
export const shortVideos = contentVideos
  .filter((video) => video.kind === "short")
  .slice(0, 3);
export const selectedVideoCount =
  1 + moreFilms.length + shortVideos.length;
