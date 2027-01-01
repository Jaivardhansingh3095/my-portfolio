import { motion } from "motion/react";
import { scrollVariants2 } from "../utils/helper";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { BsDot } from "react-icons/bs";
import { Fragment } from "react/jsx-runtime";

interface CSStatsProps {
  statsData: {
    type: string;
    date: string;
    stack: string[];
    links: { name: string; dest: string }[];
  };
}

function CSStats({ statsData }: CSStatsProps) {
  return (
    <div className="w-full flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:grid-rows-2 sm:gap-y-0 sm:gap-x-10 lg:gap-x-20   text-sm text-(--key-text-light)">
      <div className="flex flex-col gap-1 pl-1 sm:pl-5">
        <motion.span
          variants={scrollVariants2}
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
          variants={scrollVariants2}
          initial="offscreen"
          animate="onscreen"
          transition={{
            delay: 0.5,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="font-semibold "
        >
          {statsData.type}
        </motion.span>
      </div>
      <div className="flex flex-col gap-1 pl-1 sm:pl-5">
        <motion.span
          variants={scrollVariants2}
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
          variants={scrollVariants2}
          initial="offscreen"
          animate="onscreen"
          transition={{
            delay: 0.5,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="font-semibold "
        >
          {statsData.date}
        </motion.span>
      </div>
      <div className="flex flex-col gap-1 sm:gap-1.5 pl-1 sm:pl-5 sm:border-t sm:border-(--key-text-extra-plus-light)">
        <motion.span
          variants={scrollVariants2}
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
          variants={scrollVariants2}
          initial="offscreen"
          animate="onscreen"
          transition={{
            delay: 0.7,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="flex items-center gap-1 font-semibold flex-wrap"
        >
          {statsData.stack.map((st, i) => (
            <Fragment key={st}>
              <span>{st}</span>
              {i < statsData.stack.length - 1 && <BsDot />}
            </Fragment>
          ))}
        </motion.p>
      </div>
      <div className="flex flex-col gap-1 pl-1 sm:pl-5 sm:border-t sm:border-(--key-text-extra-plus-light)">
        <motion.span
          variants={scrollVariants2}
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
          variants={scrollVariants2}
          initial="offscreen"
          animate="onscreen"
          transition={{
            delay: 0.7,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="flex items-center gap-5 overflow-hidden"
        >
          {statsData.links.map((link) => (
            <a
              key={link.name}
              href={link.dest}
              target="_blank"
              rel="noopener noreferrer"
              className="group cursor-pointer flex items-center gap-1 pr-2 py-0.5 border-b border-current/30 text-inherit hover:text-(--key-text-dark) hover:border-(--key-text-dark) transition-[color,border-color] duration-300 ease-linear"
            >
              <span className="font-semibold">{link.name}</span>
              <span className="-rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-out will-change-transform transform-gpu">
                <HiMiniArrowSmallRight className="size-5" />
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default CSStats;
