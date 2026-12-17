import { motion } from "motion/react";
import { MdOutlineWork } from "react-icons/md";

function Experience() {
  return (
    <section
      id="experience"
      className="w-full xl:w-289 h-auto md:h-screen mx-auto px-3 pt-5 pb-15 md:py-5 sm:px-10 xl:px-2 flex flex-col"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex items-center gap-4 pt-10 pb-10 md:pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold"
      >
        <span>Experience</span>
        <MdOutlineWork />
      </motion.h2>

      <div className="grow"></div>
    </section>
  );
}

export default Experience;
