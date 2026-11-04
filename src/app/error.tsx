"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid min-h-[80vh] place-items-center pb-16 pt-[170px] text-center">
      <div className="wrap max-w-xl!" role="alert">
        <AlertTriangle size={50} className="mx-auto text-red" aria-hidden />
        <h1 className="h1 mt-4">Something Went Wrong</h1>
        <p className="mt-3 text-[17px]">This page couldn't load. Please try again.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={reset} className="btn btn-primary">Try Again</button>
          <Link href="/" className="btn btn-outline">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
