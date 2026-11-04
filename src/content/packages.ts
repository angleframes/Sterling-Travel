import { media } from "./media";
import type { TourPackage } from "./types";

/**
 * SAMPLE PACKAGES. Prices, dates and itineraries are illustrative only.
 * Replace them with your real products. A new entry here creates a page automatically.
 */
export const defaultInclusions = [
  "Return flights from the UAE, where stated in your quote",
  "Hotel accommodation with daily breakfast",
  "Airport transfers",
  "Sightseeing listed in the itinerary with a local guide",
  "Assistance from the Sterling Travels team",
];

export const defaultExclusions = [
  "Visa fees, unless shown on your quote",
  "Travel insurance",
  "Meals and entry tickets not mentioned",
  "Personal expenses and tips",
];

export const defaultPolicies = [
  "Prices and availability are confirmed in writing before you pay.",
  "Your quote states the deposit, balance date and cancellation charges.",
  "Hotels of a similar standard may be substituted if availability changes.",
  "Passports should normally be valid for at least six months after travel.",
];

export const defaultPackageFaqs = [
  { q: "Are these prices final?", a: "No. Every price is a starting guide. We send you a written quote for your dates and group before anything is booked." },
  { q: "Can you change this itinerary?", a: "Yes. Tell us your dates, budget and interests and we can adjust the hotels, pace and activities." },
  { q: "Do you help with the visa?", a: "We can guide you through visa requirements and documents. Approval always rests with the relevant authority." },
];

export const packages: TourPackage[] = [
  {
    slug: "phuket-island-escape", title: "Phuket Island Escape", destination: "Thailand", destinationSlug: "thailand",
    days: 5, nights: 4, price: 55999, departure: "2027-01-16", kind: "group", badge: "Beach",
    summary: "Four relaxed nights on the Andaman coast with a full-day island cruise and a Phuket city tour.",
    image: media.thailand,
    itinerary: [
      { title: "Arrive in Phuket", text: "Meet your driver at the airport and transfer to your hotel. The evening is free." },
      { title: "Phi Phi Islands by speedboat", text: "A full day of swimming and snorkelling around Phi Phi, with lunch included." },
      { title: "Phuket city and viewpoints", text: "Old Town, Wat Chalong and the Big Buddha, then an evening at leisure." },
      { title: "Free day by the sea", text: "Enjoy the beach or add a spa, or a trip to Phang Nga Bay." },
      { title: "Departure", text: "Check out and transfer to the airport for your flight home." },
    ],
  },
  {
    slug: "georgia-caucasus-discovery", title: "Georgia Caucasus Discovery", destination: "Georgia", destinationSlug: "georgia",
    days: 5, nights: 4, price: 49999, departure: "2027-02-06", kind: "group", badge: "Popular",
    summary: "Tbilisi's old town, the ancient capital of Mtskheta and a mountain drive towards Kazbegi.",
    image: media.georgia2,
    itinerary: [
      { title: "Welcome to Tbilisi", text: "Airport pickup and hotel check-in, with an optional evening walk along the Mtkvari river." },
      { title: "Tbilisi and Mtskheta", text: "Narikala Fortress, the sulphur baths and the UNESCO-listed churches of Mtskheta." },
      { title: "Kazbegi mountain day", text: "Drive the Military Highway past Ananuri, weather permitting, up to Gergeti." },
      { title: "Free day or wine country", text: "Relax in the city or add a Kakheti wine-region trip." },
      { title: "Fly home", text: "Check out and transfer to Tbilisi airport." },
    ],
  },
  {
    slug: "istanbul-cappadocia-classic", title: "Istanbul & Cappadocia Classic", destination: "Turkey", destinationSlug: "turkey",
    days: 6, nights: 5, price: 83999, departure: "2027-03-13", kind: "group", badge: "Best Seller",
    summary: "Three nights in historic Istanbul and two among the cave hotels and valleys of Cappadocia.",
    image: media.turkey,
    itinerary: [
      { title: "Arrive in Istanbul", text: "Private transfer to your hotel, with time to settle in." },
      { title: "Old city highlights", text: "Hagia Sophia, the Blue Mosque, the Hippodrome and the Grand Bazaar." },
      { title: "Bosphorus and Spice Bazaar", text: "A scenic cruise between continents, then time at the Spice Bazaar." },
      { title: "Fly to Cappadocia", text: "Domestic flight to Kayseri or Nevsehir and a sunset valley walk." },
      { title: "Valleys and optional balloon", text: "Goreme Open-Air Museum and an underground city. Balloon flights are an optional extra." },
      { title: "Return home", text: "Transfer for your flight back via Istanbul." },
    ],
  },
  {
    slug: "baku-and-gabala-getaway", title: "Baku & Gabala Getaway", destination: "Azerbaijan", destinationSlug: "azerbaijan",
    days: 5, nights: 4, price: 52999, departure: "2027-02-20", kind: "group",
    summary: "City sights in Baku and a day of mountain air and cable cars in Gabala.",
    image: media.azerbaijan,
    itinerary: [
      { title: "Arrive in Baku", text: "Airport transfer and an evening stroll along the Caspian boulevard." },
      { title: "Baku city tour", text: "The Old City, Maiden Tower, Flame Towers and the Heydar Aliyev Center exterior." },
      { title: "Gabala day trip", text: "Scenic drive with a Tufandag cable car ride and lakeside stop." },
      { title: "Gobustan and fire sites", text: "Rock art, mud volcanoes and the Yanar Dag flaming hillside." },
      { title: "Departure", text: "Transfer to Heydar Aliyev International Airport." },
    ],
  },
  {
    slug: "singapore-family-break", title: "Singapore Family Break", destination: "Singapore", destinationSlug: "singapore",
    days: 5, nights: 4, price: 88999, departure: "2027-04-03", kind: "group", badge: "Family",
    summary: "Gardens, Sentosa and an easy pace for travelling with children.",
    image: media.singapore,
    itinerary: [
      { title: "Arrive in Singapore", text: "Airport transfer and a light evening at Marina Bay." },
      { title: "City highlights", text: "Merlion Park, Chinatown, Little India and Gardens by the Bay." },
      { title: "Sentosa Island", text: "Cable car ride and your choice of island attractions." },
      { title: "Free day", text: "Shop on Orchard Road, or add the zoo or night safari." },
      { title: "Departure", text: "Check out and transfer to Changi Airport." },
    ],
  },
  {
    slug: "japan-spring-highlights", title: "Japan Spring Highlights", destination: "Japan", destinationSlug: "japan",
    days: 7, nights: 6, price: 205999, departure: "2027-03-27", kind: "group", badge: "Seasonal",
    summary: "Tokyo, Mount Fuji views and Kyoto during blossom season, with a bullet-train journey.",
    image: media.japan,
    itinerary: [
      { title: "Arrive in Tokyo", text: "Transfer to your hotel and take a first walk around the neighbourhood." },
      { title: "Tokyo old and new", text: "Asakusa's Senso-ji temple, Shibuya and the Meiji Shrine." },
      { title: "Mount Fuji and Hakone", text: "Lake Ashi cruise and viewpoints, weather permitting." },
      { title: "Bullet train to Kyoto", text: "Ride the Shinkansen, then visit Kinkaku-ji in the afternoon." },
      { title: "Kyoto temples", text: "Fushimi Inari's gates, Kiyomizu-dera and the lanes of Gion." },
      { title: "Nara day trip", text: "Todai-ji temple and the free-roaming deer of Nara Park." },
      { title: "Departure", text: "Transfer to Kansai International Airport." },
    ],
  },
  {
    slug: "bali-culture-and-coast", title: "Bali Culture & Coast", destination: "Bali", destinationSlug: "bali",
    days: 6, nights: 5, price: 95999, departure: "2027-05-08", kind: "group",
    summary: "Temples and rice terraces around Ubud, then time by the beach.",
    image: media.bali,
    itinerary: [
      { title: "Arrive in Bali", text: "Airport welcome and transfer to Ubud." },
      { title: "Ubud highlights", text: "Tegallalang rice terraces, Tirta Empul and the Monkey Forest." },
      { title: "Lakes and mountains", text: "Ulun Danu Beratan temple with views of the volcano." },
      { title: "To the coast", text: "Transfer to the beach, stopping at Tanah Lot for sunset." },
      { title: "Beach day or Nusa Penida", text: "Relax or add a boat trip to Nusa Penida." },
      { title: "Departure", text: "Transfer to the airport for your flight home." },
    ],
  },
  {
    slug: "vietnam-north-to-centre", title: "Vietnam North to Centre", destination: "Vietnam", destinationSlug: "vietnam",
    days: 7, nights: 6, price: 109999, departure: "2027-02-27", kind: "group",
    summary: "Hanoi, an overnight Ha Long Bay cruise and the lantern town of Hoi An.",
    image: media.vietnam,
    itinerary: [
      { title: "Arrive in Hanoi", text: "Transfer to the Old Quarter and enjoy a street food walk." },
      { title: "Hanoi discovery", text: "Temple of Literature, Hoan Kiem Lake and a cyclo ride." },
      { title: "Sail Ha Long Bay", text: "Board your cruise for kayaking and a night on the water." },
      { title: "Back to land", text: "Morning on deck, then return to Hanoi and fly to Da Nang." },
      { title: "Hoi An Ancient Town", text: "Tailors, the Japanese Bridge and lanterns on the river." },
      { title: "Marble Mountains and beach", text: "Explore the caves and spend the afternoon at An Bang Beach." },
      { title: "Departure", text: "Transfer to Da Nang airport." },
    ],
  },
  {
    slug: "egypt-pharaohs-and-nile", title: "Egypt: Pharaohs & the Nile", destination: "Egypt", destinationSlug: "egypt",
    days: 6, nights: 5, price: 91999, departure: "2027-01-30", kind: "group",
    summary: "The pyramids at Giza, then the temples of Luxor with a guide.",
    image: media.egypt,
    itinerary: [
      { title: "Arrive in Cairo", text: "Airport assistance and transfer to your hotel." },
      { title: "Pyramids and Sphinx", text: "Guided visit to Giza and the Grand Egyptian Museum." },
      { title: "Historic Cairo", text: "The Citadel, Old Cairo and Khan el-Khalili bazaar." },
      { title: "Fly to Luxor", text: "Karnak and Luxor temples on the east bank." },
      { title: "Valley of the Kings", text: "Royal tombs and the Temple of Hatshepsut." },
      { title: "Departure", text: "Fly home through Cairo." },
    ],
  },
  {
    slug: "kathmandu-and-pokhara", title: "Kathmandu & Pokhara", destination: "Nepal", destinationSlug: "nepal",
    days: 5, nights: 4, price: 61999, departure: "2027-03-20", kind: "group",
    summary: "Temple squares, a lakeside town and a Himalayan sunrise.",
    image: media.nepal,
    itinerary: [
      { title: "Arrive in Kathmandu", text: "Airport welcome and an evening in Thamel." },
      { title: "Kathmandu Valley", text: "Boudhanath, Swayambhunath and Patan Durbar Square." },
      { title: "Fly to Pokhara", text: "A short scenic flight, then a boat on Phewa Lake." },
      { title: "Sarangkot sunrise", text: "See the Annapurna range at dawn, then return to Kathmandu." },
      { title: "Departure", text: "Transfer to the airport." },
    ],
  },
  {
    slug: "maldives-lagoon-retreat", title: "Maldives Lagoon Retreat", destination: "Maldives", destinationSlug: "maldives",
    days: 4, nights: 3, price: 129999, departure: "2027-02-13", kind: "group", badge: "Honeymoon",
    summary: "Three nights in a resort with transfers and a meal plan included.",
    image: media.maldives,
    itinerary: [
      { title: "Arrive in Male", text: "Speedboat transfer to your resort and check-in." },
      { title: "Lagoon day", text: "Snorkel the house reef or simply enjoy the beach." },
      { title: "Sunset cruise", text: "Spend the day at leisure, with an optional dolphin-watching trip." },
      { title: "Departure", text: "Return transfer to Velana International Airport." },
    ],
  },
  {
    slug: "kuala-lumpur-and-langkawi", title: "Kuala Lumpur & Langkawi", destination: "Malaysia", destinationSlug: "malaysia",
    days: 6, nights: 5, price: 76999, departure: "2027-04-17", kind: "group",
    summary: "City sights with a relaxing island finish.",
    image: media.malaysia,
    itinerary: [
      { title: "Arrive in Kuala Lumpur", text: "Transfer to your hotel and see the KLCC park at night." },
      { title: "City tour", text: "Petronas Towers, Merdeka Square and Batu Caves." },
      { title: "Fly to Langkawi", text: "Short flight, then an afternoon on Pantai Cenang." },
      { title: "SkyCab and Sky Bridge", text: "Ride the cable car to views over the island." },
      { title: "Mangrove and island hopping", text: "Boat trip through Kilim Geoforest Park." },
      { title: "Departure", text: "Fly home through Kuala Lumpur." },
    ],
  },
  // Special tours
  {
    slug: "europe-winter-wonder", title: "Europe Winter Wonder: Six Countries", destination: "Europe", destinationSlug: "italy",
    days: 9, nights: 8, price: 189999, departure: "2026-12-12", kind: "special", badge: "Popular",
    summary: "A fixed-departure winter route through Switzerland, Italy, Austria, Germany and more.",
    image: media.switzerland2,
    itinerary: [
      { title: "Arrive in Zurich", text: "Transfer to your hotel and see the old town." },
      { title: "Lucerne and Mount Titlis", text: "A rotating cable car takes you up to snow." },
      { title: "Liechtenstein and Innsbruck", text: "Vaduz photo stop, then the Golden Roof." },
      { title: "Bavaria", text: "Fairytale castle views in southern Germany." },
      { title: "To Venice", text: "Cross the Alps for an evening in Italy." },
      { title: "Venice and Rome", text: "St Mark's Square in the morning, then head south." },
      { title: "Rome", text: "The Colosseum, Trevi Fountain and the Vatican exterior." },
      { title: "Free time", text: "Last-minute shopping and a farewell dinner." },
      { title: "Fly home", text: "Transfer to the airport." },
    ],
  },
  {
    slug: "school-holiday-europe", title: "School Holiday Europe", destination: "Europe", destinationSlug: "italy",
    days: 7, nights: 6, price: 157999, departure: "2026-12-19", kind: "special", badge: "Family",
    summary: "A shorter family-paced group tour timed around UAE school holidays.",
    image: media.italy2,
    itinerary: [
      { title: "Arrive in Milan", text: "Transfer to your hotel and see the Duomo." },
      { title: "Lake Como", text: "Waterside towns and a boat ride." },
      { title: "Lucerne", text: "Cross into Switzerland for a chapel bridge walk." },
      { title: "Mount Titlis", text: "A snow day in the Alps." },
      { title: "Interlaken and Zurich", text: "A scenic drive and a free afternoon." },
      { title: "Rhine Falls", text: "See Europe's largest waterfall by volume." },
      { title: "Departure", text: "Fly home from Zurich." },
    ],
  },
  {
    slug: "nordic-national-day-escape", title: "Nordic National Day Escape", destination: "Finland", destinationSlug: "",
    days: 7, nights: 6, price: 131999, departure: "2026-11-27", kind: "special", badge: "National Day",
    summary: "Helsinki and the Baltic capitals over the UAE National Day long weekend.",
    image: media.helsinki,
    itinerary: [
      { title: "Arrive in Helsinki", text: "Transfer to your hotel and see the Senate Square." },
      { title: "Helsinki sights", text: "Rock Church, Suomenlinna and the market square." },
      { title: "Ferry to Tallinn", text: "Cross the Gulf of Finland to medieval Tallinn." },
      { title: "To Riga", text: "Drive to Latvia and explore its Art Nouveau quarter." },
      { title: "To Vilnius", text: "Stop at the Hill of Crosses en route." },
      { title: "Vilnius old town", text: "Baroque lanes and the Gate of Dawn." },
      { title: "Departure", text: "Fly home." },
    ],
  },
  {
    slug: "usa-east-coast-highlights", title: "USA East Coast Highlights", destination: "USA", destinationSlug: "usa",
    days: 11, nights: 10, price: 295999, departure: "2027-04-10", kind: "special", badge: "Fixed Departure",
    summary: "New York, Philadelphia, Washington DC, Niagara Falls and Boston on one guided route.",
    image: media.usa,
    itinerary: [
      { title: "Arrive in New York", text: "Transfer to Midtown and see Times Square." },
      { title: "New York City", text: "Statue of Liberty ferry, Wall Street and Central Park." },
      { title: "Top of the city", text: "An observation deck and a free afternoon." },
      { title: "Philadelphia to Washington", text: "Liberty Bell stop, then on to the capital." },
      { title: "Washington DC", text: "National Mall monuments and Smithsonian museums." },
      { title: "Drive to Niagara", text: "A scenic drive across Pennsylvania." },
      { title: "Niagara Falls", text: "Boat ride to the base of the falls." },
      { title: "To Boston", text: "A long travel day through upstate New York." },
      { title: "Boston", text: "The Freedom Trail, Harvard and Faneuil Hall." },
      { title: "Return to New York", text: "A final evening of shopping." },
      { title: "Departure", text: "Fly home from New York." },
    ],
  },
];

export const packageBySlug = (slug: string) => packages.find((p) => p.slug === slug);
export const groupPackages = packages.filter((p) => p.kind === "group");
export const specialPackages = packages.filter((p) => p.kind === "special");
export const packagesForDestination = (slug: string) => packages.filter((p) => p.destinationSlug === slug);
