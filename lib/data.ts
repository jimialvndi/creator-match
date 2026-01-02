export interface Influencer {
  id: string
  name: string
  niche: string
  followers: string
  rating: number
  reviews: number
  priceStart: string
  avatar: string
  bio: string
  matchScore?: number
  tags: string[]
}

export interface VideoClass {
  id: string
  title: string
  instructor: string
  instructorAvatar: string
  thumbnail: string
  rating: number
  views: number
  duration: string
  isMemberOnly: boolean
  category: string
}

export const influencers: Influencer[] = [
  {
    id: "1",
    name: "Rina Kusuma",
    niche: "Food & Beverage",
    followers: "500K",
    rating: 4.9,
    reviews: 127,
    priceStart: "Rp 1.500.000",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
    bio: "Food blogger specializing in Indonesian cuisine and restaurant reviews",
    tags: ["Kuliner", "Food & Beverage", "Restaurant Reviews"],
  },
  {
    id: "2",
    name: "Budi Santoso",
    niche: "Fashion & Lifestyle",
    followers: "750K",
    rating: 4.8,
    reviews: 203,
    priceStart: "Rp 2.000.000",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
    bio: "Fashion influencer helping brands reach modern Indonesian youth",
    tags: ["Fashion", "Lifestyle", "Brand Collaborations"],
  },
  {
    id: "3",
    name: "Dina Permata",
    niche: "Beauty & Skincare",
    followers: "1.2M",
    rating: 5.0,
    reviews: 456,
    priceStart: "Rp 3.500.000",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
    bio: "Beauty expert specializing in skincare routines and makeup tutorials",
    tags: ["Beauty", "Skincare", "Makeup"],
  },
  {
    id: "4",
    name: "Ahmad Rizki",
    niche: "Technology & Gadgets",
    followers: "650K",
    rating: 4.7,
    reviews: 189,
    priceStart: "Rp 1.800.000",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
    bio: "Tech reviewer covering latest gadgets and digital trends",
    tags: ["Technology", "Gadgets", "Reviews"],
  },
  {
    id: "5",
    name: "Siti Nurhaliza",
    niche: "Health & Wellness",
    followers: "420K",
    rating: 4.9,
    reviews: 145,
    priceStart: "Rp 1.200.000",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop",
    bio: "Certified fitness instructor and wellness advocate",
    tags: ["Health", "Fitness", "Wellness"],
  },
  {
    id: "6",
    name: "Arief Wibowo",
    niche: "Business & Finance",
    followers: "380K",
    rating: 4.8,
    reviews: 98,
    priceStart: "Rp 2.500.000",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop",
    bio: "Business consultant helping SMEs grow through digital marketing",
    tags: ["Business", "Finance", "Consulting", "Jasa"],
  },
]

export const videoClasses: VideoClass[] = [
  {
    id: "1",
    title: "Mastering TikTok Algorithm 2024",
    instructor: "Rina Kusuma",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=225&fit=crop",
    rating: 5.0,
    views: 1200,
    duration: "1h 45m",
    isMemberOnly: true,
    category: "Social Media Marketing",
  },
  {
    id: "2",
    title: "Instagram Reels Content Strategy",
    instructor: "Budi Santoso",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop",
    rating: 4.9,
    views: 856,
    duration: "2h 10m",
    isMemberOnly: true,
    category: "Content Creation",
  },
  {
    id: "3",
    title: "Building Your Personal Brand",
    instructor: "Dina Permata",
    instructorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop",
    rating: 5.0,
    views: 2340,
    duration: "1h 30m",
    isMemberOnly: true,
    category: "Personal Branding",
  },
  {
    id: "4",
    title: "Video Editing for Beginners",
    instructor: "Ahmad Rizki",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop",
    rating: 4.8,
    views: 1567,
    duration: "3h 00m",
    isMemberOnly: false,
    category: "Video Production",
  },
  {
    id: "5",
    title: "Content Calendar Planning",
    instructor: "Siti Nurhaliza",
    instructorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=225&fit=crop",
    rating: 4.9,
    views: 945,
    duration: "1h 15m",
    isMemberOnly: true,
    category: "Content Strategy",
  },
  {
    id: "6",
    title: "Monetization Strategies for Creators",
    instructor: "Arief Wibowo",
    instructorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
    rating: 5.0,
    views: 1890,
    duration: "2h 30m",
    isMemberOnly: true,
    category: "Business Strategy",
  },
]

export function getMatchedInfluencers(businessNiche?: string): Influencer[] {
  if (!businessNiche) return influencers

  // Calculate match scores based on business niche
  return influencers
    .map((influencer) => {
      let matchScore = 70 // Base score

      if (businessNiche.toLowerCase().includes("kuliner") || businessNiche.toLowerCase().includes("food")) {
        if (influencer.niche.includes("Food")) matchScore = 98
      } else if (businessNiche.toLowerCase().includes("fashion")) {
        if (influencer.niche.includes("Fashion")) matchScore = 98
      } else if (businessNiche.toLowerCase().includes("beauty") || businessNiche.toLowerCase().includes("kecantikan")) {
        if (influencer.niche.includes("Beauty")) matchScore = 98
      } else if (businessNiche.toLowerCase().includes("teknologi") || businessNiche.toLowerCase().includes("tech")) {
        if (influencer.niche.includes("Technology")) matchScore = 98
      } else if (businessNiche.toLowerCase().includes("kesehatan") || businessNiche.toLowerCase().includes("health")) {
        if (influencer.niche.includes("Health")) matchScore = 98
      } else if (businessNiche.toLowerCase().includes("jasa") || businessNiche.toLowerCase().includes("business")) {
        if (influencer.niche.includes("Business")) matchScore = 98
      }

      return { ...influencer, matchScore }
    })
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
}
