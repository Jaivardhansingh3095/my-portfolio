import { useState } from "react";
import { motion } from "motion/react";
import { label } from "motion/react-client";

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

const keytyppImages: { srcLow: string; srcHigh: string; alt: string }[] = [
  {
    srcLow: "/img/keytypp/keytypp_home_low.webp",
    srcHigh: "/img/keytypp/keytypp_home_high.webp",
    alt: "keytypp home page",
  },
  {
    srcLow: "/img/keytypp/keytypp_home_theme_low.webp",
    srcHigh: "/img/keytypp/keytypp_home_theme_high.webp",
    alt: "keytypp new theme home page",
  },
  {
    srcLow: "/img/keytypp/keytypp_setting_low.webp",
    srcHigh: "/img/keytypp/keytypp_setting_high.webp",
    alt: "keytypp setting page",
  },
  {
    srcLow: "/img/keytypp/keytypp_custom_text_low.webp",
    srcHigh: "/img/keytypp/keytypp_custom_text_high.webp",
    alt: "keytypp custom text modal",
  },
  {
    srcLow: "/img/keytypp/keytypp_test_duration_low.webp",
    srcHigh: "/img/keytypp/keytypp_test_duration_high.webp",
    alt: "keytypp test duration modal",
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
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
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
