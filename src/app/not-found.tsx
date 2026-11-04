import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pb-16 pt-[170px] text-center">
      <div className="wrap max-w-xl!">
        <Compass size={54} className="mx-auto text-red" aria-hidden />
        <h1 className="h1 mt-4">This Page Took a <span className="accent">Wrong Turn</span></h1>
        <p className="mt-3 text-[17px]">We couldn't find that page. Try one of these instead.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">Back to Home</Link>
          <Link href="/search" className="btn btn-outline">Search the Site</Link>
        </div>
      </div>
    </section>
  );
}
