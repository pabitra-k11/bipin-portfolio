export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  projectType: string;
  location: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    quote: "The wedding film was beyond anything we imagined. He didn't just edit clips together; he captured the exact feeling of our vows and brought my family to tears. Truly a master storyteller.",
    name: "Meera & Aarav Mehta",
    role: "Bride & Groom",
    projectType: "Royal Wedding Film",
    location: "Udaipur, India",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "t-2",
    quote: "Working with him on our agency's wedding portfolio was effortless. His color grading is world-class, sound design is meticulous, and he delivered ahead of schedule every single time.",
    name: "Devanshu Roy",
    role: "Founder, Luxe Motion Studios",
    projectType: "Destination Wedding Series",
    location: "Mumbai, India",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "t-3",
    quote: "Our Instagram engagement exploded by 340% after switching to his short-form editing style. The hooks, dynamic captions, and sound effects kept our audience watching till the last second.",
    name: "Siddharth Kapoor",
    role: "Brand Director, Aura Apparel",
    projectType: "Commercial Reels",
    location: "Bangalore, India",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "t-4",
    quote: "He transformed 10 hours of raw footage into a 3-minute beach wedding highlight that felt like a Hollywood movie trailer. Absolutely incredible work!",
    name: "Ananya & Rohan",
    role: "Couple",
    projectType: "Goa Beach Wedding",
    location: "Goa, India",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  }
];
