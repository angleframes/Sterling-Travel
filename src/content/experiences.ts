import { media } from "./media";
import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "plan-a-short-trip", title: "How to Plan a Short Trip Abroad from Kerala", image: media.suitcase, readMins: 3,
    excerpt: "Five things to check before booking a long-weekend escape.",
    sections: [
      { heading: "Start with your passport", text: "Some countries let Indian passport holders in on arrival or with an e-visa, others need an embassy appointment weeks ahead. Check before you fall in love with a destination." },
      { heading: "Count door-to-door time", text: "A four-hour flight from Kochi or Trivandrum still takes most of a day door to door. For a short trip, stay within a five-hour flight." },
      { heading: "Avoid peak dates, if you can", text: "Fares climb quickly around Onam, Christmas and school holidays. Travelling even a day earlier can save money." },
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
      { heading: "Show your ties", text: "Your job, business, property and funds help show that you intend to return to India." },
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
  { name: "Your traveller's name", place: "Kochi", trip: "Holiday", text: "A real review from a Sterling Travels guest goes here, with their consent.", sample: true },
  { name: "Your traveller's name", place: "Thrissur", trip: "Visa", text: "Use this space for a short quote about a visa or holiday you arranged.", sample: true },
  { name: "Your traveller's name", place: "Kozhikode", trip: "Group tour", text: "Replace this text in src/content/experiences.ts when you have reviews to share.", sample: true },
];
