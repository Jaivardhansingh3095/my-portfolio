import { RiArrowRightWideFill } from "react-icons/ri";
import { RiArrowLeftWideFill } from "react-icons/ri";

import { motion, AnimatePresence, type Variants } from "motion/react";
import { useState } from "react";
import { bkImages, keytyppImages } from "../utils/helper";

// Left, right and caraousel indicators dot button animation
const leftBtnVariant: Variants = {
  hide: { opacity: 0, x: -10 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  exit: { opacity: 0, x: -10, transition: { duration: 0.2 } },
};
const rightBtnVariant: Variants = {
  hide: { opacity: 0, x: 10 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  exit: { opacity: 0, x: 10, transition: { duration: 0.2, ease: "easeOut" } },
};
const caraouselDotsVariant: Variants = {
  hide: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.2, ease: "easeOut" } },
};

interface ImageCarouselVerSecondProps {
  lable: string;
  imgQuality: string;
}

function ImageCarouselVerSecond({
  lable,
  imgQuality,
}: ImageCarouselVerSecondProps) {
  const [imageFocus, setImageFocus] = useState<boolean>(false);
  const [curImg, setCurImg] = useState(0);

  const projectImages =
    lable === "bk" ? bkImages : lable === "keytypp" ? keytyppImages : [];

  function handleCurImg(val: number) {
    setCurImg((prev) => {
      const length = projectImages.length - 1;

      if (prev + val < 0) return length;
      if (prev + val > length) return 0;
      return prev + val;
    });
  }

  return (
    <div
      onMouseEnter={() => setImageFocus(true)}
      onMouseLeave={() => setImageFocus(false)}
      className="overflow-hidden w-full h-full bg-white rounded-lg flex justify-between relative"
    >
      {/* left button */}
      <AnimatePresence>
        {imageFocus && (
          <motion.div
            variants={leftBtnVariant}
            initial="hide"
            animate="show"
            exit="exit"
            onClick={() => handleCurImg(-1)}
            className="z-10 h-full w-[10%] bg-gray-100/30 flex justify-center items-center"
          >
            <button className="cursor-pointer group">
              <RiArrowLeftWideFill className="size-15 lg:size-20 fill-(--key-text-extra-plus-light) group-hover:fill-(--key-text-extra-light) transition-[fill] duration-300 ease-linear" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Caraousel indicators */}
      <AnimatePresence>
        {imageFocus && (
          <motion.div
            variants={caraouselDotsVariant}
            initial="hide"
            animate="show"
            exit="exit"
            className="z-10 h-full flex justify-center items-end pb-7"
          >
            <div className="flex justify-center items-center gap-1 w-full rounded-2xl ring-1 ring-gray-200 bg-gray-200/30 px-3 py-2">
              {projectImages.map((_, i) => (
                <span
                  key={`dot-${i}`}
                  onClick={() => setCurImg(i)}
                  className={`cursor-pointer w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full  ${curImg === i ? "bg-(--key-text-extra-light)" : "bg-(--key-text-extra-plus-light)"}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* right button */}
      <AnimatePresence>
        {imageFocus && (
          <motion.div
            variants={rightBtnVariant}
            initial="hide"
            animate="show"
            exit="exit"
            onClick={() => handleCurImg(1)}
            className="z-10 h-full w-[10%] bg-gray-100/30 flex justify-center items-center"
          >
            <button className="cursor-pointer group">
              <RiArrowRightWideFill className="size-15 lg:size-20 fill-(--key-text-extra-plus-light) group-hover:fill-(--key-text-extra-light) transition-[fill] duration-300 ease-linear" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Images */}
      <div className="absolute inset-0 w-full h-full z-1">
        <div className="w-full h-full relative">
          {projectImages.map((image, i) => (
            <motion.img
              key={i}
              initial={{
                opacity: curImg === i ? 1 : 0,
                translateX:
                  curImg === i
                    ? 0
                    : curImg > i
                      ? `-${100 * (curImg - i)}%`
                      : `${100 * (i - curImg)}%`,
              }}
              animate={{
                opacity: curImg === i ? 1 : 0,
                translateX:
                  curImg === i
                    ? 0
                    : curImg > i
                      ? `-${100 * (curImg - i)}%`
                      : `${100 * (i - curImg)}%`,
              }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="absolute inset-0 w-full h-full rounded-lg unselectable"
              src={imgQuality === "low" ? image.srcLow : image.srcHigh}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageCarouselVerSecond;
