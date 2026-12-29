import { BsDot } from "react-icons/bs";
import { IoIosArrowRoundBack } from "react-icons/io";
import { HiMiniArrowSmallRight } from "react-icons/hi2";

import { useNavigate } from "react-router";
import { motion, type Variants } from "motion/react";

import ImageCarousel from "../../components/ImageCarousel";
import { bkNotes } from "../../utils/caseStudyData";

const verVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
  },
};

function BKCaseStudy() {
  const navigate = useNavigate();

  return (
    <section className="h-full xl:max-w-289 mx-auto pt-10 pb-20 px-3 sm:px-10 xl:px-5">
      <div className="w-full h-full flex flex-col">
        {/* Back to home button */}
        <motion.button
          variants={verVariants}
          initial="offscreen"
          animate="onscreen"
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-0.5 text-(--key-text-extra-light) hover:text-(--key-text-dark) duration-200 ease-linear cursor-pointer"
        >
          <IoIosArrowRoundBack className="size-5" />
          <span className="text-sm">back</span>
        </motion.button>

        {/* Main content */}
        <div className="pt-10 grow flex flex-col gap-15">
          {/* Project name, description, details and stack */}
          <div className="w-full flex flex-col gap-7 sm:gap-10">
            {/* Name and Description */}
            <div className="w-full flex flex-col gap-2">
              <h2 className="text-xl xs:text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="relative">
                  <motion.span
                    variants={verVariants}
                    initial="offscreen"
                    animate="onscreen"
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      delay: 0.2,
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
                    Burger Killa
                  </motion.span>
                  <motion.img
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.3,
                      type: "spring",
                      damping: 20,
                      stiffness: 400,
                    }}
                    src="/img/burgerkilla/burger_icon.webp"
                    alt="burger killa icon"
                    className="w-7 h-5.5 xs:h-6 xs:w-8 md:w-10 md:h-7 lg:w-11 lg:h-8 absolute -right-10 md:-right-15 top-[50%] translate-y-[-50%]"
                  />
                </span>
              </h2>
              <motion.p
                variants={verVariants}
                initial="offscreen"
                animate="onscreen"
                transition={{
                  delay: 0.4,
                  duration: 0.3,
                  ease: "easeOut",
                }}
                className="text-sm md:text-[1rem] w-full sm:w-[90%] xl:w-[75%] text-wrap text-(--key-text-light) [word-spacing:2px]"
              >
                Burger Killa delivers gourmet burgers to your door via a fast
                MERN-stack web app—featuring JWT authentication, Razorpay
                checkouts, and Ola Maps for precise geolocation. A dedicated
                admin portal streamlines live order tracking, status updates,
                image-rich menu management, employee accounts, and
                profit/expense analytics.
              </motion.p>
            </div>

            {/* Stack and details */}
            <div className="w-full flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:gap-y-0 sm:gap-x-10 lg:gap-x-20   text-sm text-(--key-text-light)">
              <div className="flex flex-col gap-1 pl-1 sm:pl-5">
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.5,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  type
                </motion.span>
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.5,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="font-semibold "
                >
                  Web app
                </motion.span>
              </div>
              <div className="flex flex-col gap-1 pl-1 sm:pl-5">
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.5,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  date
                </motion.span>
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.5,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="font-semibold "
                >
                  May 2025
                </motion.span>
              </div>
              <div className="flex flex-col gap-1 sm:gap-1.5 pl-1 sm:pl-5 sm:border-t sm:border-(--key-text-extra-plus-light)">
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.7,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="sm:pt-3 "
                >
                  stack
                </motion.span>
                <motion.p
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.7,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="flex items-center gap-1 font-semibold flex-wrap"
                >
                  <span>MERN</span>
                  <BsDot />
                  <span>Ola maps</span>
                  <BsDot />
                  <span>Razorpay</span>
                  <BsDot />
                  <span>React Query</span>
                </motion.p>
              </div>
              <div className="flex flex-col gap-1 pl-1 sm:pl-5 sm:border-t sm:border-(--key-text-extra-plus-light)">
                <motion.span
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.7,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="sm:pt-3 "
                >
                  links
                </motion.span>
                <motion.div
                  variants={verVariants}
                  initial="offscreen"
                  animate="onscreen"
                  transition={{
                    delay: 0.7,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="flex items-center gap-5"
                >
                  <button className="group cursor-pointer flex items-center gap-1 pr-1 py-0.5 group-hover:text-(--key-text-dark) border-b hover:border-(--key-text-dark) transition-colors duration-300 ease-linear">
                    <span className="font-semibold">Live</span>
                    <HiMiniArrowSmallRight className="size-5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-in" />
                  </button>
                  <button className="group cursor-pointer flex items-center gap-1 pr-1 py-0.5 border-b hover:border-(--key-text-dark) transition-colors duration-300 ease-linear">
                    <span className="font-semibold group-hover:text-(--key-text-dark) transition-colors duration-200 ease-linear">
                      Code
                    </span>
                    <HiMiniArrowSmallRight className="size-5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-in" />
                  </button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Project images */}
          <div className="w-full flex justify-center items-center px-40">
            <div className="w-full">
              <ImageCarousel
                lable="bk"
                imgWidth="w-60 xs:w-80 sm:w-110"
                imgHeight="h-45 xs:h-60 sm:h-70"
                imgQuality="high"
              />
            </div>
          </div>

          {/* Why I build it */}
          <motion.div className="w-full flex flex-col gap-3 pt-5 pl-2 text-(--key-text-light) border-t border-(--key-text-extra-plus-light)">
            <motion.h4
              variants={verVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="font-semibold"
            >
              Why I built it
            </motion.h4>
            <div className="text-sm lg:text-[1rem] w-full sm:w-[90%] xl:w-[75%] text-wrap text-(--key-text-light) [word-spacing:2px] flex flex-col gap-2.5">
              {bkNotes.map((note, i) => {
                return (
                  <motion.p
                    variants={verVariants}
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    key={`bk${i + 1}`}
                  >
                    {note}
                  </motion.p>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default BKCaseStudy;
