/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, FleetItem, ReviewItem, GalleryItem, FaqItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "srv_1",
    title: "Luxury Air Bus Services",
    description: "Premium AC and non-AC luxury tourist coaches equipped with high-end sound systems, dynamic multicolor neon LED lights, customizable air suspensions, and comfortable reclining seats.",
    iconName: "Bus",
    category: "Bus Rentals"
  },
  {
    id: "srv_2",
    title: "Tour Packages",
    description: "Crafted multi-day custom tour itineraries across Kerala, South India, and heritage hotspots with dedicated guiding assistance for absolute comfort.",
    iconName: "Compass",
    category: "Planning Services"
  },
  {
    id: "srv_3",
    title: "Houseboat Packages",
    description: "Serene stays in luxury houseboats traversing Alleppey and Kumarakom backwaters, with delicious traditional Kerala meals cooked fresh on board.",
    iconName: "Ship",
    category: "Experiential Stay"
  },
  {
    id: "srv_4",
    title: "Family Tours",
    description: "Carefully planned, relaxed-pace vacation trips featuring safe transport, kids-friendly layouts, professional guides, and exquisite family resort bookings.",
    iconName: "Users",
    category: "Vacation Types"
  },
  {
    id: "srv_5",
    title: "Pilgrimage Tours",
    description: "Stress-free devotional journeys to sacred shrines, historic temples, mosques, and churches across South India, with structured darshan and comfortable lodge arrangements.",
    iconName: "Building",
    category: "Specialized Tours"
  },
  {
    id: "srv_6",
    title: "Resort & Hotel Arrangements",
    description: "Exclusive associations with premium 3-star, 5-star, and luxury heritage resorts, offering the finest spa, pool, and dine-in amenities at Malappuram and beyond.",
    iconName: "Hotel",
    category: "Lodging"
  },
  {
    id: "srv_7",
    title: "Car Hire & Vehicle Rental",
    description: "A wide selection of elegant sedans, luxury SUVs, and spacious family cars driven by highly professional, dependable local chauffeurs.",
    iconName: "Car",
    category: "Vehicle Rentals"
  },
  {
    id: "srv_8",
    title: "Educational Tours",
    description: "Interactive and secure educational expeditions for colleges and schools, blending historical learnings and industrial visits with high-spirited student bonding.",
    iconName: "GraduationCap",
    category: "Student Specials"
  },
  {
    id: "srv_9",
    title: "Corporate Trips",
    description: "Complete team-building business getaways, including conference setups, executive luxury bus rentals, resort team bonding sessions, and leisure packages.",
    iconName: "Briefcase",
    category: "Business Planning"
  },
  {
    id: "srv_10",
    title: "Kerala Holiday Packages",
    description: "All-inclusive customizable tour packages spanning Munnar's high tea-gardens, Wayanad's valleys, Kozhikode's beaches, and Kovalam's oceans.",
    iconName: "Palmtree",
    category: "Kerala Specials"
  },
  {
    id: "srv_11",
    title: "Dinner & Event Packages",
    description: "Luxurious dinner cruises, birthday celebrations, and family function transportation packages designed with customized onboard catering and musical arrangements.",
    iconName: "Utensils",
    category: "Events"
  },
  {
    id: "srv_12",
    title: "All Inclusive Tour Packages",
    description: "Everything pre-booked for absolute peace of mind: premium AC buses, curated foods, resort suites, entry permits, and custom surprise gifts for on-trip memories.",
    iconName: "Sparkles",
    category: "All Inclusive"
  }
];

export const FLEET: FleetItem[] = [
  {
    id: "flt_1",
    name: "Lallas Super Luxury Air Bus",
    type: "Premium AC Multi-Axle Coach",
    capacity: "49+ Reclining Seats",
    description: "Our signature flagship luxury Bus featuring premium multicolor musical neon LED lighting systems, high-fidelity sound, deep-bass DJ audio controllers, complete air conditioning, and luxury pushback calf-support seats.",
    features: ["Custom Neon Night Glow", "Professional DJ Sound System", "Full Air-Conditioning (AC)", "Pushback Luxury Seats", "Charging Ports for all seats", "Dual Smart TV Monitors"],
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "flt_2",
    name: "Lallas Deluxe Executive Coach",
    type: "Comfort Tourist Air Bus",
    capacity: "35 / 41 Seats Configured",
    description: "Ideal for mid-sized luxury travels and school expeditions. Dynamic full LED setup, ultra-clean interiors, standard pushback seating, and highly spacious overhead baggage compartments.",
    features: ["Ambient LED Interior Roofs", "High Definition LCD TV", "Karaoke & Sound Setup", "Comfortable Reclining Seats", "First-Aid Ready Boarding", "Spacious Underbelly Boot"],
    imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "flt_3",
    name: "Lallas Luxury Tempo Traveller",
    type: "Premium Air-Suspended Cruise",
    capacity: "12 / 17 Reclining Seats",
    description: "Tailor-made for close-knit Family Trips, wedding guests, and pilgrimage travels. Fully air-conditioned, featuring soft leather seats, ambient overhead glows, and ample legroom.",
    features: ["Quiet Cabin Noise Isolation", "Surround Sound & LCD Screen", "Superb Air Conditioning", "Custom Adjustable Seats", "Excellent Shock Absorption", "Rear Luggage Carriage"],
    imageUrl: "https://images.unsplash.com/photo-1519074002996-a69e7ac46a42?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "flt_4",
    name: "Lallas Multi-Utility Tourist Van & SUV",
    type: "Chauffeur Drive SUV / Tourist Cruiser",
    capacity: "7 to 9 Seats Spacious Cab",
    description: "Premium elite cars and multi-purpose cruisers (Innova, Travellers) for private nuclear families, tourists, and customized corporate executive commutes across South India.",
    features: ["Luxury Leather Seating", "Elite Professional Chauffeurs", "Compact Luxury Feel", "Screaming Fast Airflow AC", "Roof Career Carriage Option", "Zero-Hassle Road Permits"],
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev_1",
    name: "Faisal Rahman",
    location: "Malappuram",
    rating: 5,
    comment: "It is the best travel team I have experienced. They surprised us with a gift at the end of our trip. The neon lighting inside the bus was insane, like walking into a celebration! Highly recommended.",
    date: "2026-04-12"
  },
  {
    id: "rev_2",
    name: "Anjali Krishna",
    location: "Perinthalmanna",
    rating: 5,
    comment: "Awesome experience. Loved the surprise gift. Thanks for the wonderful journey. All arrangements like hotels, food stops, and guide supports were flawlessly managed.",
    date: "2026-05-02"
  },
  {
    id: "rev_3",
    name: "Shihabudeen K.V.",
    location: "Down Hill, Malappuram",
    rating: 4,
    comment: "Best service and excellent travel planning. We took a pilgrimage tour with 40 family members. Safe driving, great time management, and very polite operators.",
    date: "2026-03-24"
  },
  {
    id: "rev_4",
    name: "Jerry Thomas",
    location: "Kottakkal",
    rating: 5,
    comment: "Team Lallas is one of the best travel planners in Malappuram. The luxury houseboat packages they provided in Alleppey were marvelous. Five-star hospitality!",
    date: "2026-05-18"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal_1",
    title: "Delighted family at Munnar Tea Hills",
    category: "family",
    imageUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_2",
    title: "Serene Houseboat cruise in Vembanad Lake",
    category: "houseboat",
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_3",
    title: "Pilgrimage trip to beautiful temple structures",
    category: "pilgrimage",
    imageUrl: "https://images.unsplash.com/photo-1609137144971-ce4dae4bcda1?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_4",
    title: "Infinity pool at premium partner resort",
    category: "resort",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_5",
    title: "Spectacular corporate camp group photo",
    category: "group",
    imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_6",
    title: "Night Neon styling of Lallas Luxury coach loading up",
    category: "buses",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_7",
    title: "Traditional South Indian temple pilgrimage",
    category: "pilgrimage",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_8",
    title: "Group overlooking misty hills of Vagamon",
    category: "group",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "gal_9",
    title: "Luxury private backwater villa deck",
    category: "resort",
    imageUrl: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=600"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq_1",
    question: "Is Lallas Tours a flight or hotel-only booking agency?",
    answer: "No, we are NOT a generic flight or hotel booking agency. We are a premier tourist bus operator and custom holiday tour planners based in Malappuram. We handle total end-to-end holiday experiences including our own premium tourist buses, car rentals, curated houseboat packages, hotel stays, custom pilgrimage tours, corporate outbound trips, and tailored family tours."
  },
  {
    id: "faq_2",
    question: "Do you offer customizable South India and Kerala tour packages?",
    answer: "Yes, absolutely! We specialize in tailored packages. You can customize the destination (e.g., Munnar, Wayanad, Ooty, Kodaikanal, Alleppey), duration, type of luxury bus/vehicle, choice of resort, and meal layouts. Our tour planners will build an itinerary matching your exact comfort and budget constraints."
  },
  {
    id: "faq_3",
    question: "What amenities are available on Lallas luxury tourist buses?",
    answer: "Our flagship buses are fully fitted for absolute premium travel. Amenities include advanced electronic air suspension for bumps-free riding, deep-bass professional DJ sound systems, custom multi-color neon LED dance/ambient light rigs (creating an incredible celebratory look at night), comfortable pushback recliner seats with calf rests, personal seat chargers, dual Smart TVs, and ample luggage bays."
  },
  {
    id: "faq_4",
    question: "How do we claim the 'Surprise Gift for Travelers' promised by Lallas?",
    answer: "At Lallas, we love making journeys unforgettable. Any all-inclusive group or family tour package booked with us automatically qualifies for an exciting custom surprise souvenir or gift presented either during the tour or as a warm farewell token to finalize your memories with joy!"
  },
  {
    id: "faq_5",
    question: "How can we get a free tour quote and book our travel?",
    answer: "You can submit an enquiry using our 'Enquiry Form' directly on this website. Our team will read your request details and follow up with a competitive quote via phone (+91 95448 71697) or email. You can also click the quick floating WhatsApp chat icon or Call Now trigger to connect instantly with our reservation desk in Malappuram."
  }
];
