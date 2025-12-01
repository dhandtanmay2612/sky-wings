export interface Destination {
  id: number;
  name: string;
  image: string;
  price: number;
  rating: number;
  travelers: string;
  featured: boolean;
  description: string;
  // Detailed info for detail page
  country: string;
  continent: string;
  duration: string;
  bestTime: string;
  images: string[];
  overview: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    activities: string[];
    mealPlan: string;
  }[];
  tips: string[];
}

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Paris, France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
    price: 45000,
    rating: 4.9,
    travelers: "15K",
    featured: true,
    description: "City of lights and romance",
    country: "France",
    continent: "Europe",
    duration: "7 days, 6 nights",
    bestTime: "April - October",
    images: [
      "https://i.insider.com/649b13386eb0a800194d589a?width=700",
      "https://www.now-health.com/media/2203/france.jpg",
      "https://media.agentaprd.com/sites/97/PARIS_10_00010_La-Marine_Quai-de-Valmy.webp"
    ],
    overview: "Experience the magic of Paris, the city of love and lights. From iconic landmarks to charming cobblestone streets, immerse yourself in French culture, world-class cuisine, and timeless elegance.",
    highlights: [
      "Eiffel Tower visit with skip-the-line access",
      "Seine River cruise at sunset",
      "Louvre Museum private tour",
      "Montmartre district exploration",
      "Gourmet French dining experiences"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Eiffel Tower",
        activities: ["Airport pickup", "Hotel check-in", "Evening Eiffel Tower visit"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "The Louvre & Latin Quarter",
        activities: ["Louvre Museum", "Notre-Dame Cathedral", "Latin Quarter walk"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 3,
        title: "Versailles Day Trip",
        activities: ["Palace of Versailles tour", "Gardens exploration", "Return to Paris"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 4,
        title: "Montmartre & Art",
        activities: ["Sacre-Coeur Basilica", "Montmartre artists' quarter", "Evening cabaret show"],
        mealPlan: "Breakfast & Dinner"
      }
    ],
    tips: [
      "Learn basic French phrases - locals appreciate the effort",
      "Wear comfortable walking shoes - you'll walk a lot!",
      "Try the local markets for fresh produce",
      "Use the Metro system for efficient travel",
      "Book museum tickets in advance to avoid queues"
    ]
  },
  {
    id: 2,
    name: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop",
    price: 68000,
    rating: 4.8,
    travelers: "12K",
    featured: true,
    description: "Modern meets traditional",
    country: "Japan",
    continent: "Asia",
    duration: "8 days, 7 nights",
    bestTime: "March - May, September - November",
    images: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/84/4b/d7/caption.jpg?w=1200&h=700&s=1&cx=994&cy=946&chk=v1_6a1bd939ce726b103997",
      "https://beunsettled.co/wp-content/uploads/2020/01/agathe-marty-2cdvYh6ULCs-unsplash-scaled.jpg",
      "https://article-image.travel.navitime.jp/img/NTJtrv0003-en/NTJtrv0003_en_main.jpg"
    ],
    overview: "Discover Tokyo's perfect blend of cutting-edge technology and ancient traditions. From bustling Shibuya Crossing to serene temples, experience the unique Japanese culture, incredible cuisine, and futuristic urban landscapes.",
    highlights: [
      "Shibuya Crossing experience",
      "Traditional sushi-making class",
      "Senso-ji Temple visit",
      "Cherry blossom viewing (seasonal)",
      "Tokyo Skytree observation deck"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Harajuku",
        activities: ["Airport transfer", "Hotel check-in", "Harajuku district", "Takeshita Street"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "Shinjuku & Robot Restaurant",
        activities: ["Tokyo Metropolitan Government Building", "Golden Gai", "Robot Restaurant show"],
        mealPlan: "Breakfast & Dinner"
      },
      {
        day: 3,
        title: "Shibuya & Shibuya Sky",
        activities: ["Shibuya Crossing", "Meiji Shrine", "Shibuya Sky observation"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 4,
        title: "Senso-ji & Akihabara",
        activities: ["Asakusa district", "Senso-ji Temple", "Akihabara electronics district"],
        mealPlan: "Breakfast"
      }
    ],
    tips: [
      "Carry cash - many places don't accept cards",
      "Remove shoes when entering homes and some restaurants",
      "Bow when greeting - it's a sign of respect",
      "Try convenience store food - it's surprisingly good!",
      "Use IC cards for public transport convenience"
    ]
  },
  {
    id: 3,
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    price: 52000,
    rating: 4.9,
    travelers: "18K",
    featured: false,
    description: "Tropical paradise awaits",
    country: "Indonesia",
    continent: "Asia",
    duration: "6 days, 5 nights",
    bestTime: "April - October",
    images: [
      "https://etimg.etb2bimg.com/photo/115997634.cms",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCLdweUUHPY7PKsSRg9ZJWr7V4EXly5Qe1TA&s",
      "https://media.cntravellerme.com/photos/64e73087238bdd124237b565/1:1/w_4016,h_4016,c_limit/GettyImages-1145042281.jpeg"
    ],
    overview: "Escape to tropical paradise in Bali, where pristine beaches, lush rice terraces, and ancient temples await. Experience the island's rich culture, world-class surfing, and breathtaking natural beauty.",
    highlights: [
      "Ubud rice terrace trekking",
      "Tanah Lot Temple sunset visit",
      "Waterfall swimming and photography",
      "Balinese cooking class",
      "Beach club luxury experience"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Ubud",
        activities: ["Airport pickup", "Hotel check-in in Ubud", "Evening temple visit"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "Rice Terraces & Volcano",
        activities: ["Tegalalang Rice Terrace", "Tegenungan Waterfall", "Mount Batur view"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 3,
        title: "Monkey Forest & Art",
        activities: ["Sacred Monkey Forest", "Traditional art village", "Balinese dance performance"],
        mealPlan: "Breakfast & Dinner"
      },
      {
        day: 4,
        title: "Beach Day & Tanah Lot",
        activities: ["Beach activities", "Sunset at Tanah Lot Temple"],
        mealPlan: "Breakfast"
      }
    ],
    tips: [
      "Dress modestly when visiting temples - cover shoulders and knees",
      "Bargain at markets - it's expected and part of the culture",
      "Stay hydrated - the humidity can be intense",
      "Try local street food from busy stalls",
      "Learn to say 'thank you' in Balinese - 'Terima kasih'"
    ]
  },
  {
    id: 4,
    name: "New York, USA",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&auto=format&fit=crop",
    price: 38000,
    rating: 4.7,
    travelers: "20K",
    featured: false,
    description: "The city that never sleeps",
    country: "United States",
    continent: "North America",
    duration: "6 days, 5 nights",
    bestTime: "April - June, September - November",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/1200px-New_york_times_square-terabass.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/1200px-New_york_times_square-terabass.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl5b2YvmqOtGDJWe3LqqFQ1g-_EyUqrGGxmA&s"
    ],
    overview: "Experience the energy and excitement of New York City, where iconic landmarks, world-class entertainment, and diverse cultures come together. From Central Park to Broadway, discover why it's called the greatest city in the world.",
    highlights: [
      "Statue of Liberty and Ellis Island tour",
      "Broadway show experience",
      "Central Park exploration",
      "Empire State Building observation deck",
      "Brooklyn Bridge walk and food tour"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Times Square",
        activities: ["Airport transfer", "Hotel check-in", "Times Square exploration", "Broadway show"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "Manhattan Sightseeing",
        activities: ["Statue of Liberty ferry", "Financial District", "Wall Street", "One World Trade Center"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 3,
        title: "Museums & Culture",
        activities: ["MET or MOMA", "Central Park", "Lincoln Center"],
        mealPlan: "Breakfast"
      },
      {
        day: 4,
        title: "Brooklyn & Food Tour",
        activities: ["Brooklyn Bridge walk", "Williamsburg food tour", "DUMBO district"],
        mealPlan: "Breakfast & Lunch"
      }
    ],
    tips: [
      "Download a good transit app for subway navigation",
      "Walk whenever possible - it's the best way to see the city",
      "Book Broadway tickets in advance for better prices",
      "Try street food - NYC has some of the best!",
      "Tipping is standard (15-20% at restaurants)"
    ]
  },
  {
    id: 5,
    name: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
    price: 60000,
    rating: 4.8,
    travelers: "14K",
    featured: true,
    description: "Luxury and innovation",
    country: "United Arab Emirates",
    continent: "Asia",
    duration: "5 days, 4 nights",
    bestTime: "November - March",
    images: [
      "https://deih43ym53wif.cloudfront.net/dubai-palm-jumeirah-island-shutterstock_1291548640.jpg_3ab124c2b9.jpg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/27/fc/84/super-thrills-await-our.jpg?w=900&h=500&s=1",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/6e/e5/bd.jpg"
    ],
    overview: "Experience Dubai's luxury and innovation, where ultra-modern architecture meets traditional Arabian culture. From the world's tallest building to pristine beaches and desert adventures, discover a city that truly never stops surprising.",
    highlights: [
      "Burj Khalifa observation deck",
      "Desert safari with camel ride",
      "Luxury shopping at Dubai Mall",
      "Traditional Dubai Creek experience",
      "Palm Jumeirah and Atlantis exploration"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Burj Khalifa",
        activities: ["Airport transfer", "Hotel check-in", "Burj Khalifa visit", "Dubai Fountain show"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "Dubai Mall & Heritage",
        activities: ["Dubai Mall shopping", "Aquarium visit", "Dubai Creek", "Gold and Spice Souk"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 3,
        title: "Desert Safari Adventure",
        activities: ["Dune bashing", "Camel riding", "Desert camp", "Traditional dinner and show"],
        mealPlan: "Breakfast & Dinner"
      },
      {
        day: 4,
        title: "Palm Jumeirah",
        activities: ["Monorail to Palm", "Atlantis Aquaventure", "Beach relaxation"],
        mealPlan: "Breakfast"
      }
    ],
    tips: [
      "Dress modestly when visiting cultural sites",
      "The desert gets cold at night - bring layers",
      "Dubai is tax-free - great for shopping",
      "Stay hydrated - it's very hot and dry",
      "Visit in winter (Nov-Mar) for best weather"
    ]
  },
  {
    id: 6,
    name: "Santorini, Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop",
    price: 49000,
    rating: 4.9,
    travelers: "10K",
    featured: false,
    description: "Stunning Aegean views",
    country: "Greece",
    continent: "Europe",
    duration: "5 days, 4 nights",
    bestTime: "April - October",
    images: [
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop",
      "https://www.kayak.co.in/rimg/dimg/92/ea/0acbfc69-freereg-2000477-54563df6.jpg?width=400&height=300&xhint=2645&yhint=1728&crop=true",
      "https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/santorini-jtr/soc2-pyrgos-village-and-fira-town-with-wine-tasting/stock-photo-fira-town-volcano-sea-santorini_149799614.jpg?w=1440",
      "https://santorinidave.com/wp-content/uploads/2023/02/santorini-bar-tropical-exterior.jpeg"
    ],
    overview: "Discover the breathtaking beauty of Santorini, with its iconic white-washed buildings, stunning sunsets, and crystal-clear Aegean waters. Experience Greek hospitality, delicious cuisine, and the romantic atmosphere of this volcanic island paradise.",
    highlights: [
      "Oia village sunset views",
      "Wine tasting tour in traditional vineyards",
      "Red and Black sand beaches",
      "Ancient Akrotiri archaeological site",
      "Volcano hike and hot springs"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Fira",
        activities: ["Airport pickup", "Hotel check-in in Oia", "Walk through Fira", "Sunset dinner"],
        mealPlan: "Dinner"
      },
      {
        day: 2,
        title: "Wine Tasting Tour",
        activities: ["Santorini Wine Museum", "Visit 3 traditional wineries", "Traditional Greek lunch"],
        mealPlan: "Breakfast & Lunch"
      },
      {
        day: 3,
        title: "Beaches & Archaeology",
        activities: ["Red Beach", "Ancient Akrotiri", "Perissa Black Beach"],
        mealPlan: "Breakfast"
      },
      {
        day: 4,
        title: "Volcano & Hot Springs",
        activities: ["Boat trip to volcano", "Hike the volcanic island", "Swim in hot springs", "Oia sunset"],
        mealPlan: "Breakfast"
      }
    ],
    tips: [
      "Wear comfortable shoes for cobblestone streets",
      "Sunset viewing is a must - arrive early to Oia",
      "Try local wines - Santorini has unique grapes",
      "The caldera views are incredible",
      "Cash is needed at many smaller establishments"
    ]
  }
];

