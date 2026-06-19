"use client";

import { usePathname } from "next/navigation";

const headerMessage: { [key: string]: string } = {
  "/wedding": "This is us",
  "/wedding/faqs": "Frequently Asked Questions",
  "/wedding/hotel": "Grand Beach Diamond Resort",
  "/wedding/photos": "Photos",
  "/wedding/schedule": "Wedding Schedule",
  "/wedding/venue": "Paradise Cove",
  "/wedding/videos": "Videos",
  "/wedding/rsvp": "RSVP",
};

export default function Header() {
  const pathname = usePathname();

  return (
    <h2
      className={`${pathname == "/wedding" ? "text-5xl" : "text-3xl"} uppercase flex justify-center italic text-center`}
    >
      {headerMessage[pathname] || "Header"}
    </h2>
  );
}
