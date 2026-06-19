"use client";

import Footer from "../components/footer";
import Header from "../components/header";
import { Carousel } from "@mantine/carousel";

export default function Videos() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6 text-center">
          <Header />
          <div className="mt-10 max-w-100 mx-auto">
            <Carousel
              withIndicators
              emblaOptions={{
                loop: true,
                dragFree: false,
                align: "center",
              }}
            >
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/0B4oXkFmOqE"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/hHpgQ-aSgo0"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/e15NKYyWKUE"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/8ujFNRNszoY"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/i1d_mDTsczI"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/D7pGlRECJHE"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/9fJbxfrxY7o"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/eD965i_uZ8o"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
              <Carousel.Slide>
                <div className="flex items-center justify-center">
                  <iframe
                    width="300"
                    height="560"
                    src="https://www.youtube.com/embed/W8zprZ7pCfI"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              </Carousel.Slide>
            </Carousel>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
