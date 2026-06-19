"use client";

import { useRef } from "react";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import GrandBeach1 from "../../../public/wedding/grandbeach1.jpg";
import GrandBeach2 from "../../../public/wedding/grandbeach2.jpg";
import GrandBeach3 from "../../../public/wedding/grandbeach3.jpg";

const images = [GrandBeach1, GrandBeach2, GrandBeach3];

const slides = images.map((url, i) => (
  <Carousel.Slide key={`slides-${i}`}>
    <div className="relative rounded-md overflow-hidden">
      <Image
        src={url}
        alt={`Grand Beach Diamond Resort ${i + 1}`}
        height={683}
        width={1024}
      />
    </div>
  </Carousel.Slide>
));

export default function HotelCarousel() {
  const autoplay = useRef(Autoplay({ delay: 5000 }));

  return (
    <div className="w-full">
      <Carousel
        plugins={[autoplay.current]}
        onMouseEnter={autoplay.current.stop}
        onMouseLeave={() => autoplay.current.play()}
        slideGap="md"
      >
        {slides}
      </Carousel>
    </div>
  );
}
