import { media } from "./media";
import type { Activity, Article, Cruise, UmrahOption } from "./types";

/** SAMPLE activities, cruises and Umrah options. All prices are illustrative. */
const safariIncluded = ["Hotel pickup and drop-off in a shared 4x4", "Dune drive with an experienced driver", "Camel ride and camp entertainment", "Buffet dinner, soft drinks and water"];
const safariNotIncluded = ["Quad biking and other optional extras", "Tips and personal purchases"];
const safariKnow = ["Not suitable during pregnancy or for those with back conditions", "Wear comfortable clothes and closed shoes", "Times may vary by season"];

export const activities: Activity[] = [
  {
    slug: "dubai-red-dune-safari", name: "Dubai Red Dune Safari", emirate: "Dubai", category: "Desert Safari",
    duration: "About 6 hours", price: 3799, wasPrice: 4499, unit: "Person", badge: "Best Seller", image: media.safariSuv,
    features: ["4x4 Pickup", "Dune Drive", "Camel Ride"],
    summary: "An evening of dune driving, sunset photos and a desert camp dinner, a classic first UAE experience.",
    included: safariIncluded, notIncluded: safariNotIncluded, know: safariKnow,
  },
  {
    slug: "abu-dhabi-desert-evening", name: "Abu Dhabi Desert Evening", emirate: "Abu Dhabi", category: "Desert Safari",
    duration: "About 6 hours", price: 4799, wasPrice: 5999, unit: "Person", badge: "Fast Track", image: media.safariDune,
    features: ["4x4 Pickup", "Dune Drive", "BBQ Dinner"],
    summary: "Golden Abu Dhabi dunes with a relaxed camp evening under the stars.",
    included: safariIncluded, notIncluded: safariNotIncluded, know: safariKnow,
  },
  {
    slug: "sharjah-camel-trail-safari", name: "Sharjah Camel Trail Safari", emirate: "Sharjah", category: "Desert Safari",
    duration: "About 5 hours", price: 4099, wasPrice: 4599, unit: "Person", badge: "Desert Escape", image: media.camels,
    features: ["4x4 Pickup", "Camel Trek", "Dinner"],
    summary: "A gentler desert outing with extra time on camelback through the Sharjah dunes.",
    included: safariIncluded, notIncluded: safariNotIncluded, know: safariKnow,
  },
  {
    slug: "ras-al-khaimah-desert-convoy", name: "RAK Desert Convoy", emirate: "Ras Al Khaimah", category: "Desert Safari",
    duration: "About 5 hours", price: 3999, wasPrice: 4499, unit: "Person", badge: "Adventure", image: media.safariConvoy,
    features: ["4x4 Pickup", "Dune Drive", "Camel Ride"],
    summary: "Quieter dunes and mountain views in the northern emirates.",
    included: safariIncluded, notIncluded: safariNotIncluded, know: safariKnow,
  },
  {
    slug: "dubai-marina-dinner-cruise", name: "Dubai Marina Dinner Cruise", emirate: "Dubai", category: "On the Water",
    duration: "About 2 hours", price: 4399, wasPrice: 5199, unit: "Person", badge: "Popular", image: media.marina,
    features: ["Dinner", "Live Show", "Marina Views"],
    summary: "Glide past the Marina towers on a traditional-style dhow with a buffet dinner.",
    included: ["Welcome drink", "International buffet", "Onboard entertainment"],
    notIncluded: ["Transfers, unless added", "Premium beverages"],
    know: ["Arrive 30 minutes before boarding", "Smart casual dress works well"],
  },
  {
    slug: "musandam-dhow-day-trip", name: "Musandam Dhow Day Trip", emirate: "Ras Al Khaimah", category: "On the Water",
    duration: "Full day", price: 7399, wasPrice: 8299, unit: "Person", badge: "Must See", image: media.musandam,
    features: ["Dhow Cruise", "Lunch", "Transfers"],
    summary: "Cross into Oman's fjord-like coast for swimming, snorkelling and dolphin spotting.",
    included: ["Return transfers", "Dhow cruise", "Lunch and soft drinks", "Snorkelling gear"],
    notIncluded: ["Visa or border fees where applicable"],
    know: ["Carry your passport and valid visa", "Border rules depend on nationality"],
  },
  {
    slug: "desert-sunrise-balloon", name: "Desert Sunrise Balloon", emirate: "Dubai", category: "Adventure",
    duration: "About 4 hours", price: 25999, wasPrice: 28999, unit: "Person", badge: "Top Rated", image: media.balloon,
    features: ["Balloon Flight", "Breakfast", "Transfers"],
    summary: "Float over the dunes at first light, followed by a desert breakfast.",
    included: ["Hotel pickup", "Balloon flight of about an hour", "Breakfast"],
    notIncluded: ["Photos and video unless added"],
    know: ["Very early start", "Flights depend on the weather"],
  },
  {
    slug: "tandem-skydive-experience", name: "Tandem Skydive Experience", emirate: "Dubai", category: "Adventure",
    duration: "2 to 4 hours", price: 42999, wasPrice: 45999, unit: "Person", badge: "Thrilling", image: media.skydive,
    features: ["Instructor", "Freefall", "Photo Option"],
    summary: "Jump with a certified instructor and take in the coastline as you descend.",
    included: ["Tandem jump", "Instructor and safety briefing"],
    notIncluded: ["Transfers", "Photo and video package"],
    know: ["Age, weight and health limits apply", "Weather dependent"],
  },
  {
    slug: "abu-dhabi-city-tour", name: "Abu Dhabi City Tour", emirate: "Abu Dhabi", category: "Sightseeing",
    duration: "Full day", price: 5499, unit: "Person", badge: "Culture", image: media.mosque,
    features: ["Grand Mosque", "Corniche", "Transfers"],
    summary: "Visit the Sheikh Zayed Grand Mosque and the highlights of the UAE's capital in a day.",
    included: ["Return transfers from Dubai", "Guide", "Stops as listed"],
    notIncluded: ["Lunch", "Entry tickets to paid attractions"],
    know: ["Modest dress required at the mosque", "Closed-toe shoes recommended"],
  },
  {
    slug: "dubai-old-and-new-tour", name: "Dubai Old & New Tour", emirate: "Dubai", category: "Sightseeing",
    duration: "About 5 hours", price: 3099, unit: "Person", badge: "First Timers", image: media.burjAlArab,
    features: ["Abra Ride", "Souks", "Skyline Stops"],
    summary: "From the creek and spice souks to Jumeirah's beachfront landmarks.",
    included: ["Hotel pickup", "Guide", "Abra ride"],
    notIncluded: ["Meals", "Attraction tickets"],
    know: ["Comfortable walking shoes recommended"],
  },
  {
    slug: "romantic-rooftop-dinner", name: "Romantic Rooftop Dinner", emirate: "Dubai", category: "Dining",
    duration: "2 to 3 hours", price: 17999, unit: "Couple", badge: "For Two", image: media.dining,
    features: ["Set Menu", "Private Table", "City Views"],
    summary: "A set dinner for two at a private table, perfect for anniversaries and proposals.",
    included: ["Set menu for two", "Private table setup"],
    notIncluded: ["Transfers", "Flowers and cake unless added"],
    know: ["Book at least 48 hours ahead"],
  },
  {
    slug: "sharjah-heritage-day", name: "Sharjah Heritage Day", emirate: "Sharjah", category: "Sightseeing",
    duration: "About 5 hours", price: 3399, unit: "Person", badge: "Culture", image: media.cameraPassport,
    features: ["Museums", "Souks", "Transfers"],
    summary: "Explore the UAE's cultural capital, with its museums, heritage quarter and blue souk.",
    included: ["Return transfers", "Guide"],
    notIncluded: ["Meals", "Museum entry unless stated"],
    know: ["Modest dress is recommended"],
  },
];

export const activityBySlug = (slug: string) => activities.find((a) => a.slug === slug);

const cruiseIncluded = ["Cabin in your chosen category", "Main meals on board", "Onboard entertainment", "Help with documents and boarding"];

export const cruises: Cruise[] = [
  { slug: "arabian-gulf-explorer", name: "Arabian Gulf Explorer", region: "Arabian Gulf", nights: 7, price: 74999, departs: "Dubai", ports: ["Dubai", "Abu Dhabi", "Sir Bani Yas", "Doha", "Muscat"], image: media.cruiseSea, summary: "Sail from home on a round-trip route through the Gulf's modern cities and Oman's rugged coast.", included: cruiseIncluded },
  { slug: "gulf-long-weekend", name: "Gulf Long Weekend", region: "Arabian Gulf", nights: 4, price: 42999, departs: "Dubai", ports: ["Dubai", "Muscat", "Khasab"], image: media.cruiseSunset, summary: "A short, easy sailing that is ideal for a first-time cruiser.", included: cruiseIncluded },
  { slug: "western-mediterranean-classic", name: "Western Mediterranean Classic", region: "Mediterranean", nights: 7, price: 124999, departs: "Barcelona", ports: ["Barcelona", "Marseille", "Genoa", "Naples", "Palma"], image: media.cruise, summary: "Spain, France and Italy in one voyage, with only one hotel to unpack in.", included: cruiseIncluded },
  { slug: "greek-isles-voyage", name: "Greek Isles Voyage", region: "Mediterranean", nights: 7, price: 134999, departs: "Piraeus", ports: ["Athens", "Mykonos", "Santorini", "Kusadasi", "Crete"], image: media.cruiseDay, summary: "Whitewashed villages, ancient ruins and blue Aegean waters.", included: cruiseIncluded },
  { slug: "norwegian-fjords", name: "Norwegian Fjords", region: "Northern Europe", nights: 7, price: 147999, departs: "Southampton", ports: ["Southampton", "Stavanger", "Geiranger", "Bergen"], image: media.cruise, summary: "Waterfalls, steep valleys and long summer light.", included: cruiseIncluded },
  { slug: "southeast-asia-sailing", name: "Southeast Asia Sailing", region: "Asia", nights: 5, price: 84999, departs: "Singapore", ports: ["Singapore", "Phuket", "Langkawi", "Penang"], image: media.thailand2, summary: "Warm seas and island stops from one of Asia's great hubs.", included: cruiseIncluded },
];

export const cruiseBySlug = (slug: string) => cruises.find((c) => c.slug === slug);

export const umrahOptions: UmrahOption[] = [
  {
    slug: "by-air", name: "Umrah Package by Air", short: "Fly from the UAE with hotel arrangements.", mode: "Flight", image: media.kaaba,
    summary: "A six-day journey with flights, hotels in Makkah and Madinah, ground transport and guided ziyarah. We confirm all details in a written quote before you pay.",
    highlights: ["Return flights from the UAE", "Three nights in Makkah, two in Madinah", "Guided ziyarah in both cities", "Umrah visa assistance"],
    rates: [
      { hotel: "Standard hotels", quad: 67999, triple: 74999, double: 83999 },
      { hotel: "Comfort hotels", quad: 83999, triple: 91999, double: 104999 },
      { hotel: "Premium hotels near the Haram", quad: 113999, triple: 124999, double: 143999 },
    ],
    itinerary: [
      { title: "UAE to Jeddah and Makkah", text: "Fly to Jeddah and transfer to your Makkah hotel. Perform Umrah at your own pace." },
      { title: "Worship in Makkah", text: "A free day for prayers at Masjid al-Haram." },
      { title: "Makkah ziyarah", text: "A guided visit to significant sites, followed by time for worship." },
      { title: "Makkah to Madinah", text: "Travel to Madinah and check in at your hotel." },
      { title: "Madinah ziyarah", text: "Prayers at Al-Masjid an-Nabawi, with guided visits to historic sites." },
      { title: "Return to the UAE", text: "Transfer to the airport for your flight home." },
    ],
    included: ["Return flights", "Umrah visa assistance", "Hotels and listed meals", "Ground transport in Saudi Arabia", "Guided ziyarah"],
    notIncluded: ["Personal expenses", "Meals not listed", "Extra baggage"],
    faqs: [
      { q: "When are departures?", a: "Departure dates change through the year. Send us your preferred dates and we will confirm availability." },
      { q: "How close are the hotels to the Haram?", a: "It depends on the category. Your quote names each hotel so you can check its location." },
    ],
  },
  {
    slug: "by-bus", name: "Umrah Package by Bus", short: "An economical overland journey from the UAE.", mode: "Coach", image: media.madinah2,
    summary: "Travel overland by coach with group support, and hotels in Makkah and Madinah. It is a good choice for those on a budget with time to spare.",
    highlights: ["Air-conditioned coach from the UAE", "Hotels in Makkah and Madinah", "Group leader support", "Umrah visa assistance"],
    rates: [
      { hotel: "Standard hotels", quad: 30999, triple: 33999, double: 39999 },
      { hotel: "Comfort hotels", quad: 38999, triple: 42999, double: 51999 },
    ],
    itinerary: [
      { title: "Depart the UAE", text: "Board the coach and cross the border with your group leader." },
      { title: "Arrive in Makkah", text: "Check in and perform Umrah." },
      { title: "Worship in Makkah", text: "Free days for prayers, plus a guided ziyarah." },
      { title: "Travel to Madinah", text: "Coach to Madinah and hotel check-in." },
      { title: "Worship in Madinah", text: "Prayers at Al-Masjid an-Nabawi and a guided ziyarah." },
      { title: "Return journey", text: "Travel back to the UAE by coach." },
    ],
    included: ["Return coach", "Umrah visa assistance", "Hotels", "Group leader"],
    notIncluded: ["Meals not listed", "Personal expenses"],
    faqs: [
      { q: "How long is the coach journey?", a: "It is a long overland trip with border stops and rest breaks. We share the expected schedule in your quote." },
      { q: "Is it suitable for elderly travellers?", a: "Long road journeys can be tiring. We may suggest the air package instead. Tell us about any mobility needs." },
    ],
  },
  {
    slug: "visa", name: "Umrah Visa Assistance", short: "Support with your Umrah visa from the UAE.", mode: "Visa only", image: media.passport,
    summary: "Already arranged your flights and hotels? We can guide you through the Umrah visa process, documents and related travel requirements.",
    highlights: ["Eligibility check by nationality", "Document review", "Application support", "Optional hotel and transport add-ons"],
    included: ["Guidance on requirements", "Document review", "Application support"],
    notIncluded: ["Official fees unless quoted", "Flights and hotels unless added"],
    faqs: [
      { q: "Who can apply through you?", a: "Requirements depend on your nationality and UAE status. Share your details and we will check." },
      { q: "Does the visa include vaccinations?", a: "No. Health requirements are set by the Saudi authorities, and we point you to the latest official guidance." },
    ],
  },
];

export const umrahBySlug = (slug: string) => umrahOptions.find((o) => o.slug === slug);

export const articles: Article[] = [
  {
    slug: "plan-a-short-trip", title: "How to Plan a Short Trip from the UAE", image: media.suitcase, readMins: 3,
    excerpt: "Five things to check before booking a long-weekend escape.",
    sections: [
      { heading: "Start with your passport", text: "Visa rules depend on your nationality as well as your UAE residence status. Check your options before you fall in love with a destination." },
      { heading: "Count door-to-door time", text: "A three-hour flight really means most of a day once you add airport time. For a short trip, stay within a four to five-hour flight." },
      { heading: "Avoid peak dates, if you can", text: "Fares climb quickly around public holidays. Travelling even a day earlier can save money." },
      { heading: "Compare by total cost", text: "Include transfers, baggage and visa fees so you are comparing like with like." },
    ],
  },
  {
    slug: "first-time-schengen-tips", title: "First Schengen Visa? Start Here", image: media.passportStamps, readMins: 4,
    excerpt: "How to pick the right country to apply through and prepare a clean file.",
    sections: [
      { heading: "Apply through your main destination", text: "Generally, you apply through the country where you will spend the most time. If your time is equal, it is usually your first point of entry." },
      { heading: "Keep your dates consistent", text: "Your flights, hotels, insurance and cover letter should all tell the same story." },
      { heading: "Book your appointment early", text: "Appointments can fill up weeks ahead in busy seasons, so plan well before you travel." },
      { heading: "Show your ties", text: "Employment, residence and funds help show that you intend to return." },
    ],
  },
  {
    slug: "choosing-your-first-cruise", title: "Choosing Your First Cruise", image: media.cruiseSunset, readMins: 3,
    excerpt: "Route, length and cabin: the three decisions that matter most.",
    sections: [
      { heading: "Start short", text: "A three to five-night sailing is a low-risk way to find out whether cruising suits you." },
      { heading: "Pick the route first", text: "Choose where you want to go, then compare the ships that sail there." },
      { heading: "Choose your cabin honestly", text: "If you spend little time in your room, an inside cabin may be fine. For sea views and fresh air, consider a balcony." },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/**
 * SAMPLE testimonials. These are placeholders, not real reviews, and are clearly labelled while
 * site.showSampleNotices is true. Only publish real, consented reviews.
 * Entries with `sample: true` are hidden when site.showSampleNotices is false.
 */
export const testimonials = [
  { name: "Your traveller's name", place: "UAE", text: "A real review from a Sterling Travels guest goes here, with their consent.", sample: true },
  { name: "Your traveller's name", place: "UAE", text: "Use this space for a short quote about a visa or holiday you arranged.", sample: true },
  { name: "Your traveller's name", place: "UAE", text: "Replace this text in src/content/experiences.ts when you have reviews to share.", sample: true },
];
