import { MdLocationOn } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import { BiLogoLinkedin } from "react-icons/bi";
import { AiFillMail } from "react-icons/ai";

import { motion } from "motion/react";

const message = "Jaipur • Open to Full-Time • Willing to Relocate";

function Hero() {
  return (
    <section className="max-w-289 h-auto md:h-[95vh] mx-auto px-3 sm:px-10 xl:px-2 flex md:flex-row flex-col">
      {/* Introduction */}
      <div className="md:flex-2/5 xl:flex-1/2 h-full flex flex-col pt-15 sm:pt-30">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="px-5 sm:px-15 md:px-0 text-center md:text-left w-full text-2xl md:text-xl lg:text-2xl xl:text-4xl font-semibold font-outfit [word-spacing:2px]"
        >
          Pragmatic{" "}
          <span className="text-transparent bg-clip-text bg-linear-180 from-0% from-(--key-primary-from) via-50% via-(--key-primary-dark) to-100% to-(--key-primary-to)">
            full-stack developer
          </span>{" "}
          who knows how software breaks.
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3, ease: "easeOut" }}
          className="text-center md:text-left px-5 sm:px-15 md:px-0 text-sm lg:text-[1rem] xl:text-lg mt-5 md:pr-1 lg:pr-5 font-dmsans font-extralight [word-spacing:1px]"
        >
          Hi, I’m Jaivardhan, a full-stack developer leveraging hands-on
          technical support experience to build intuitive frontends and
          resilient backends.
        </motion.p>

        {/* Resume and Hire buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3, ease: "easeOut" }}
          className="text-sm sm:text-[1rem] lg:text-lg mt-10 lg:mt-15 flex justify-center md:justify-start items-center gap-5 lg:gap-10"
        >
          <motion.button
            whileHover="hover"
            className="overflow-hidden unselectable py-2.5 sm:py-3 px-5 sm:px-7 lg:px-10 bg-(--key-primary) font-semibold text-white tracking-wider text-shadow-2xs text-shadow-gray-950 rounded-sm shadow-primary-inset cursor-pointer relative hover:-translate-y-px active:translate-y-0 transition-all duration-200 ease-out"
          >
            <span className="relative z-10">Resume</span>
            <motion.span
              variants={{
                hover: {
                  x: "200%",
                  opacity: 1,
                },
              }}
              initial={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeIn" }}
              className="absolute inset-0 w-full h-full -skew-x-12 bg-shimmer-gradient pointer-events-none"
            />
          </motion.button>
          <motion.button
            whileHover="hover"
            className="overflow-hidden unselectable py-2.5 sm:py-3 px-5 sm:px-7 lg:px-10 bg-gray-50 font-semibold text-(--key-primary-to) hover:text-white tracking-wider rounded-sm shadow-hire-inset cursor-pointer relative  transition-all duration-400 ease-out"
          >
            <span className="relative z-10">Hire Me!</span>
            <motion.span
              variants={{
                hover: { y: 0, opacity: 1 },
              }}
              initial={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.2, ease: "linear" }}
              className="absolute inset-0 w-full h-full bg-(--key-primary) shadow-primary-inset"
            />
          </motion.button>
        </motion.div>

        {/* Social media connect buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.3, ease: "easeOut" }}
          className="unselectable mt-15 md:mt-20 lg:mt-25 flex justify-center md:justify-start items-center gap-3"
        >
          <motion.div
            role="button"
            layout
            whileHover="hover"
            initial="initial"
            variants={{
              initial: { width: "32px" },
              hover: { width: "90px" },
            }}
            transition={{ type: "spring", stiffness: 700, damping: 50 }}
            className="cursor-pointer pl-1.5 py-1 flex items-center gap-2 bg-(--key-text-light) text-(--key-text-icon) rounded-full overflow-hidden whitespace-nowrap"
          >
            <FaGithub className="size-5 shrink-0" />

            <motion.span
              variants={{
                initial: { opacity: 0, width: 0, x: -10 },
                hover: { opacity: 1, width: "auto", x: 0 },
              }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden pr-1"
            >
              Github
            </motion.span>
          </motion.div>

          <motion.div
            role="button"
            layout
            whileHover="hover"
            initial="initial"
            variants={{
              initial: { width: "32px" },
              hover: { width: "100px" },
            }}
            transition={{ type: "spring", stiffness: 700, damping: 50 }}
            className="cursor-pointer pl-1.5 py-1 flex items-center gap-2 bg-(--key-text-light) text-(--key-text-icon) rounded-full overflow-hidden whitespace-nowrap"
          >
            <BiLogoLinkedin className="size-5 shrink-0" />

            <motion.span
              variants={{
                initial: { opacity: 0, width: 0, x: -10 },
                hover: { opacity: 1, width: "auto", x: 0 },
              }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden pr-1"
            >
              Linkedin
            </motion.span>
          </motion.div>

          <motion.div
            role="button"
            layout
            whileHover="hover"
            initial="initial"
            variants={{
              initial: { width: "32px" },
              hover: { width: "80px" },
            }}
            transition={{ type: "spring", stiffness: 700, damping: 50 }}
            className="cursor-pointer pl-1.5 py-1 flex items-center gap-2 bg-(--key-text-light) text-(--key-text-icon) rounded-full overflow-hidden whitespace-nowrap"
          >
            <AiFillMail className="size-5 shrink-0" />

            <motion.span
              variants={{
                initial: { opacity: 0, width: 0, x: -10 },
                hover: { opacity: 1, width: "auto", x: 0 },
              }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden pr-1"
            >
              Email
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Location and info */}
        <motion.p
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.1, delay: 0.7, ease: "easeOut" }}
          className="mt-5 md:mt-3 lg:mt-5 font-semibold text-(--key-text-light) flex gap-2 justify-center md:justify-start items-center md:items-start lg:items-center text-xs lg:text-sm"
        >
          <MdLocationOn className="fill-(--key-primary-dark) md:size-5 lg:size-4" />
          <motion.span
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            initial="hidden"
            animate="visible"
            transition={{
              delay: 0.9,
              staggerChildren: 0.04,
              ease: "linear",
            }}
            className="[word-spacing:3px]"
          >
            {message.split("").map((ch, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, display: "none" },
                  visible: { opacity: 1, display: "inline" },
                }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.span>
        </motion.p>
      </div>

      {/* Shader Image */}
      <div className="md:flex-3/5 xl:flex-1/2 h-full"></div>
    </section>
  );
}

export default Hero;
