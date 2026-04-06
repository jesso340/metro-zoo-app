export interface Benefit {
  id: string;
  title: string;
  category: "events" | "discounts" | "experiences" | "conservation" | "education";
  description: string;
  value: string;
  image: string;
  used: boolean;
  expiresAt?: string;
  ctaText: string;
}

export interface UserStats {
  name: string;
  memberSince: string;
  tier: "Gold" | "Silver" | "Platinum";
  totalSavings: number;
  perksUsedThisMonth: number;
  eventsAttended: number;
  streakDays: number;
}

export interface Activity {
  id: string;
  type: "perk" | "event" | "milestone";
  title: string;
  date: string;
  value?: number;
}

export interface Notification {
  id: string;
  type: "new_benefit" | "reminder" | "event" | "milestone";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface Event {
  id: string;
  title: string;
  time: string;
  duration: string;
  location: string;
  reasoning: string;
  highlights: string[];
  weather: { temp: number; condition: string };
  crowdLevel?: string;
  membershipBenefit: string;
  image: string;
}

export const familyEvent: Event = {
  id: "family-cons-1",
  title: "Family Conservation Day",
  time: "10:30 AM - 2:00 PM",
  duration: "3.5 hours",
  location: "Conservation Center & Savanna Overlook",
  reasoning: "Perfect for your kids' ages and matches your interest in wildlife protection.",
  highlights: ["Hands-on seed planting", "Meet the Rhinos", "Junior Ranger badges"],
  weather: { temp: 75, condition: "Sunny" },
  crowdLevel: "Moderate",
  membershipBenefit: "Included with your Family Membership",
  image: "https://images.unsplash.com/photo-1534567059665-cbc729f27357?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwem9vJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc3NDQ2NzE5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

export const userStats: UserStats = {
  name: "Grace Chen",
  memberSince: "2024-01-15",
  tier: "Gold",
  totalSavings: 1247,
  perksUsedThisMonth: 8,
  eventsAttended: 12,
  streakDays: 23,
};

export const benefits: Benefit[] = [
  {
    id: "1",
    title: "Red Panda Encounter",
    category: "experiences",
    description: "Get up close with our adorable red pandas during feeding time",
    value: "$45 value",
    image: "https://images.unsplash.com/photo-1687092932883-21ec7eecd85a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBwYW5kYSUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzc0MzExNDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    ctaText: "Book Experience",
  },
  {
    id: "2",
    title: "Behind-the-Scenes: Elephant Care",
    category: "events",
    description: "Join our elephant keepers for an exclusive look at daily care routines",
    value: "Free for members",
    image: "https://images.unsplash.com/photo-1475265582030-e0247dbdc82c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVwaGFudCUyMGZhbWlseSUyMHpvb3xlbnwxfHx8fDE3NzQzNzk3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    expiresAt: "2026-03-28",
    ctaText: "RSVP",
  },
  {
    id: "3",
    title: "Penguin Plunge Experience",
    category: "experiences",
    description: "Watch our penguins dive and swim in their underwater habitat",
    value: "$30 value",
    image: "https://images.unsplash.com/photo-1685143288924-945cabda4717?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5ndWluJTIwc3dpbW1pbmclMjB1bmRlcndhdGVyfGVufDF8fHx8MTc3NDM3OTcyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    ctaText: "Reserve Spot",
  },
  {
    id: "4",
    title: "Wildlife Conservation Workshops",
    category: "education",
    description: "Learn about global conservation efforts and how you can help",
    value: "Free access",
    image: "https://images.unsplash.com/photo-1667377532685-7048d322143e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwcHJpZGUlMjBzYWZhcml8ZW58MXx8fHwxNzc0Mzc5NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: true,
    ctaText: "Join Workshop",
  },
  {
    id: "5",
    title: "Giraffe Feeding Platform Access",
    category: "experiences",
    description: "Hand-feed our gentle giants from our exclusive viewing platform",
    value: "$35 value",
    image: "https://images.unsplash.com/photo-1645978293086-4a13212f2a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaXJhZmZlJTIwZWF0aW5nJTIwbGVhdmVzfGVufDF8fHx8MTc3NDM3OTcyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    ctaText: "Book Now",
  },
  {
    id: "6",
    title: "Sunset Safari Tour",
    category: "events",
    description: "Guided evening tour through our African savanna exhibit",
    value: "Free for Gold+",
    image: "https://images.unsplash.com/photo-1759273871890-6d9b2108a837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3JpbGxhJTIwZmFtaWx5JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0Mzc5NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: true,
    expiresAt: "2026-03-30",
    ctaText: "Join Tour",
  },
  {
    id: "7",
    title: "Gift Shop Discount",
    category: "discounts",
    description: "20% off all merchandise, books, and educational materials",
    value: "Save up to $50",
    image: "https://images.unsplash.com/photo-1667842287139-183a4b856110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJpcmRzJTIwY29sb3JmdWx8ZW58MXx8fHwxNzc0Mzc5NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    ctaText: "Shop Now",
  },
  {
    id: "8",
    title: "Sea Otter Keeper Talk",
    category: "education",
    description: "Interactive session with our marine mammal specialists",
    value: "Included",
    image: "https://images.unsplash.com/photo-1751949246697-a11c754b648d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWElMjBvdHRlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzc0Mzc5NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    ctaText: "Attend Talk",
  },
  {
    id: "9",
    title: "Big Cat Photography Workshop",
    category: "events",
    description: "Learn wildlife photography with our resident tigers and lions",
    value: "$85 value",
    image: "https://images.unsplash.com/photo-1710639046619-b69fa8b71536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWdlciUyMHBvcnRyYWl0JTIwem9vfGVufDF8fHx8MTc3NDM3OTcyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    expiresAt: "2026-04-15",
    ctaText: "Register",
  },
  {
    id: "10",
    title: "Lemur Forest Walkthrough",
    category: "experiences",
    description: "Walk among free-roaming lemurs in our Madagascar habitat",
    value: "$25 value",
    image: "https://images.unsplash.com/photo-1660359410606-0945987d5a17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW11ciUyMHJpbmclMjB0YWlsfGVufDF8fHx8MTc3NDM3OTcyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    used: false,
    expiresAt: "2026-03-27",
    ctaText: "Book Visit",
  },
];

export const recentActivities: Activity[] = [
  {
    id: "1",
    type: "perk",
    title: "Attended Wildlife Conservation Workshop",
    date: "2026-03-22",
    value: 20,
  },
  {
    id: "2",
    type: "event",
    title: "Joined Sunset Safari Tour",
    date: "2026-03-20",
    value: 45,
  },
  {
    id: "3",
    type: "milestone",
    title: "Reached 20-visit streak!",
    date: "2026-03-19",
  },
  {
    id: "4",
    type: "perk",
    title: "Red Panda Encounter Booked",
    date: "2026-03-15",
    value: 45,
  },
  {
    id: "5",
    type: "event",
    title: "Sea Otter Keeper Talk",
    date: "2026-03-12",
    value: 30,
  },
];

export const notifications: Notification[] = [
  {
    id: "1",
    type: "event",
    title: "New Event This Weekend",
    description: "Big Cat Photography Workshop - limited spots available",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    type: "reminder",
    title: "You have 3 unused experiences",
    description: "Don't miss out on this month's animal encounters",
    time: "1 day ago",
    read: false,
  },
  {
    id: "3",
    type: "new_benefit",
    title: "New Experience Added",
    description: "Lemur Forest Walkthrough now available for booking",
    time: "2 days ago",
    read: true,
  },
  {
    id: "4",
    type: "milestone",
    title: "Congratulations!",
    description: "You've supported $1,247 in conservation efforts this year",
    time: "3 days ago",
    read: true,
  },
];

export const monthlyData = [
  { month: "Oct", savings: 89, perks: 4 },
  { month: "Nov", savings: 142, perks: 6 },
  { month: "Dec", savings: 167, perks: 7 },
  { month: "Jan", savings: 198, perks: 8 },
  { month: "Feb", savings: 223, perks: 9 },
  { month: "Mar", savings: 428, perks: 8 },
];

export const memberStories = [
  {
    id: "1",
    name: "Michael Chen",
    image: "professional man headshot",
    story: "My kids learned so much from the conservation workshops!",
    role: "Gold Member",
  },
  {
    id: "2",
    name: "Sarah Williams",
    image: "professional woman headshot",
    story: "The behind-the-scenes tours gave us unforgettable experiences.",
    role: "Platinum Member",
  },
  {
    id: "3",
    name: "David Rodriguez",
    image: "professional man portrait",
    story: "Supporting wildlife conservation while enjoying amazing benefits!",
    role: "Gold Member",
  },
];