import { IoIosArrowRoundBack } from "react-icons/io";

import { useNavigate } from "react-router";
import { motion } from "motion/react";

import { bkNotes, bkStats } from "../../utils/caseStudyData";
import CSStats from "../../components/CSStats";
import CSNotes from "../../components/CSNotes";
import { scrollVariants2 } from "../../utils/helper";
import ImageCarouselVerSecond from "../../components/ImageCarouselVerSecond";

function BKCaseStudy() {
  const navigate = useNavigate();

  return (
    <section className="h-full xl:max-w-289 mx-auto pt-10 pb-20 px-3 sm:px-10 xl:px-5">
      <div className="w-full h-full flex flex-col">
        {/* Back to home button */}
        <motion.button
          variants={scrollVariants2}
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
        <div className="pt-10 grow flex flex-col gap-30">
          {/* Project name, description, details and stack */}
          <div className="w-full flex flex-col gap-7 sm:gap-10">
            {/* Name and Description */}
            <div className="w-full flex flex-col gap-2">
              <h2 className="text-xl xs:text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="relative">
                  <motion.span
                    variants={scrollVariants2}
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
                      delay: 1.2,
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
                variants={scrollVariants2}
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
            <CSStats statsData={bkStats} />
          </div>

          {/* Project images */}
          <motion.div
            variants={scrollVariants2}
            initial="offscreen"
            animate="onscreen"
            //viewport={{ once: true, amount: "some" }}
            transition={{
              delay: 1,
              duration: 0.3,
              ease: "easeOut",
            }}
            className="w-full flex justify-center items-center"
          >
            <div className="w-full h-60 xss:h-70 xs:h-75 sms:w-120 sms:h-85 md:w-150 md:h-100 lg:w-200 lg:h-125 shadow-img-lg-box rounded-md bg-(--key-bgColorDark) p-2">
              <ImageCarouselVerSecond lable="bk" imgQuality="high" />
            </div>
          </motion.div>

          {/* Why I build it */}
          <CSNotes notes={bkNotes} />
        </div>
      </div>
    </section>
  );
}

export default BKCaseStudy;
