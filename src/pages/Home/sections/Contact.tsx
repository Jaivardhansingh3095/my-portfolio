import { MdOutlineContentCopy } from "react-icons/md";

import { motion, type Variants } from "motion/react";

const divVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function Contact() {
  return (
    <section
      id="connect"
      className="w-full xl:w-289 mx-auto px-3 pt-5 pb-15 md:pt-25 sm:px-10 xl:px-2 flex flex-col"
    >
      <div className="grow flex flex-col justify-center items-center gap-15 py-10">
        <motion.h3
          variants={divVariants}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: "some" }}
          className="text-xl md:text-2xl flex flex-col justify-center items-center gap-2"
        >
          <span className="text-center">
            Have a{" "}
            <span className="text-transparent bg-clip-text bg-linear-180 from-0% from-(--key-primary-from) via-50% via-(--key-primary-dark) to-100% to-(--key-primary-to) text-shadow-tooltip font-bold tracking-wide">
              role
            </span>{" "}
            or project in mind?
          </span>
          <span>
            Drop a{" "}
            <span className="font-bold text-transparent bg-clip-text bg-linear-180 from-0% from-(--key-primary-from) via-50% via-(--key-primary-dark) to-100% to-(--key-primary-to) text-shadow-tooltip tracking-wide">
              message.
            </span>
          </span>
        </motion.h3>

        <motion.div
          variants={divVariants}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: "some" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-10 text-xs xss:text-sm sm:text-[1rem]"
        >
          <div className="py-2 px-2 xss:px-4 rounded-md shadow-email-box">
            <p className="font-bold tracking-wider">
              jaivardhansingh3095@gmail.com
            </p>
          </div>
          <button className="py-2 px-3 font-semibold rounded-md bg-gray-200 text-(--key-text-extra-light) shadow-email-box hover:bg-gray-50 hover:text-(--key-text) transition-all duration-300 ease-linear cursor-pointer flex justify-center items-center gap-1">
            <MdOutlineContentCopy />
            <span>Copy</span>
          </button>
        </motion.div>

        <motion.div
          variants={divVariants}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: "some" }}
          whileHover={{ y: 1 }}
          className="group relative inline-block rounded-3xl transition-shadow duration-700 ease-out group-hover:duration-300 hover:shadow-contact-button-glow"
        >
          <button className="z-1 relative overflow-hidden py-2 sm:py-3 px-5 sm:px-8 font-semibold tracking-wider cursor-pointer ring-2 ring-(--key-primary-extra-dark) rounded-3xl sm:text-xl bg-linear-180 from-0% from-(--key-primary-from) via-50% via-(--key-primary-dark) to-100% to-(--key-primary-to) text-white">
            {/* Top-edge highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/45 to-transparent transition-all duration-700 ease-out group-hover:duration-300 group-hover:via-white/85"
            />

            <span className="relative z-10">Contact me</span>

            <div className="pointer-events-none absolute bottom-[-40%] left-1/2 h-full w-[120%] -translate-x-1/2 rounded-full bg-contact-button-span opacity-0 mix-blend-lighten blur-md transition-opacity duration-700 ease-out group-hover:duration-300 group-hover:opacity-100" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
