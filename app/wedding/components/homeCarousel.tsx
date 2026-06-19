"use client";

import { useRef } from "react";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Nandd1 from "../../../public/wedding/nandd1.jpg";
import Nandd2 from "../../../public/wedding/nandd2.jpg";
import Nandd3 from "../../../public/wedding/nandd3.jpg";
import Nandd4 from "../../../public/wedding/nandd4.jpg";
import Nandd5 from "../../../public/wedding/nandd5.jpg";
import Nandd6 from "../../../public/wedding/nandd6.jpg";
import Nandd7 from "../../../public/wedding/nandd7.jpg";
import Nandd8 from "../../../public/wedding/nandd8.jpg";
import Nandd9 from "../../../public/wedding/nandd9.jpg";
import Nandd10 from "../../../public/wedding/nandd10.jpg";
import Nandd11 from "../../../public/wedding/nandd11.jpg";
import Nandd12 from "../../../public/wedding/nandd12.jpg";

const images = [
  Nandd1,
  Nandd2,
  Nandd3,
  Nandd4,
  Nandd5,
  Nandd6,
  Nandd7,
  Nandd8,
  Nandd9,
  Nandd10,
  Nandd11,
  Nandd12,
];

const slides = images.map((url, i) => (
  <Carousel.Slide key={`slides-${i}`}>
    <div className="relative rounded-md overflow-hidden">
      <Image src={url} alt={`Nicole and Dennis Logo ${i + 1}`} />
    </div>
  </Carousel.Slide>
));

export default function HomeCarousel() {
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
