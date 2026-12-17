import { LuCodeXml } from "react-icons/lu";
import { motion } from "motion/react";

import { TechStackHoneycomb } from "../../../components/TechStackHoneycomb";

function Skills() {
  return (
    <section
      id="skills"
      className="w-full xl:w-289 h-150 xss:h-160 sms:h-auto md:h-160 mx-auto px-3 pt-10 xl:py-15 sm:px-10 xl:px-2 flex flex-col"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex items-center gap-4 pt-10 pb-10 md:pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold"
      >
        <span>Tech Stack</span>
        <LuCodeXml />
      </motion.h2>
      <div className="grow">
        {/* tech stack hexagonnal */}
        <TechStackHoneycomb />
      </div>
    </section>
  );
}

export default Skills;
