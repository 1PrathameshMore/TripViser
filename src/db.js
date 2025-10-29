// This file serves as our mock database for the Trip Visor prototype.

// --- 1. AGENCIES ---
// Our 5 partner agencies
export const agencies = [
  {
    id: "kesari",
    name: "Kesari Tours",
    logoUrl: "https://placehold.co/100x100/E91E63/FFFFFF?text=K&font=poppins",
  },
  {
    id: "veena",
    name: "Veena World",
    logoUrl: "https://placehold.co/100x100/3F51B5/FFFFFF?text=V&font=poppins",
  },
  {
    id: "thomascook",
    name: "Thomas Cook",
    logoUrl: "https://placehold.co/100x100/FFC107/FFFFFF?text=T&font=poppins",
  },
  {
    id: "thrill",
    name: "Thrillophilia",
    logoUrl: "https://placehold.co/100x100/4CAF50/FFFFFF?text=Th&font=poppins",
  },
  {
    id: "mmt",
    name: "MMT Escapes",
    logoUrl: "https://placehold.co/100x100/00BCD4/FFFFFF?text=M&font=poppins",
  },
];

// --- 2. TRIPS ---
// Our master list of trips.
export const trips = [
  // Kesari Tours (Family, Culture)
  {
    id: "kesari_001",
    agencyId: "kesari",
    agencyName: "Kesari Tours",
    agencyLogoUrl: "https://placehold.co/100x100/E91E63/FFFFFF?text=K&font=poppins",
    title: "Rajasthan Royal Family Tour",
    location: "Jaipur, India",
    durationDays: 7,
    price: 1500,
    rating: 4.7,
    numberOfRatings: 1240,
    description: "Experience the royal heritage of Rajasthan. A perfect trip for the whole family.",
    keywords: ["Family", "Relaxing", "Culture", "India", "Royal"],
    isAuthentic: true,
    customizationLevel: "medium",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-people-walking-on-the-street-in-front-of-a-historical-50569-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/E91E63/FFFFFF?text=Jaipur+Video&font=poppins",
      },
      {
        type: "image",
        url: "https://placehold.co/400x600/E91E63/FFFFFF?text=Hawa+Mahal&font=poppins",
      },
    ],
  },
  {
    id: "kesari_002",
    agencyId: "kesari",
    agencyName: "Kesari Tours",
    agencyLogoUrl: "https://placehold.co/100x100/E91E63/FFFFFF?text=K&font=poppins",
    title: "Kerala Backwaters Escape",
    location: "Kochi, India",
    durationDays: 6,
    price: 1300,
    rating: 4.8,
    numberOfRatings: 1850,
    description: "Relax on a houseboat and enjoy the serene backwaters of Kerala.",
    keywords: ["Family", "Relaxing", "Nature", "Boat", "India"],
    isAuthentic: true,
    customizationLevel: "low",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/E91E63/FFFFFF?text=Kerala+Backwaters&font=poppins",
      },
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-going-down-a-river-in-a-small-boat-in-the-middle-of-a-40615-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/E91E63/FFFFFF?text=Kerala+Video&font=poppins",
      },
    ],
  },
  {
    id: "kesari_003",
    agencyId: "kesari",
    agencyName: "Kesari Tours",
    agencyLogoUrl: "https://placehold.co/100x100/E91E63/FFFFFF?text=K&font=poppins",
    title: "Spiritual Varanasi",
    location: "Varanasi, India",
    durationDays: 4,
    price: 800,
    rating: 4.6,
    numberOfRatings: 730,
    description: "Witness the ancient rituals and spiritual energy of the Ghats.",
    keywords: ["Culture", "Spiritual", "India", "City"],
    isAuthentic: true,
    customizationLevel: "low",
    media: [
       {
        type: "image",
        url: "https://placehold.co/400x600/E91E63/FFFFFF?text=Varanasi+Ghats&font=poppins",
      },
    ]
  },
  // Veena World (Group Tours, Europe/Asia)
  {
    id: "veena_001",
    agencyId: "veena",
    agencyName: "Veena World",
    agencyLogoUrl: "https://placehold.co/100x100/3F51B5/FFFFFF?text=V&font=poppins",
    title: "Spectacular Switzerland (Group)",
    location: "Zurich, Switzerland",
    durationDays: 8,
    price: 3500,
    rating: 4.9,
    numberOfRatings: 2100,
    description: "Join our popular group tour to see the best of the Swiss Alps.",
    keywords: ["Group Tour", "Nature", "Europe", "Mountains", "Luxury"],
    isAuthentic: false, // Stock photo
    customizationLevel: "low",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/3F51B5/FFFFFF?text=Swiss+Alps+(Stock)&font=poppins",
      },
    ],
  },
  {
    id: "veena_002",
    agencyId: "veena",
    agencyName: "Veena World",
    agencyLogoUrl: "https://placehold.co/100x100/3F51B5/FFFFFF?text=V&font=poppins",
    title: "Highlights of Japan",
    location: "Tokyo, Japan",
    durationDays: 10,
    price: 4200,
    rating: 4.8,
    numberOfRatings: 1150,
    description: "From neon cities to ancient temples, see it all.",
    keywords: ["Group Tour", "Culture", "City", "Asia", "Modern"],
    isAuthentic: true,
    customizationLevel: "medium",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-japan-street-in-the-rain-50410-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/3F51B5/FFFFFF?text=Tokyo+Video&font=poppins",
      },
      {
        type: "image",
        url: "https://placehold.co/400x600/3F51B5/FFFFFF?text=Kyoto+Temple&font=poppins",
      },
    ],
  },
  {
    id: "veena_003",
    agencyId: "veena",
    agencyName: "Veena World",
    agencyLogoUrl: "https://placehold.co/100x100/3F51B5/FFFFFF?text=V&font=poppins",
    title: "Enchanting Kashmir Group Tour",
    location: "Srinagar, India",
    durationDays: 7,
    price: 1350,
    rating: 4.7,
    numberOfRatings: 980,
    description: "A comprehensive group tour covering Srinagar, Gulmarg, and Pahalgam.",
    keywords: ["Group Tour", "Nature", "India", "Family", "Mountains"],
    isAuthentic: true,
    customizationLevel: "low",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/3F51B5/FFFFFF?text=Kashmir+Valley&font=poppins",
      },
    ],
  },
  // Thomas Cook (Luxury, International)
  {
    id: "thomascook_001",
    agencyId: "thomascook",
    agencyName: "Thomas Cook",
    agencyLogoUrl: "https://placehold.co/100x100/FFC107/FFFFFF?text=T&font=poppins",
    title: "Parisian Romance Getaway",
    location: "Paris, France",
    durationDays: 5,
    price: 3200,
    rating: 4.8,
    numberOfRatings: 950,
    description: "A luxury, customizable trip for two in the city of lights.",
    keywords: ["Romantic", "Luxury", "City", "Culture", "Europe"],
    isAuthentic: false, // Stock photo
    customizationLevel: "high",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/FFC107/FFFFFF?text=Eiffel+Tower+(Stock)&font=poppins",
      },
      {
        type: "image",
        url: "https://placehold.co/400x600/FFC107/FFFFFF?text=Louvre+Museum&font=poppins",
      },
    ],
  },
  {
    id: "thomascook_002",
    agencyId: "thomascook",
    agencyName: "Thomas Cook",
    agencyLogoUrl: "https://placehold.co/100x100/FFC107/FFFFFF?text=T&font=poppins",
    title: "Luxury Dubai Escape",
    location: "Dubai, UAE",
    durationDays: 6,
    price: 3800,
    rating: 4.9,
    numberOfRatings: 1300,
    description: "Experience the pinnacle of luxury, from desert safaris to high-end shopping.",
    keywords: ["Luxury", "City", "Desert", "Modern", "Shopping"],
    isAuthentic: true,
    customizationLevel: "high",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-luxurious-property-with-a-pool-in-dubai-50660-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/FFC107/FFFFFF?text=Dubai+Video&font=poppins",
      },
    ],
  },
  {
    id: "thomascook_003",
    agencyId: "thomascook",
    agencyName: "Thomas Cook",
    agencyLogoUrl: "https://placehold.co/100x100/FFC107/FFFFFF?text=T&font=poppins",
    title: "Italian Renaissance",
    location: "Rome, Italy",
    durationDays: 9,
    price: 4500,
    rating: 4.7,
    numberOfRatings: 820,
    description: "A private, customizable tour of Rome, Florence, and Venice.",
    keywords: ["Culture", "Romantic", "Luxury", "Europe", "City"],
    isAuthentic: true,
    customizationLevel: "high",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/FFC107/FFFFFF?text=Colosseum+Rome&font=poppins",
      },
    ],
  },
  // Thrillophilia (Adventure, Budget)
  {
    id: "thrill_001",
    agencyId: "thrill",
    agencyName: "Thrillophilia",
    agencyLogoUrl: "https://placehold.co/100x100/4CAF50/FFFFFF?text=Th&font=poppins",
    title: "Leh-Ladakh Bike Expedition",
    location: "Leh, India",
    durationDays: 10,
    price: 900,
    rating: 4.9,
    numberOfRatings: 2500,
    description: "The ultimate road trip for bikers. Breathtaking views and thrilling roads.",
    keywords: ["Adventure", "Trekking", "Budget", "Group Tour", "India", "Mountains"],
    isAuthentic: true,
    customizationLevel: "medium",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-man-on-a-motorcycle-on-a-mountain-road-40582-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/4CAF50/FFFFFF?text=Ladakh+Video&font=poppins",
      },
      {
        type: "image",
        url: "https://placehold.co/400x600/4CAF50/FFFFFF?text=Pangong+Lake&font=poppins",
      },
    ],
  },
  {
    id: "thrill_002",
    agencyId: "thrill",
    agencyName: "Thrillophilia",
    agencyLogoUrl: "https://placehold.co/100x100/4CAF50/FFFFFF?text=Th&font=poppins",
    title: "Rishikesh River Rafting",
    location: "Rishikesh, India",
    durationDays: 3,
    price: 250,
    rating: 4.6,
    numberOfRatings: 3100,
    description: "A budget-friendly weekend of adventure, rafting, and camping.",
    keywords: ["Adventure", "Budget", "Nature", "India", "Group Tour"],
    isAuthentic: true,
    customizationLevel: "low",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-group-of-friends-rafting-in-a-river-40400-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/4CAF50/FFFFFF?text=Rafting+Video&font=poppins",
      },
    ],
  },
  {
    id: "thrill_003",
    agencyId: "thrill",
    agencyName: "Thrillophilia",
    agencyLogoUrl: "https://placehold.co/100x100/4CAF50/FFFFFF?text=Th&font=poppins",
    title: "Everest Base Camp Trek",
    location: "Kathmandu, Nepal",
    durationDays: 14,
    price: 1800,
    rating: 4.8,
    numberOfRatings: 1900,
    description: "A challenging and rewarding trek to the base of the world's highest peak.",
    keywords: ["Adventure", "Trekking", "Mountains", "Nature", "Asia"],
    isAuthentic: true,
    customizationLevel: "low",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/4CAF50/FFFFFF?text=Everest+Base+Camp&font=poppins",
      },
    ],
  },
  {
    id: "thrill_004",
    agencyId: "thrill",
    agencyName: "Thrillophilia",
    agencyLogoUrl: "https://placehold.co/100x100/4CAF50/FFFFFF?text=Th&font=poppins",
    title: "Andaman Scuba Diving",
    location: "Andaman, India",
    durationDays: 7,
    price: 1100,
    rating: 4.7,
    numberOfRatings: 1400,
    description: "Explore the vibrant coral reefs and marine life of the Andaman Islands.",
    keywords: ["Adventure", "Beach", "Nature", "India", "Boat"],
    isAuthentic: true,
    customizationLevel: "medium",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-a-diver-swimming-around-a-coral-reef-40118-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/4CAF50/FFFFFF?text=Scuba+Video&font=poppins",
      },
    ],
  },
  // MMT Escapes (Modern, Quick Getaways)
  {
    id: "mmt_001",
    agencyId: "mmt",
    agencyName: "MMT Escapes",
    agencyLogoUrl: "https://placehold.co/100x100/00BCD4/FFFFFF?text=M&font=poppins",
    title: "Goa Weekend Getaway",
    location: "Goa, India",
    durationDays: 3,
    price: 300,
    rating: 4.4,
    numberOfRatings: 3500,
    description: "Sun, sand, and sea. The perfect quick escape.",
    keywords: ["Beach", "Party", "Budget", "Relaxing", "India"],
    isAuthentic: false, // Stock photo
    customizationLevel: "medium",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/00BCD4/FFFFFF?text=Goa+Beach+(Stock)&font=poppins",
      },
    ],
  },
  {
    id: "mmt_002",
    agencyId: "mmt",
    agencyName: "MMT Escapes",
    agencyLogoUrl: "https://placehold.co/100x100/00BCD4/FFFFFF?text=M&font=poppins",
    title: "Singapore City Break",
    location: "Singapore",
    durationDays: 4,
    price: 1200,
    rating: 4.6,
    numberOfRatings: 2800,
    description: "Explore the modern marvels of Singapore, from Gardens by the Bay to street food.",
    keywords: ["City", "Modern", "Family", "Shopping", "Asia"],
    isAuthentic: true,
    customizationLevel: "high",
    media: [
      {
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-people-walking-around-the-gardens-by-the-bay-in-50562-large.mp4",
        thumbnailUrl: "https://placehold.co/400x600/00BCD4/FFFFFF?text=Singapore+Video&font=poppins",
      },
    ],
  },
   {
    id: "mmt_003",
    agencyId: "mmt",
    agencyName: "MMT Escapes",
    agencyLogoUrl: "https://placehold.co/100x100/00BCD4/FFFFFF?text=M&font=poppins",
    title: "Romantic Paris Escape",
    location: "Paris, France",
    durationDays: 4,
    price: 2800,
    rating: 4.7,
    numberOfRatings: 1100,
    description: "A quick, romantic trip to the city of lights, flights + hotel included.",
    keywords: ["Romantic", "City", "Culture", "Europe"],
    isAuthentic: true,
    customizationLevel: "medium",
    media: [
      {
        type: "image",
        url: "https://placehold.co/400x600/00BCD4/FFFFFF?text=Paris+Cafe&font=poppins",
      },
    ],
  },
];

// --- 3. MOCK USERS ---
export const mockUsers = [
  {
    id: "user_123",
    name: "Priya Sharma",
    // Priya likes Adventure & Relaxing trips
    pastBookingIds: ["booking_001", "booking_002"],
    savedTripIds: ["veena_002", "thomascook_003"],
  },
  {
    id: "user_456",
    name: "Rohan Gupta",
    // Rohan likes Luxury & Romantic trips
    pastBookingIds: ["booking_003", "booking_004"],
    savedTripIds: ["thomascook_002"],
  },
  {
    id: "user_789",
    name: "Aanya Singh",
    // Aanya likes Group Tours & Culture
    pastBookingIds: ["booking_005", "booking_006"],
    savedTripIds: ["kesari_001", "veena_002"],
  },
  {
    id: "user_101",
    name: "Vikram Reddy",
    // Vikram likes Budget & Adventure
    pastBookingIds: ["booking_007", "booking_008"],
    savedTripIds: ["thrill_003"],
  },
  {
    id: "user_112",
    name: "Arjun Mehta",
    // Arjun likes Family & Nature trips
    pastBookingIds: ["booking_009", "booking_010"],
    savedTripIds: [],
  },
  {
    id: "user_999",
    name: "Sana Khan",
    // Sana is our "New Explorer" persona
    pastBookingIds: [], // No past history
    savedTripIds: ["mmt_002"], // Has one saved item
  },

  {
    id: "user_999",
    name: "Ashwin Ambhore",
    // Ashwin is our "New Explorer" persona
    pastBookingIds: [], // No past history
    savedTripIds: [], // Has one saved item
  },
];

// --- 4. MOCK BOOKING HISTORY ---

export const mockBookingHistory = [
  // Priya's bookings
  {
    bookingId: "booking_001",
    userId: "user_123",
    tripId: "thrill_001", // Leh-Ladakh Bike Expedition
    agencyId: "thrill",
    bookingDate: "2023-08-15",
  },
  {
    bookingId: "booking_002",
    userId: "user_123",
    tripId: "kesari_002", // Kerala Backwaters Escape
    agencyId: "kesari",
    bookingDate: "2022-12-20",
  },
  // Rohan's bookings
  {
    bookingId: "booking_003",
    userId: "user_456",
    tripId: "thomascook_001", // Parisian Romance Getaway
    agencyId: "thomascook",
    bookingDate: "2023-06-10",
  },
  {
    bookingId: "booking_004",
    userId: "user_456",
    tripId: "mmt_003", // Romantic Paris Escape
    agencyId: "mmt",
    bookingDate: "2022-09-05",
  },
  // Aanya's bookings
  {
    bookingId: "booking_005",
    userId: "user_789",
    tripId: "veena_002", // Highlights of Japan
    agencyId: "veena",
    bookingDate: "2023-04-01",
  },
  {
    bookingId: "booking_006",
    userId: "user_789",
    tripId: "kesari_003", // Spiritual Varanasi
    agencyId: "kesari",
    bookingDate: "2022-11-11",
  },
  // Vikram's bookings
  {
    bookingId: "booking_007",
    userId: "user_101",
    tripId: "thrill_002", // Rishikesh River Rafting
    agencyId: "thrill",
    bookingDate: "2023-05-20",
  },
  {
    bookingId: "booking_008",
    userId: "user_101",
    tripId: "mmt_001", // Goa Weekend Getaway
    agencyId: "mmt",
    bookingDate: "2023-01-15",
  },
  // Arjun's bookings
  {
    bookingId: "booking_009",
    userId: "user_112",
    tripId: "kesari_001", // Rajasthan Royal Family Tour
    agencyId: "kesari",
    bookingDate: "2023-02-14",
  },
  {
    bookingId: "booking_010",
    userId: "user_112",
    tripId: "veena_003", // Enchanting Kashmir Group Tour
    agencyId: "veena",
    bookingDate: "2022-07-30",
  },
];

