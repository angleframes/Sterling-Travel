import { media } from "./media";
import type { Service } from "./types";

/**
 * The six service pages. These describe what Sterling does, so keep only what is true.
 * Each entry creates /services/<slug> automatically.
 */
export const services: Service[] = [
  {
    slug: "visa-assistance",
    name: "Visa Assistance",
    short: "Tourist, business and family-visit visas for 100+ countries.",
    icon: "stamp",
    image: media.passportStamps,
    intro: "Visa rules differ by country, purpose and season. We check the current route for your passport, give you a checklist made for your case and review every document before it goes in.",
    offers: [
      { title: "Tourist and family visits", text: "Short-stay visas for holidays and visiting relatives abroad." },
      { title: "Schengen visas", text: "We help you pick the right country to apply through and book your appointment." },
      { title: "Business visits", text: "Meetings, trade fairs and conferences, with invitation letters checked." },
      { title: "e-Visas", text: "Online applications filed carefully, with names and dates checked twice." },
    ],
    steps: [
      { title: "Tell us your trip", text: "Destination, dates and purpose." },
      { title: "Get your checklist", text: "Only what your case needs." },
      { title: "We review and file", text: "Then keep you updated until the decision." },
    ],
    faqs: [
      { q: "Can you guarantee approval?", a: "No. Only the embassy or immigration authority decides. We make sure your application is complete and consistent." },
      { q: "Which countries do you cover?", a: "We help with visas for more than 100 countries. See the full list on our Visa page." },
    ],
    cta: { label: "Browse visa countries", href: "/visa" },
  },
  {
    slug: "holidays",
    name: "Holidays",
    short: "International and Indian holidays, planned around you.",
    icon: "map",
    image: media.maldives,
    intro: "From a long weekend in Munnar to three weeks across Europe, we plan the flights, stays, transfers and sightseeing so that you only have to pack.",
    offers: [
      { title: "Tailor-made trips", text: "Your dates, your pace, your budget." },
      { title: "Group tours", text: "Fixed departures with a tour manager and like-minded travellers." },
      { title: "Honeymoons", text: "Private, unhurried trips with the little extras that matter." },
      { title: "Pilgrimages", text: "Umrah, Holy Land and temple journeys, carefully arranged." },
    ],
    steps: [
      { title: "Share your idea", text: "Even a rough one is fine." },
      { title: "Get a written plan", text: "Day-by-day itinerary and a clear price." },
      { title: "Travel with support", text: "We're a WhatsApp message away while you're away." },
    ],
    faqs: [
      { q: "Do you only sell packages?", a: "No. Every package can be changed, and we build trips from scratch too." },
      { q: "Is the visa included?", a: "We can add visa assistance to any international holiday. Your quote shows exactly what is included." },
    ],
    cta: { label: "Explore holidays", href: "/holidays" },
  },
  {
    slug: "flight-booking",
    name: "Flight Booking",
    short: "Domestic and international fares, with a person to call.",
    icon: "plane",
    image: media.plane,
    intro: "We compare routes and fares across airlines and help with the details booking sites leave to you: baggage, seat choice, name corrections and date changes.",
    offers: [
      { title: "International flights", text: "Gulf, Asia, Europe and beyond, from Kochi, Trivandrum, Kozhikode and Kannur." },
      { title: "Domestic flights", text: "Quick fares across India." },
      { title: "Group bookings", text: "Families, weddings, pilgrim and student groups." },
      { title: "Changes and cancellations", text: "We deal with the airline for you." },
    ],
    steps: [
      { title: "Send your route", text: "From, to, dates and number of travellers." },
      { title: "Compare options", text: "We share the best fares and timings we find." },
      { title: "Get your e-ticket", text: "Confirmed by email and WhatsApp." },
    ],
    faqs: [
      { q: "Are your fares cheaper than online?", a: "Sometimes, especially for groups. Either way, you get a person who can help when plans change." },
      { q: "Can you book one-way or multi-city trips?", a: "Yes, any combination of routes." },
    ],
    cta: { label: "Ask for a fare", href: "/enquiry?about=Flight%20booking" },
  },
  {
    slug: "hotel-booking",
    name: "Hotel & Resort Booking",
    short: "Stays that suit your trip, from city hotels to island resorts.",
    icon: "hotel",
    image: media.maldives2,
    intro: "Tell us what matters to you, whether that's location, budget, a pool or a sea view, and we'll suggest stays that fit, with clear cancellation terms.",
    offers: [
      { title: "City hotels", text: "Well located for sightseeing and transport." },
      { title: "Beach and island resorts", text: "Maldives, Bali, Thailand and more." },
      { title: "Kerala stays", text: "Houseboats, hill resorts and heritage homes." },
      { title: "Long and group stays", text: "Serviced apartments and room blocks." },
    ],
    steps: [
      { title: "Share your dates", text: "And the kind of stay you like." },
      { title: "Pick from a shortlist", text: "With photos, location and terms." },
      { title: "Get your voucher", text: "Ready for check-in." },
    ],
    faqs: [{ q: "Can I book a hotel without flights?", a: "Yes. You can book any service on its own." }],
    cta: { label: "Find a stay", href: "/enquiry?about=Hotel%20booking" },
  },
  {
    slug: "document-attestation",
    name: "Document Attestation",
    short: "Certificate attestation and apostille for work, study and family visas.",
    icon: "attest",
    image: media.laptop,
    intro: "Moving abroad for work or study often needs your certificates attested or apostilled. We explain which stamps you need for your destination and help you through each stage.",
    offers: [
      { title: "Educational certificates", text: "Degree, diploma and school certificates." },
      { title: "Personal documents", text: "Birth and marriage certificates and more." },
      { title: "Commercial documents", text: "Company and trade papers." },
      { title: "Apostille", text: "For countries that accept the apostille convention." },
    ],
    steps: [
      { title: "Tell us the country", text: "And what the documents are for." },
      { title: "Get the route", text: "Which offices are involved, and in what order." },
      { title: "Hand over and track", text: "We keep you updated at each stage." },
    ],
    faqs: [{ q: "How long does attestation take?", a: "It depends on the document and the authorities involved. We give you a realistic estimate when you enquire." }],
    cta: { label: "Ask about attestation", href: "/enquiry?about=Document%20attestation" },
  },
  {
    slug: "travel-insurance",
    name: "Travel Insurance",
    short: "Cover for medical costs, delays and lost baggage.",
    icon: "insurance",
    image: media.suitcase,
    intro: "Some visas require travel insurance, and every trip is better with it. We help you choose cover that meets visa rules and suits how you travel.",
    offers: [
      { title: "Schengen-compliant cover", text: "Meets the visa requirement for Europe." },
      { title: "Single trip", text: "For one holiday or business trip." },
      { title: "Multi-trip", text: "For frequent travellers." },
      { title: "Senior travellers", text: "Options for older travellers." },
    ],
    steps: [
      { title: "Share trip details", text: "Destination, dates and travellers' ages." },
      { title: "Compare plans", text: "We explain what each one covers." },
      { title: "Get your policy", text: "Emailed to you before you fly." },
    ],
    faqs: [{ q: "Who provides the insurance?", a: "Policies are issued by licensed insurers. We help you compare and buy, and the insurer handles claims." }],
    cta: { label: "Get a quote", href: "/enquiry?about=Travel%20insurance" },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
