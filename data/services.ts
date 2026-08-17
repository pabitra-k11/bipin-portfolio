export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  iconName: string;
}

export const services: Service[] = [
  {
    id: "wedding-films",
    number: "01",
    title: "Wedding Films",
    subtitle: "Full-length cinematic story",
    description: "Cinematic wedding films designed to preserve emotion, atmosphere, vows and unforgettable moments in a timeless documentary narrative.",
    deliverables: [
      "Full Feature Film (10-25 minutes)",
      "Speeches & Vows Audio Integration",
      "Cinematic Color Grading & Film Grain",
      "Licensed Soundtrack & Sound Design",
      "4K Ultra HD Master Renders"
    ],
    idealFor: "Couples and luxury wedding studios seeking emotional, cinema-grade films.",
    iconName: "Film"
  },
  {
    id: "wedding-highlights",
    number: "02",
    title: "Wedding Highlights",
    subtitle: "High-impact celebration edit",
    description: "Short, captivating edits that capture the core energy, beauty, and emotional climaxes of your special day in a shareable masterpiece.",
    deliverables: [
      "Highlight Edit (3-5 minutes)",
      "Social Teaser (60 seconds)",
      "Dynamic Speed Ramping & Beat Sync",
      "Tailored Color Aesthetics"
    ],
    idealFor: "Couples wanting an energetic overview for family and social media.",
    iconName: "Sparkles"
  },
  {
    id: "reels-short-form",
    number: "03",
    title: "Reels & Short Videos",
    subtitle: "Vertical retention-engineered edits",
    description: "Engaging short-form videos optimized for Instagram Reels, TikTok, and YouTube Shorts designed to hook viewers within the first 3 seconds.",
    deliverables: [
      "9:16 Vertical Video Cuts",
      "Dynamic On-Screen Motion Captions",
      "Sound Effects & Beat Transitions",
      "High-Retention Pacing"
    ],
    idealFor: "Creators, brands, and influencers growing an organic audience.",
    iconName: "Smartphone"
  },
  {
    id: "youtube-shorts",
    number: "04",
    title: "YouTube Shorts",
    subtitle: "Story-driven short format",
    description: "Snappy, high-retention vertical edits designed specifically to boost channel subscriber conversions and viewer retention metrics.",
    deliverables: [
      "Shorts Optimization (60s max)",
      "Custom Thumbnail Frame Selection",
      "Engaging Subtitle Styling",
      "Audio Polish & SFX Layering"
    ],
    idealFor: "YouTubers looking to repurpose long-form videos into viral clips.",
    iconName: "PlaySquare"
  },
  {
    id: "event-videos",
    number: "05",
    title: "Event Videos",
    subtitle: "Dynamic event coverage",
    description: "Dynamic event storytelling that captures the atmosphere, crowd energy, stage performances, and key highlights of any occasion.",
    deliverables: [
      "Official Aftermovie (2-4 minutes)",
      "Sponsor & Speaker Teasers",
      "Multi-cam Concert Sync",
      "Fast Turnaround Renders"
    ],
    idealFor: "Concert organizers, corporate galas, and festival planners.",
    iconName: "Video"
  },
  {
    id: "brand-videos",
    number: "06",
    title: "Brand Videos",
    subtitle: "Visual commercial storytelling",
    description: "Visual stories designed to communicate your brand identity, product launch, or company mission with striking clarity and premium polish.",
    deliverables: [
      "Commercial Film (1-3 minutes)",
      "Motion Graphic Text Overlays",
      "Brand Color Matching",
      "Multi-Aspect Ratio Exports (16:9, 9:16, 1:1)"
    ],
    idealFor: "E-commerce brands, creative agencies, and luxury labels.",
    iconName: "Briefcase"
  },
  {
    id: "social-media-editing",
    number: "07",
    title: "Social Media Editing",
    subtitle: "Ongoing content creation",
    description: "Consistent and polished video content editing packages optimized for modern social platforms on a weekly or monthly retainer basis.",
    deliverables: [
      "Monthly Content Batches (8-20 reels)",
      "Content Calendar Alignment",
      "Consistent Brand Style & Aesthetics",
      "Dedicated Asset Management"
    ],
    idealFor: "Businesses and agencies needing reliable long-term video editing.",
    iconName: "Layers"
  }
];

export const faqs = [
  {
    question: "How do I send you my footage?",
    answer: "You can upload your raw footage directly to Google Drive, Dropbox, WeTransfer, or Frame.io. For massive multi-camera wedding projects, we support direct drive shipping or high-speed cloud links."
  },
  {
    question: "What type of videos do you edit?",
    answer: "I specialize in luxury wedding films, wedding highlight reels, high-retention social media reels/shorts, commercial brand videos, and high-energy event aftermovies."
  },
  {
    question: "How long does an edit take?",
    answer: "Turnaround times depend on project scale. Social media reels are delivered in 48-72 hours. Wedding highlights take 7-10 business days, while full feature wedding films take 2-3 weeks."
  },
  {
    question: "Do you provide revisions?",
    answer: "Yes, every project includes 2 complimentary rounds of revisions to fine-tune pacing, music selections, color tones, or minor clip swaps until you are 100% satisfied."
  },
  {
    question: "Can you edit vertical videos?",
    answer: "Absolutely! I specialize in 9:16 vertical edits tailored for Instagram Reels, TikTok, and YouTube Shorts complete with animated captions and sound design."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, I work with filmmakers, agencies, and couples worldwide across North America, Europe, Australia, India, and the Middle East through seamless remote workflows."
  }
];
