import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/detail/LegalPage";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" sections={[
    { heading: "About these terms", text: `These terms apply to your use of the ${site.name} website and to enquiries you make through it.` },
    { heading: "Enquiries are not bookings", text: "Sending an enquiry does not create a booking or a contract. A booking is made only when you accept a written quote and meet its payment terms." },
    { heading: "Prices and availability", text: "Prices and departure dates shown on this website are a guide. Your written quote confirms the actual price, inclusions and availability." },
    { heading: "Visas and travel documents", text: "You are responsible for holding valid travel documents. We can offer assistance, but visa decisions are made solely by the relevant authorities." },
    { heading: "Cancellations and changes", text: "Cancellation and change terms vary by product. They are stated in your quote and should be read before you pay." },
    { heading: "Contact", text: `Questions about these terms can be sent to ${site.email}.` },
  ]} />;
}
