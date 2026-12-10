import { PiFoldersFill } from "react-icons/pi";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { useNavigate } from "react-router";
import ImageCarousel from "../../../components/ImageCarousel";
import { Fragment } from "react/jsx-runtime";
import { motion } from "motion/react";
import { useRef } from "react";

const bgKillaStack = ["full stack", "mern", "web app"];
const keytyppStack = ["frontend", "react", "tailwind"];

function Projects() {
  const navigate = useNavigate();

  return (
    <section
      id="work"
      className="mt-10 sm:mt-25 md:-mt-10 mb-10 lg:mb-40 xl:mb-20 xl:w-289 h-auto lg:h-screen mx-auto px-3 sm:px-10 xl:px-2 flex flex-col"
    >
      <h2 className="flex items-center gap-4 pt-10 pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold">
        <span>My Work</span>
        <PiFoldersFill />
      </h2>
      <div className="lg:grow md:px-5 pt-2 sm:pt-10 pb-2 sm:pb-10 flex flex-col gap-10 sm:gap-15">
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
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
              <a
                role="button"
                href="https://burger-killa.vercel.app/"
                target="blank"
                className="group unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center gap-1 w-17 sm:w-20">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Live
                  </span>
                  <HiMiniArrowSmallRight className="size-5 sm:size-6 group-hover:ml-1 transition-all duration-200 ease-in" />
                </span>
              </a>
              <button
                onClick={() => navigate("/work/burgerkilla")}
                className="group unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center gap-1 w-30 sm:w-35">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Case Study
                  </span>
                  <HiMiniArrowSmallRight className="size-5 sm:size-6 group-hover:ml-1 transition-all duration-200 ease-in" />
                </span>
              </button>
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
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mx-auto w-1/2 h-px bg-(--key-text-light)"
        />

        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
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
              <button className="group unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer">
                <span className="flex justify-center items-center gap-1 w-17 sm:w-20">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Live
                  </span>
                  <HiMiniArrowSmallRight className="size-5 sm:size-6 group-hover:ml-1 transition-all duration-200 ease-in" />
                </span>
              </button>
              <button
                onClick={() => navigate("/work/keytypp")}
                className="group unselectable bg-(--key-primary) text-(--key-text-icon) py-1.5 sm:py-2 px-2 sm:px-3 md:px-4 rounded-md shadow-primary-inset-light hover:bg-(--key-primary-light) hover:transition-all hover:duration-200 hover:ease-linear cursor-pointer"
              >
                <span className="flex justify-center items-center gap-1 w-30 sm:w-35">
                  <span className="tracking-wider font-semibold text-sm sm:text-[1rem]">
                    Case Study
                  </span>
                  <HiMiniArrowSmallRight className="size-5 sm:size-6 group-hover:ml-1 transition-all duration-200 ease-in" />
                </span>
              </button>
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
      </div>
    </section>
  );
}

export default Projects;
