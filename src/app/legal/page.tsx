import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/detail/LegalPage";

export const metadata: Metadata = { title: "Legal" };

export default function LegalInfoPage() {
  return <LegalPage title="Legal Information" sections={[
    { heading: "Company", text: `This website is operated by ${site.legalName}. Add your registered name, trade licence number and registered address here.` },
    { heading: "Photography", text: "Photographs are used under the licence of their source or are owned by the company. See the image list in the project's README for sources." },
    { heading: "Accuracy", text: "We work to keep this website accurate, but travel information changes. Please confirm important details with us before relying on them." },
    { heading: "Links", text: "Links to other websites are provided for convenience. We are not responsible for their content." },
  ]} />;
}
