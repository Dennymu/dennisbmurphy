"use client";

import { usePathname } from "next/navigation";

const footerMessage: { [key: string]: string } = {
  "/wedding": "Bis später!",
  "/wedding/faqs": "Good luck. And may the force be with you.",
  "/wedding/hotel": "¡Buen viaje!",
  "/wedding/photos": "May your voyage find harbour!",
  "/wedding/schedule": "Viel Spaß!",
  "/wedding/venue": "Bon voyage!",
  "/wedding/videos": "Live long and prosper!",
  "/wedding/rsvp": "Something happens and I'm head over heels!",
};

export default function Footer() {
  const pathname = usePathname();

  return (
    <div className="italic justify-center flex mt-15 pb-6 font-bold">
      {footerMessage[pathname] || "Bis später"}
    </div>
  );
}
