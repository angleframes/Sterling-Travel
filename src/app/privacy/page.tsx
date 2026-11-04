import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/detail/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={[
    { heading: "What we collect", text: "When you send an enquiry we collect the details you give us, such as your name, email address, phone number and travel plans." },
    { heading: "How we use it", text: "We use your details to respond to your enquiry and to arrange the services you ask for. We don't sell your personal data." },
    { heading: "Who we share it with", text: "Website forms are delivered through a third-party form provider. We share details with suppliers such as airlines, hotels and visa service providers only when this is needed for your trip." },
    { heading: "Keeping your data", text: "We keep your details only for as long as needed for these purposes and to meet legal requirements." },
    { heading: "Your choices", text: `To ask about, correct or delete your data, contact us at ${site.email}.` },
  ]} />;
}
