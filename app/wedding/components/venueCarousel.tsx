"use client";

import { useRef } from "react";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import ParadiseCove1 from "../../../public/wedding/pc1.jpg";
import ParadiseCove2 from "../../../public/wedding/pc2.jpg";
import ParadiseCove3 from "../../../public/wedding/pc3.jpg";

const images = [ParadiseCove1, ParadiseCove2, ParadiseCove3];

const slides = images.map((url, i) => (
  <Carousel.Slide key={`slides-${i}`}>
    <div className="relative rounded-md overflow-hidden">
      <Image src={url} alt={`Paradise Cove ${i + 1}`} />
    </div>
  </Carousel.Slide>
));

export default function VenueCarousel() {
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
