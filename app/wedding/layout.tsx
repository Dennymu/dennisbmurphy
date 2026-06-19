import type { Metadata } from "next";
import { Roboto_Slab } from "next/font/google";
import "./wedding.css";
import Nav from "./components/nav";

const robotoSlab = Roboto_Slab({});

export const metadata: Metadata = {
  title: "Nicole & Dennis",
  description: "Our wedding website",
};

export default function WeddingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${robotoSlab.className} bg-[url('/wedding/beach-frame.png')] bg-center bg-cover bg-no-repeat min-h-screen pb-5`}
    >
      <div className="z-1 relative">
        <Nav />
        <div>{children}</div>
      </div>
      <video
        className="bg-video"
        src="/wedding/beach.mp4"
        autoPlay
        loop
        muted
      />
    </div>
  );
}
