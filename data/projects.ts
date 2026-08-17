export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Weddings" | "Reels" | "Short Films" | "Brand" | "Events";
  year: string;
  duration: string;
  client: string;
  location: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  isEmbed?: boolean;
  featured: boolean;
  overview: string;
  process: string;
  credits: { role: string; name: string }[];
  gallery: string[];
  deliverables: string[];
}

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "forever-begins-here",
    title: "Forever Begins Here",
    subtitle: "Cinematic Wedding Film",
    category: "Weddings",
    year: "2026",
    duration: "4 mins 30 secs",
    client: "Aarav & Meera",
    location: "Udaipur Palace, Rajasthan",
    description: "An intimate royal wedding film edited with poetic pacing, rich warm tones, and deeply emotional sound design.",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    featured: true,
    overview: "Set against the backdrop of Udaipur’s historic palaces, this film captures the raw intimacy and grand celebrations of Aarav and Meera. The edit weaves together candid speeches, quiet tears during the vows, and the energetic celebration under golden sunsets.",
    process: "We sorted over 14 hours of multi-camera 4K raw footage down to a seamless 4.5-minute narrative reel. Custom soundscapes were layered to blend instrumental strings with acoustic ambient audio from the ceremony.",
    credits: [
      { role: "Editor & Sound Designer", name: "[YOUR NAME]" },
      { role: "Cinematographer", name: "Studio Luxe Films" },
      { role: "Colorist", name: "[YOUR NAME]" },
      { role: "Music Composition", name: "Custom Licensed Track" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "Full Feature Cinematic Film (4.5 mins)",
      "Teaser Reel (60 secs)",
      "Instagram Stories Cut (15 secs x 4)",
      "Full Ceremony & Vows Archival Cut"
    ]
  },
  {
    id: "proj-2",
    slug: "golden-hour",
    title: "Golden Hour",
    subtitle: "Destination Wedding Highlight",
    category: "Weddings",
    year: "2026",
    duration: "3 mins 15 secs",
    client: "Rohan & Ananya",
    location: "South Goa Coast",
    description: "Sun-drenched beach celebration rendered in earthy teal and orange color grading with rhythmic beat cuts.",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    featured: true,
    overview: "A coastal destination wedding celebration in Goa filled with sea breeze, acoustic melodies, and heartfelt laughter. Focus was given to skin tone fidelity under bright beach lighting.",
    process: "Utilized dynamic speed ramping and custom audio transitions to mirror the rising energy from sunset vows to the late-night beach party.",
    credits: [
      { role: "Editor", name: "[YOUR NAME]" },
      { role: "Lead Shooter", name: "Coastline Media" },
      { role: "Color Grading", name: "[YOUR NAME]" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "Highlight Film (3.2 mins)",
      "Vertical Reel Edit (9:16 format)",
      "4K Master Render"
    ]
  },
  {
    id: "proj-3",
    slug: "moments-between",
    title: "Moments Between",
    subtitle: "Intimate Couple Story",
    category: "Weddings",
    year: "2026",
    duration: "2 mins 45 secs",
    client: "Vikram & Sanya",
    location: "Shimla Hills",
    description: "A tender pre-wedding film capturing quiet whispers and misty morning walks in the Himalayas.",
    thumbnail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    featured: true,
    overview: "Filmed in the quiet pine forests of Shimla, this edit emphasizes quiet atmosphere, ambient rain sounds, and subtle voiceover narrative.",
    process: "Built around a letter read aloud by the couple, synchronized with slow-motion 60fps drone shots and intimate close-ups.",
    credits: [
      { role: "Editor & Sound Mix", name: "[YOUR NAME]" },
      { role: "Cinematographer", name: "Alpine Visuals" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "Pre-Wedding Story Film",
      "Save The Date Motion Card"
    ]
  },
  {
    id: "proj-4",
    slug: "made-for-motion",
    title: "Made For Motion",
    subtitle: "High-Energy Brand Reel",
    category: "Brand",
    year: "2026",
    duration: "1 min 00 sec",
    client: "Aura Apparel",
    location: "Studio 4, Mumbai",
    description: "Fast-paced fashion commercial combining precise whip transitions, typography overlays, and heavy bass sound design.",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    featured: true,
    overview: "A commercial brand reel designed to stop scrolling on Instagram and TikTok while highlighting urban streetwear.",
    process: "Edited to exact musical beats with sub-frame precision. Motion graphic titles were added to match neon lighting.",
    credits: [
      { role: "Editor & Motion Graphics", name: "[YOUR NAME]" },
      { role: "Director", name: "Urban Lens Studio" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "9:16 Social Reel",
      "16:9 Website Header Video"
    ]
  },
  {
    id: "proj-5",
    slug: "rhythm-of-the-night",
    title: "Rhythm of the Night",
    subtitle: "Music Festival Experience",
    category: "Events",
    year: "2025",
    duration: "2 mins 10 secs",
    client: "Sunbeat Festival",
    location: "Goa Arena",
    description: "Electrifying festival recap film featuring crowd energy, stage pyrotechnics, and seamless audio synchronization.",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    featured: false,
    overview: "Capturing the pulse of 15,000 festival goers over 3 nights. Synced with electronic tracks and live DJ audio cues.",
    process: "Extensive multi-cam sync of 6 operator feeds. Applied vibrant punchy contrast and glowing light leaks.",
    credits: [
      { role: "Editor & Lead Cutter", name: "[YOUR NAME]" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "Official Aftermovie",
      "Artist Promo Cuts"
    ]
  },
  {
    id: "proj-6",
    slug: "echoes-of-silence",
    title: "Echoes of Silence",
    subtitle: "Cinematic Short Film",
    category: "Short Films",
    year: "2025",
    duration: "8 mins 20 secs",
    client: "Indie Narrative Lab",
    location: "Manali, Himachal Pradesh",
    description: "A dramatic short film exploring solitary journeys. Awarded Best Editing at Indie Cinema Fest 2025.",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    featured: false,
    overview: "A narrative short film centered around non-verbal storytelling, subtle ambient noise, and moody Film-Look color science.",
    process: "Created custom 35mm film grain emulations and hand-crafted Foley sound effects for natural forest immersion.",
    credits: [
      { role: "Lead Editor & Sound Designer", name: "[YOUR NAME]" },
      { role: "Director", name: "Kabir Sharma" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "Festivals Master 4K ProRes",
      "Trailer (90 secs)"
    ]
  },
  {
    id: "proj-7",
    slug: "urban-pulse-reels",
    title: "Urban Pulse",
    subtitle: "Viral Reels Collection",
    category: "Reels",
    year: "2026",
    duration: "0 min 45 secs",
    client: "Various Creators",
    location: "Mumbai",
    description: "A series of high-converting, retention-focused Instagram Reels and Shorts created for top creators.",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1600&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    featured: true,
    overview: "Crafted specifically for mobile attention retention, featuring dynamic captions, sfx transitions, and hook-based opening frames.",
    process: "Used heat-map pacing to ensure key message points land within the first 3 seconds.",
    credits: [
      { role: "Short Form Editor", name: "[YOUR NAME]" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"
    ],
    deliverables: [
      "10x Vertical Short Videos",
      "Custom Captions & Motion Assets"
    ]
  }
];
