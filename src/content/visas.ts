import { media } from "./media";
import type { Faq, Visa, VisaRegion } from "./types";

/**
 * VISA COUNTRIES for Indian passport holders.
 * Rules change often. Have your visa team review this before launch.
 * The site positions itself as assistance, not an authority, and never quotes
 * fees or processing times it cannot stand behind.
 *
 * To add a country: add a row to `rows` below. Its page, card, search result
 * and sitemap entry are created automatically. A flag SVG must exist in
 * public/flags/<code>.svg (from the MIT-licensed flag-icons set).
 */

const SCHENGEN = new Set([
  "Austria", "Belgium", "Bulgaria", "Croatia", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany",
  "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Malta", "Netherlands",
  "Norway", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland",
]);

/** Countries where the Government of India has issued travel advisories at times. Shown as a gentle check, not a claim. */
const ADVISORY = new Set(["Afghanistan", "Syria", "Sudan", "Mali", "Lebanon", "Israel", "Myanmar"]);

type Row = [country: string, flag: string, region: Exclude<VisaRegion, "Schengen">, why: string];

const rows: Row[] = [
  // Asia (30)
  ["Afghanistan", "af", "Asia", "Mountain landscapes and centuries of Silk Road history."],
  ["Armenia", "am", "Asia", "Ancient monasteries, Mount Ararat views and a lively Yerevan café scene."],
  ["Azerbaijan", "az", "Asia", "Baku's flame towers, the old walled city and the Caucasus foothills."],
  ["Bangladesh", "bd", "Asia", "The Sundarbans, river life and the tea gardens of Sylhet."],
  ["Cambodia", "kh", "Asia", "Sunrise over Angkor Wat, Phnom Penh's riverfront and quiet island beaches."],
  ["China", "cn", "Asia", "The Great Wall, Shanghai's skyline and the karst hills of Guilin."],
  ["Cyprus", "cy", "Asia", "Mediterranean beaches, mountain villages and ancient ruins by the sea."],
  ["Georgia", "ge", "Asia", "Tbilisi's old town, Kazbegi's peaks and a long tradition of hospitality."],
  ["Hong Kong", "hk", "Asia", "Victoria Peak, harbour views, theme parks and endless food streets."],
  ["Indonesia", "id", "Asia", "Bali's temples and rice terraces, plus thousands of islands to explore."],
  ["Israel", "il", "Asia", "Jerusalem's holy sites, the Dead Sea and the Mediterranean coast."],
  ["Japan", "jp", "Asia", "Cherry blossoms, bullet trains, Kyoto's temples and Tokyo's energy."],
  ["Kazakhstan", "kz", "Asia", "Almaty's mountain lakes, wide steppe and modern Astana."],
  ["Kyrgyzstan", "kg", "Asia", "Alpine lakes, yurt stays and some of Central Asia's best trekking."],
  ["Laos", "la", "Asia", "Luang Prabang's temples, the Mekong and an unhurried pace of life."],
  ["Malaysia", "my", "Asia", "Kuala Lumpur's towers, Langkawi's beaches and Penang's street food."],
  ["Mongolia", "mn", "Asia", "Open steppe, the Gobi Desert and nomadic culture."],
  ["Myanmar", "mm", "Asia", "The temple plains of Bagan and the golden Shwedagon Pagoda."],
  ["Nepal", "np", "Asia", "Kathmandu's heritage squares, Pokhara's lakes and Himalayan views."],
  ["Philippines", "ph", "Asia", "Palawan's lagoons, Boracay's sand and over seven thousand islands."],
  ["Russia", "ru", "Asia", "Moscow's Red Square, St Petersburg's palaces and the Trans-Siberian route."],
  ["Singapore", "sg", "Asia", "Gardens by the Bay, Sentosa, Universal Studios and hawker food."],
  ["South Korea", "kr", "Asia", "Seoul's palaces and K-culture, Jeju Island and Busan's beaches."],
  ["Sri Lanka", "lk", "Asia", "Sigiriya, tea country around Ella and the southern beaches."],
  ["Taiwan", "tw", "Asia", "Taipei's night markets, Taroko Gorge and Sun Moon Lake."],
  ["Tajikistan", "tj", "Asia", "The Pamir Highway and some of the world's highest mountain roads."],
  ["Thailand", "th", "Asia", "Bangkok's temples, Phuket and Krabi's islands and easy short flights."],
  ["Turkey", "tr", "Asia", "Istanbul's mosques and bazaars, Cappadocia's balloons and the Aegean coast."],
  ["Uzbekistan", "uz", "Asia", "The blue-tiled Silk Road cities of Samarkand, Bukhara and Khiva."],
  ["Vietnam", "vn", "Asia", "Ha Long Bay, Hoi An's lanterns and the energy of Ho Chi Minh City."],
  // Middle East (9)
  ["UAE", "ae", "Middle East", "Dubai's skyline, desert safaris, Abu Dhabi's Grand Mosque and shopping."],
  ["Bahrain", "bh", "Middle East", "Pearling heritage, Bahrain Fort and a relaxed island capital."],
  ["Jordan", "jo", "Middle East", "Petra's rose-red city, Wadi Rum's desert and the Dead Sea."],
  ["Kuwait", "kw", "Middle East", "Kuwait Towers, the Grand Mosque and a long waterfront corniche."],
  ["Lebanon", "lb", "Middle East", "Beirut's food, the Roman temples of Baalbek and cedar forests."],
  ["Oman", "om", "Middle East", "Muscat's corniche, desert camps, wadis and the fjords of Musandam."],
  ["Qatar", "qa", "Middle East", "Doha's museums, the Souq Waqif and desert sea at Khor Al Adaid."],
  ["Saudi Arabia", "sa", "Middle East", "AlUla's heritage, Riyadh's growth and the Red Sea coast."],
  ["Syria", "sy", "Middle East", "Some of the oldest continuously inhabited cities in the world."],
  // Europe (33)
  ["Albania", "al", "Europe", "The Albanian Riviera, mountain villages and good-value travel."],
  ["Austria", "at", "Europe", "Vienna's palaces, Salzburg's music and the Alps around Innsbruck."],
  ["Belgium", "be", "Europe", "Brussels, the canals of Bruges, chocolate and waffles."],
  ["Bulgaria", "bg", "Europe", "Sofia, the Rila Monastery and Black Sea beaches."],
  ["Croatia", "hr", "Europe", "Dubrovnik's walls, Plitvice's lakes and the Dalmatian islands."],
  ["Czech Republic", "cz", "Europe", "Prague's old town, Charles Bridge and Český Krumlov."],
  ["Denmark", "dk", "Europe", "Copenhagen's harbour, design and the original Legoland."],
  ["Estonia", "ee", "Europe", "Tallinn's medieval old town on the Baltic Sea."],
  ["Finland", "fi", "Europe", "Lapland's Northern Lights, Santa's village and lakeside cabins."],
  ["France", "fr", "Europe", "Paris, the Riviera, Disneyland Paris and the Loire's châteaux."],
  ["Germany", "de", "Europe", "Berlin, Munich, the Black Forest and the Rhine Valley."],
  ["Greece", "gr", "Europe", "Athens' Acropolis and the white villages of Santorini and Mykonos."],
  ["Hungary", "hu", "Europe", "Budapest's thermal baths and its parliament on the Danube."],
  ["Iceland", "is", "Europe", "Waterfalls, glaciers, the Blue Lagoon and winter auroras."],
  ["Ireland", "ie", "Europe", "Dublin, the Cliffs of Moher and the green Ring of Kerry."],
  ["Italy", "it", "Europe", "Rome, Venice, Florence, the Amalfi Coast and Italian food."],
  ["Latvia", "lv", "Europe", "Riga's art nouveau streets and Baltic beaches at Jūrmala."],
  ["Liechtenstein", "li", "Europe", "A tiny Alpine principality between Switzerland and Austria."],
  ["Lithuania", "lt", "Europe", "Vilnius' baroque old town and Trakai's island castle."],
  ["Luxembourg", "lu", "Europe", "A fortress city of valleys, bridges and castles."],
  ["Malta", "mt", "Europe", "Valletta's honey-stone streets, blue lagoons and ancient temples."],
  ["Moldova", "md", "Europe", "Vast wine cellars and quiet countryside monasteries."],
  ["Netherlands", "nl", "Europe", "Amsterdam's canals, windmills and the Keukenhof tulip gardens."],
  ["Norway", "no", "Europe", "Fjords, the Northern Lights and scenic rail journeys."],
  ["Poland", "pl", "Europe", "Kraków's old town, Warsaw and the Tatra mountains."],
  ["Portugal", "pt", "Europe", "Lisbon's trams, Porto's riverside and the Algarve coast."],
  ["Romania", "ro", "Europe", "Transylvania's castles, painted monasteries and the Carpathians."],
  ["Slovakia", "sk", "Europe", "Bratislava and the High Tatras' lakes and trails."],
  ["Slovenia", "si", "Europe", "Lake Bled, Ljubljana and the Julian Alps."],
  ["Spain", "es", "Europe", "Barcelona, Madrid, Seville and the Balearic islands."],
  ["Sweden", "se", "Europe", "Stockholm's archipelago and Lapland's Arctic wilderness."],
  ["Switzerland", "ch", "Europe", "Mount Titlis, Interlaken, Lucerne and scenic Alpine trains."],
  ["UK", "gb", "Europe", "London's landmarks, the Scottish Highlands and the Lake District."],
  // Africa (16)
  ["Algeria", "dz", "Africa", "The Sahara, Roman ruins and the Casbah of Algiers."],
  ["Cameroon", "cm", "Africa", "Rainforest, volcanoes and beaches on the Gulf of Guinea."],
  ["Djibouti", "dj", "Africa", "Salt lakes, volcanic landscapes and whale sharks in season."],
  ["Egypt", "eg", "Africa", "The Pyramids of Giza, Nile cruises and Red Sea diving."],
  ["Ethiopia", "et", "Africa", "Lalibela's rock churches, the Simien Mountains and coffee culture."],
  ["Ghana", "gh", "Africa", "Cape Coast's history, Accra's markets and forest canopy walks."],
  ["Kenya", "ke", "Africa", "Masai Mara safaris, the great migration and the Indian Ocean coast."],
  ["Madagascar", "mg", "Africa", "Baobab avenues, lemurs and wildlife found nowhere else."],
  ["Mali", "ml", "Africa", "Historic mud-brick architecture and the Niger River."],
  ["Morocco", "ma", "Africa", "Marrakech's souks, the blue streets of Chefchaouen and Sahara camps."],
  ["Nigeria", "ng", "Africa", "Lagos' energy, music and art, and Africa's largest population."],
  ["South Africa", "za", "Africa", "Cape Town, Table Mountain, the Garden Route and Kruger safaris."],
  ["Sudan", "sd", "Africa", "The pyramids of Meroë and the meeting of the Blue and White Nile."],
  ["Tanzania", "tz", "Africa", "Serengeti safaris, Kilimanjaro and Zanzibar's beaches."],
  ["Tunisia", "tn", "Africa", "Carthage, Sidi Bou Said's blue doors and Sahara film sets."],
  ["Uganda", "ug", "Africa", "Mountain gorilla treks and the source of the Nile."],
  // Americas (11)
  ["Argentina", "ar", "Americas", "Buenos Aires, Iguazú Falls and the glaciers of Patagonia."],
  ["Brazil", "br", "Americas", "Rio's beaches, the Amazon and Iguaçu's waterfalls."],
  ["Canada", "ca", "Americas", "Banff and the Rockies, Niagara Falls and Vancouver's coast."],
  ["Colombia", "co", "Americas", "Cartagena's colourful old town, coffee country and Medellín."],
  ["Costa Rica", "cr", "Americas", "Rainforests, volcanoes and wildlife on two coasts."],
  ["Cuba", "cu", "Americas", "Havana's classic cars, music and Caribbean beaches."],
  ["Dominican Republic", "do", "Americas", "Punta Cana's resorts and Santo Domingo's colonial zone."],
  ["Guyana", "gy", "Americas", "Kaieteur Falls and vast untouched rainforest."],
  ["Mexico", "mx", "Americas", "Cancún, Mayan ruins, Mexico City's culture and food."],
  ["Suriname", "sr", "Americas", "Paramaribo's wooden old town and jungle river trips."],
  ["USA", "us", "Americas", "New York, Las Vegas, Orlando's theme parks and national parks."],
  // Oceania (2)
  ["Australia", "au", "Oceania", "Sydney's harbour, the Great Barrier Reef and Melbourne's lanes."],
  ["New Zealand", "nz", "Oceania", "Queenstown's adventures, Milford Sound and Hobbiton."],
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Hand-written detail for the countries most travellers ask about. Everything else uses the shared template. */
const detail: Record<string, Partial<Visa>> = {
  USA: {
    image: media.usa,
    summary: "Help with the online DS-160 form, appointment booking and interview preparation for a B1/B2 visitor visa.",
    types: ["B1 business visitor", "B2 tourist visitor", "Combined B1/B2"],
    extraDocs: ["DS-160 confirmation page", "Evidence of your ties to India, such as job, property or family"],
  },
  UK: {
    image: media.london,
    summary: "Help preparing your UK Standard Visitor application, supporting documents and biometrics appointment.",
    types: ["Tourism", "Visiting family or friends", "Business visit"],
    extraDocs: ["Evidence of funds and employment", "Accommodation and travel plans"],
  },
  Canada: {
    image: media.toronto,
    summary: "Guidance on your online visitor visa application, the document checklist and biometrics.",
    types: ["Tourist visit", "Visiting family", "Business visit"],
    extraDocs: ["Purpose-of-travel letter", "Proof of financial support"],
  },
  Australia: {
    image: media.australia,
    summary: "Help preparing a Visitor (subclass 600) application with the right supporting evidence.",
    types: ["Tourist stream", "Sponsored family stream", "Business visitor stream"],
    extraDocs: ["Evidence of funds", "Employment or study evidence"],
  },
  "New Zealand": { image: media.cameraPassport, types: ["Tourist visit", "Visiting family"] },
  Japan: {
    image: media.japan2,
    summary: "Help with the document set and the day-by-day itinerary format Japanese visa applications ask for.",
    extraDocs: ["Day-by-day itinerary", "Recent bank statements"],
  },
  Singapore: { image: media.singapore2 },
  Thailand: { image: media.thailand },
  Malaysia: { image: media.malaysia },
  Vietnam: { image: media.vietnam },
  Indonesia: { image: media.bali },
  Turkey: { image: media.turkey },
  Georgia: { image: media.georgia },
  Azerbaijan: { image: media.azerbaijan },
  Egypt: { image: media.egypt },
  France: { image: media.paris },
  Italy: { image: media.italy2 },
  Switzerland: { image: media.switzerland2 },
  Finland: { image: media.helsinki },
  "South Africa": { image: media.cameraPassport },
  UAE: {
    image: media.heroDubai,
    summary: "Dubai and the rest of the UAE are a short flight from Kerala. We help you choose a 30 or 60 day tourist visa and send your details correctly.",
    types: ["30-day tourist visa", "60-day tourist visa", "Transit and multiple-entry options, where available"],
  },
  Nepal: {
    image: media.nepal,
    category: "Entry rules",
    summary: "Indian citizens do not need a visa for Nepal. This page explains which identity documents to carry and how we can help you plan the trip.",
    types: ["Valid Indian passport", "Or a Voter ID card issued by the Election Commission of India"],
    extraDocs: ["Children: a birth certificate or school ID, as applicable", "Check the latest rules for land border crossings before you travel"],
    noVisa: true,
  },
};

function build([country, flag, region, why]: Row): Visa {
  const schengen = SCHENGEN.has(country);
  const base: Visa = {
    slug: `${slugify(country)}-visa`,
    country,
    flag,
    region,
    schengen,
    category: schengen ? "Schengen Visa" : "Tourist Visa",
    image: media.passportStamps,
    why,
    summary: schengen
      ? `${country} is part of the Schengen Area. We help you apply through the right country, prepare your file and book your appointment.`
      : `Planning a trip to ${country}? We check the current route for Indian passport holders, share your checklist and review your documents before you apply.`,
    types: schengen ? ["Tourist visit", "Visiting family or friends", "Business visit"] : ["Tourist visa", "Business visa", "Visiting family or friends"],
    extraDocs: schengen ? ["Travel insurance meeting Schengen requirements", "Day-by-day travel plan"] : undefined,
    advisory: ADVISORY.has(country),
  };
  return { ...base, ...detail[country] };
}

export const schengenVisa: Visa = {
  slug: "schengen-visa",
  country: "Schengen Area",
  flag: "eu",
  region: "Schengen",
  schengen: true,
  category: "Schengen Visa",
  image: media.italy,
  why: "One short-stay visa for 29 European countries, from Paris to Prague to the Swiss Alps.",
  summary: "One short-stay visa covers the 29 Schengen countries. We help you work out which country to apply through, prepare your file and book your appointment.",
  types: ["Tourist visit", "Visiting family or friends", "Business visit"],
  extraDocs: ["Travel insurance meeting Schengen requirements", "Day-by-day travel plan with hotel bookings"],
};

export const visas: Visa[] = [schengenVisa, ...rows.map(build)];

export const visaBySlug = (slug: string) => visas.find((v) => v.slug === slug);
const pick = (slugs: string[]) => slugs.map(visaBySlug).filter((v): v is Visa => v !== undefined);

/** "Most requested" row on the visa page and home page. */
export const popularVisas = pick(["uae-visa", "schengen-visa", "usa-visa", "uk-visa", "canada-visa", "australia-visa", "singapore-visa", "japan-visa", "thailand-visa", "malaysia-visa"]);
/** "Short flights from Kerala" row. Geography only: says nothing about how easy the visa is. */
export const nearbyVisas = pick(["sri-lanka-visa", "vietnam-visa", "indonesia-visa", "oman-visa", "qatar-visa", "georgia-visa", "azerbaijan-visa", "turkey-visa", "egypt-visa", "kenya-visa"]);

export const visaRegions: VisaRegion[] = ["Asia", "Middle East", "Europe", "Schengen", "Africa", "Americas", "Oceania"];

export const commonDocuments = [
  "Passport valid for at least six months beyond your return, with blank pages",
  "Recent passport-size photographs to the required specification",
  "Bank statements for the last three to six months",
  "Income tax returns, Form 16 or recent salary slips",
  "Leave letter or NOC from your employer, or business registration proof",
  "Flight and hotel bookings or a travel plan",
];

export const visaProcess = [
  { title: "Share your plan", text: "Tell us where you're going, when and why. A WhatsApp message is enough to start." },
  { title: "Send your documents", text: "We give you a checklist for your situation and review everything before it's submitted." },
  { title: "Track to decision", text: "We file the application or book your appointment, and keep you updated until the decision." },
];

export const visaHandles = [
  { title: "Online forms filed carefully", text: "Names, dates and passport details checked twice." },
  { title: "Financial and job documents reviewed", text: "Bank statements, ITRs and salary slips looked over before you submit." },
  { title: "A checklist made for you", text: "Only what your case needs, in the right order." },
  { title: "Appointments and follow-ups", text: "We book slots where needed and keep you posted." },
  { title: "Travel add-ons", text: "Flights, hotels and travel insurance, if you want them." },
];

export const visaTips = [
  { title: "Apply early", text: "Appointment slots fill up in peak season." },
  { title: "Show strong ties", text: "Job, business and family proof make a stronger case." },
  { title: "Get insured", text: "Some countries require it; it is wise everywhere." },
  { title: "Keep plans simple", text: "A clear itinerary is easier to assess." },
];

export const visaFaqs: Faq[] = [
  { q: "Can you guarantee my visa?", a: "No one honestly can. Decisions are made only by the embassy or immigration authority. We help you submit a complete, well-prepared application." },
  { q: "How long does it take?", a: "It depends on the country, the season and appointment availability. We give you current guidance when you enquire, so apply as early as you can." },
  { q: "What will it cost?", a: "You pay the official government fee plus our service charge. We confirm both in writing before we start." },
  { q: "Do I need to visit your office?", a: "Usually not. Most of the work happens over WhatsApp and email. Some visas need you to attend biometrics or an interview in person." },
];
