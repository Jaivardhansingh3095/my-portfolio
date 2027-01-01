import { motion } from "motion/react";
import { scrollVariants2 } from "../utils/helper";

interface CSNotesProps {
  notes: string[];
}

function CSNotes({ notes }: CSNotesProps) {
  return (
    <motion.div className="w-full flex flex-col gap-3 pt-5 pl-2 text-(--key-text-light) border-t border-(--key-text-extra-plus-light)">
      <motion.h4
        variants={scrollVariants2}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: "all" }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="font-semibold"
      >
        Why I built it
      </motion.h4>
      <div className="text-sm lg:text-[1rem] w-full sm:w-[90%] xl:w-[75%] text-wrap text-(--key-text-light) [word-spacing:2px] flex flex-col gap-2.5">
        {notes.map((note, i) => {
          return (
            <motion.p
              variants={scrollVariants2}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: "all" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              key={`bk${i + 1}`}
            >
              {note}
            </motion.p>
          );
        })}
      </div>
    </motion.div>
  );
}

export default CSNotes;
