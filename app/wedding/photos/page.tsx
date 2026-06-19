"use client";

import { useState, useEffect, useRef } from "react";
import Footer from "../components/footer";
import Header from "../components/header";
import Masonry from "react-masonry-css";
import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconSquareLetterX } from "@tabler/icons-react";

const images: string[] = [];
for (let i = 1; i <= 155; i++) {
  images.push(`cs-${i < 10 ? "00" : i < 100 ? "0" : ""}${i}.jpg`);
}

const breakpointColumnsObj = {
  default: 4,
  1000: 3,
  500: 2,
};

export default function Photos() {
  const [isMasonryLoaded, setIsMasonryLoaded] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [modalImgSrc, setModalImgSrc] = useState("");
  const [modalImgIndex, setModalImgIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setIsMasonryLoaded(true);
    }, 1000);
  }, []);

  const onClickImage = (
    e: React.MouseEvent<HTMLImageElement>,
    index: number,
  ) => {
    setModalImgIndex(index);
    setModalImgSrc(e.currentTarget.src);
    open();
  };

  const onTouchStartImage = (e: React.TouchEvent<HTMLImageElement>) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onTouchEndImage = (e: React.TouchEvent<HTMLImageElement>) => {
    const touchEnd = e.changedTouches[0].clientX;

    if (touchEnd < touchStartX) {
      onClickNext();
    } else if (touchEnd > touchStartX) {
      onClickPrev();
    }
  };

  const onClickPrev = () => {
    const currentIndex = modalImgIndex;
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setModalImgIndex(prevIndex);
    setModalImgSrc(`/wedding/${images[prevIndex]}`);
  };

  const onClickNext = () => {
    const currentIndex = modalImgIndex;
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setModalImgIndex(nextIndex);
    setModalImgSrc(`/wedding/${images[nextIndex]}`);
  };

  const renderGalleryItems = images.map((image, index) => (
    <div
      key={index}
      className="grid-item cursor-pointer rounded-md overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/wedding/${image}`}
        alt={`Photo ${index + 1}`}
        className="block"
        onClick={(e) => onClickImage(e, index)}
      />
    </div>
  ));

  return (
    <div className="flex items-center flex-col mt-10 md:mt-20 pb-5">
      <div className="w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md pb-30">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
          <div
            className={`flex items-center h-64 justify-center ${isMasonryLoaded ? "hidden" : "block"}`}
          >
            <div className="loader"></div>
          </div>
          <div
            className={`${isMasonryLoaded ? "block" : "hidden"} transition-all px-4 mt-10`}
          >
            <Masonry
              breakpointCols={breakpointColumnsObj}
              className="my-masonry-grid"
              columnClassName="my-masonry-grid_column"
            >
              {renderGalleryItems}
            </Masonry>
          </div>
        </div>
      </div>
      <Footer />

      <Modal.Root opened={opened} onClose={close} size="auto" centered>
        <Modal.Overlay />
        <Modal.Content>
          <Modal.Body>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={modalImgSrc}
                alt="Modal Image"
                className="w-full h-auto modal-max-height"
                onTouchStart={(e) => onTouchStartImage(e)}
                onTouchEnd={(e) => onTouchEndImage(e)}
              />
            </div>
          </Modal.Body>
        </Modal.Content>
        <div className={`relative z-9999 ${opened ? "block" : "hidden"}`}>
          <div className="fixed left-4 text-white z-9999 top-2">
            {modalImgIndex + 1} / {images.length}
          </div>
          <div
            className="fixed right-4 text-white z-9999 top-2 transition-colors hover:text-gray-300 cursor-pointer"
            onClick={close}
          >
            <IconSquareLetterX />
          </div>
          <div
            className="fixed left-2 left-right-arrows bg-white rounded-full w-10 h-10 items-center justify-center cursor-pointer text-2xl leading-0 hidden md:flex transition-colors hover:bg-gray-200"
            onClick={onClickPrev}
          >
            &lsaquo;
          </div>
          <div
            className="fixed right-2 left-right-arrows bg-white rounded-full w-10 h-10  items-center justify-center cursor-pointer text-2xl leading-0 hidden md:flex transition-colors hover:bg-gray-200"
            onClick={onClickNext}
          >
            &rsaquo;
          </div>
        </div>
      </Modal.Root>
    </div>
  );
}
