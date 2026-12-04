import { useState } from "react";
import { motion } from "motion/react";

const bkImages: { srcLow: string; srcHigh: string; alt: string }[] = [
  {
    srcLow: "/img/burgerkilla/bk_home_low.webp",
    srcHigh: "/img/burgerkilla/bk_home_high.webp",
    alt: "burger killa home page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_about_low.webp",
    srcHigh: "/img/burgerkilla/bk_about_high.webp",
    alt: "burger killa about page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_menu_low.webp",
    srcHigh: "/img/burgerkilla/bk_menu_high.webp",
    alt: "burger killa menu page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_login_low.webp",
    srcHigh: "/img/burgerkilla/bk_login_high.webp",
    alt: "burger killa login page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_address_low.webp",
    srcHigh: "/img/burgerkilla/bk_address_high.webp",
    alt: "burger killa address page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_checkout_low.webp",
    srcHigh: "/img/burgerkilla/bk_checkout_high.webp",
    alt: "burger killa checkout page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_payment_low.webp",
    srcHigh: "/img/burgerkilla/bk_payment_high.webp",
    alt: "burger killa payment page image",
  },
];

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

  const projectImages = lable === "bk" ? bkImages : [];

  function handleCurImg(val: number) {
    setCurImg((prev) => {
      const length = projectImages.length - 1;

      if (prev + val < 0) return length;
      if (prev + val > length) return 0;
      return prev + val;
    });
  }

  console.log(curImg);

  return (
    <div className="w-full h-full flex justify-center items-center gap-3">
      <span
        role="button"
        onClick={() => handleCurImg(-1)}
        className=" py-2 px-3.5 bg-white rounded-full shadow-img-lr text-(--key-primary) text-sm cursor-pointer hover:shadow-img-l-hover transition-all duration-300 ease-linear"
      >
        {"<"}
      </span>
      <div
        className={`${imgWidth ? imgWidth : "w-110"} ${imgHeight ? imgHeight : "h-70"} rounded-sm ring-2 ring-(--key-primary) overflow-hidden`}
      >
        {projectImages.map((image, i) => (
          <motion.img
            key={i}
            initial={{
              opacity: curImg === i ? 1 : 0,
              translateX:
                curImg === i ? 0 : curImg < i ? `-${100 * i}%` : `${100 * i}%`,
            }}
            className="w-full h-full rounded-sm"
            src={imgQuality === "low" ? image.srcLow : image.srcHigh}
          />
        ))}
      </div>

      <span
        role="button"
        onClick={() => handleCurImg(1)}
        className=" py-2 px-3.5 bg-white rounded-full shadow-img-lr text-(--key-primary) text-sm cursor-pointer hover:shadow-img-r-hover transition-all duration-300 ease-linear"
      >
        {">"}
      </span>
    </div>
  );
}

export default ImageCarousel;
