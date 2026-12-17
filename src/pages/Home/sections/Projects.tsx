import { PiFoldersFill } from "react-icons/pi";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { useNavigate } from "react-router";
import ImageCarousel from "../../../components/ImageCarousel";
import { Fragment } from "react/jsx-runtime";
import { motion, type Variants } from "motion/react";

const bgKillaStack = ["full stack", "mern", "web app"];
const keytyppStack = ["frontend", "react", "tailwind"];

const divVariants: Variants = {
  offscreen: {
    y: 30,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
  },
};

function Projects() {
  const navigate = useNavigate();

  return (
    <motion.section
      id="work"
      className="mt-10 sm:mt-5 md:mt-0 xl:w-289 mx-auto px-3 sm:px-10 xl:px-2 pb-10 sm:pb-0 flex flex-col"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex items-center gap-4 pt-10 pb-5 md:pb-10 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold"
      >
        <span>My Work</span>
        <PiFoldersFill />
      </motion.h2>
      <motion.div className="lg:grow md:px-5 pt-2 sm:pt-10 pb-2 sm:pb-10 flex flex-col gap-10 md:gap-15">
        <motion.div
          variants={divVariants}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="w-full flex lg:flex-row flex-col lg:gap-0 gap-10"
        >
          <div className="flex-1/2 flex flex-col gap-3 sm:gap-5 py-2 px-1 md:px-3">
            <h3 className=" w-full flex flex-col sm:flex-row sm:items-end sm:justify-between">
              <span className="text-lg md:text-xl font-bold">Burger Killa</span>
              <span className="flex items-center gap-3">
                {bgKillaStack.map((val) => (
                  <Fragment key={val}>
                    <span className={`text-sm font-light`}>{val}</span>
                    {val !== "web app" && (
                      <span className="w-1 h-1 bg-(--key-text) rounded-full" />
                    )}
                  </Fragment>
                ))}
              </span>
            </h3>
            <p className="text-[11px] xs:text-sm lg:text-[1rem]">
              Burger Killa delivers gourmet burgers to your door via a fast
              MERN-stack web app, secured with JWT authentication and seamless
              Razorpay checkouts.
            </p>
            <div className="flex items-center gap-5">
              <motion.a
                role="button"
                href="https://burger-killa.vercel.app/"
                target="blank"
                whileHover="move"
                className="unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center w-17 sm:w-20">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Live
                  </span>
                  <motion.div
                    variants={{ move: { x: 5 } }}
                    initial={{ x: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <HiMiniArrowSmallRight className="size-5 sm:size-6" />
                  </motion.div>
                </span>
              </motion.a>
              <motion.button
                whileHover="move"
                onClick={() => navigate("/work/burgerkilla")}
                className="unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center w-30 sm:w-35">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Case Study
                  </span>
                  <motion.div
                    variants={{ move: { x: 5 } }}
                    initial={{ x: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <HiMiniArrowSmallRight className="size-5 sm:size-6 " />
                  </motion.div>
                </span>
              </motion.button>
            </div>
          </div>
          <div className="lg:flex-1/2">
            <ImageCarousel
              lable="bk"
              imgWidth="w-60 xs:w-80 sm:w-110"
              imgHeight="h-45 xs:h-60 sm:h-70"
              imgQuality="low"
            />
          </div>
        </motion.div>

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="mx-auto w-1/2 h-px bg-(--key-primary-light) shadow-project-border"
        />

        <motion.div
          variants={divVariants}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="w-full flex lg:flex-row flex-col lg:gap-0 gap-10"
        >
          <div className="flex-1/2 flex flex-col gap-3 sm:gap-5 py-2 px-1 md:px-3">
            <h3 className=" w-full flex flex-col sm:flex-row sm:items-end sm:justify-between">
              <span className="text-lg md:text-xl font-bold">KeyTypp</span>
              <span className="flex items-center gap-3">
                {keytyppStack.map((val) => (
                  <Fragment key={val}>
                    <span className={`text-sm font-light`}>{val}</span>
                    {val !== "tailwind" && (
                      <span className="w-1 h-1 bg-(--key-text) rounded-full" />
                    )}
                  </Fragment>
                ))}
              </span>
            </h3>
            <p className="text-[11px] xs:text-sm lg:text-[1rem]">
              Keytypp is a sleek typing practice web app featuring free,
              customizable keyboard components to boost your speed and accuracy.
            </p>
            <div className="flex items-center gap-5">
              <motion.a
                whileHover="move"
                className="unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center gap-1 w-17 sm:w-20">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Live
                  </span>
                  <motion.div
                    variants={{ move: { x: 5 } }}
                    initial={{ x: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <HiMiniArrowSmallRight className="size-5 sm:size-6" />
                  </motion.div>
                </span>
              </motion.a>
              <motion.button
                whileHover="move"
                onClick={() => navigate("/work/keytypp")}
                className="unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center gap-1 w-30 sm:w-35">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Case Study
                  </span>
                  <motion.div
                    variants={{ move: { x: 5 } }}
                    initial={{ x: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <HiMiniArrowSmallRight className="size-5 sm:size-6" />
                  </motion.div>
                </span>
              </motion.button>
            </div>
          </div>
          <div className="lg:flex-1/2">
            <ImageCarousel
              lable="keytypp"
              imgWidth="w-60 xs:w-80 sm:w-110"
              imgHeight="h-45 xs:h-60 sm:h-70"
              imgQuality="low"
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default Projects;
