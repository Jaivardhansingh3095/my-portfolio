import { useState } from "react";
import { motion } from "motion/react";
import { bkImages, keytyppImages } from "../utils/helper";

function ImageCarousel({
  lable,
  imgWidth,
  imgHeight,
  imgQuality,
}: {
  lable: string;
  imgWidth: string;
  imgHeight: string;
  imgQuality: string;
}) {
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
    <div className="w-full h-full flex justify-center items-center gap-3">
      <span
        role="button"
        onClick={() => handleCurImg(-1)}
        className="hidden xs:inline-block unselectable py-2 px-3.5 bg-white rounded-full shadow-img-lr text-(--key-primary) text-sm cursor-pointer hover:shadow-img-l-hover transition-all duration-300 ease-linear"
      >
        {"<"}
      </span>
      <div
        className={`${imgWidth ? imgWidth : "w-110"} ${imgHeight ? imgHeight : "h-70"} rounded-sm ring-2 ring-(--key-primary) overflow-hidden relative`}
      >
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
            className="absolute inset-0 w-full h-full rounded-sm unselectable"
            src={imgQuality === "low" ? image.srcLow : image.srcHigh}
          />
        ))}
      </div>

      <span
        role="button"
        onClick={() => handleCurImg(1)}
        className="hidden xs:inline-block unselectable py-2 px-3.5 bg-white rounded-full shadow-img-lr text-(--key-primary) text-sm cursor-pointer hover:shadow-img-r-hover transition-all duration-300 ease-linear"
      >
        {">"}
      </span>
    </div>
  );
}

export default ImageCarousel;
