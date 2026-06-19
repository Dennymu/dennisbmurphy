"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="pt-2">
      <Link href="/wedding">
        <div className="w-[75px] h-[75px] relative m-auto">
          <Image
            src="/wedding/nicoleanddennis.png"
            alt="Nicole and Dennis Logo"
            height={75}
            width={75}
            loading="eager"
          />
        </div>
      </Link>
      <nav className="w-full h-16 flex items-center justify-center gap-3 md:gap-8">
        <Link
          href="/wedding/faqs"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("faqs") ? "underline" : ""}`}
        >
          FAQs
        </Link>
        <Link
          href="/wedding/rsvp"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("rsvp") ? "underline" : ""}`}
        >
          RSVP
        </Link>
        <Link
          href="/wedding/schedule"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("schedule") ? "underline" : ""}`}
        >
          Schedule
        </Link>
        <Link
          href="/wedding/venue"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("venue") ? "underline" : ""}`}
        >
          Venue
        </Link>
        <Link
          href="/wedding/hotel"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("hotel") ? "underline" : ""}`}
        >
          Hotel
        </Link>
        <a
          href="/wedding/photos"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("photos") ? "underline" : ""}`}
        >
          Photos
        </a>
        <Link
          href="/wedding/videos"
          className={`text-sm md:text-2xl font-bold hover:text-wedding-hover transition-colors ${pathname.toLowerCase().includes("videos") ? "underline" : ""}`}
        >
          Videos
        </Link>
      </nav>
    </div>
  );
}
