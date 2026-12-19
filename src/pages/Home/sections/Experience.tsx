import { motion } from "motion/react";
import { MdOutlineWork } from "react-icons/md";

const BADGE_HOVER_CARD = [
  {
    badgeName: "Root-Cause Debugging & Performance",
    content:
      "Diagnosed and resolved export failures, rendering bottlenecks, and installation/startup issues across Adobe Premiere Pro, After Effects, and Audition over 15 months, translating complex failure modes into clear reproduction steps and durable fixes.",
  },
  {
    badgeName: "Systems & Account Troubleshooting",
    content:
      "Transitioned into Microsoft Windows OS, Microsoft Office/365, and user account support, isolating OS-level conflicts, auth/access friction, and environment bugs for individual customers.",
  },
  {
    badgeName: "User-Centric Product Empathy",
    content:
      "Delivered concise feature walkthroughs and plain-English resolutions for non-technical users, informing how I design intuitive UI states, resilient error handling, and maintainable full-stack workflows.",
  },
];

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

      <div className="grow flex flex-col gap-10 md:py-3 md:px-10 lg:px-30 xl:px-40">
        <div className="w-full pt-5 flex flex-col gap-3">
          {/* Sub heading and time period */}
          <div className="w-full flex gap-2 sm:gap-0 sm:justify-between items-start sm:items-center flex-col sm:flex-row">
            <h4 className="font-outfit flex flex-col xs:flex-row xs:justify-start xs:items-center xs:gap-2 font-semibold sm:text-lg tracking-wide">
              <span>Technical Support Executive</span>
              <span className="w-4 flex justify-center items-center">
                <span className="w-full h-px bg-(--key-text) hidden xs:inline-block" />
              </span>
              <span>Teleperformance</span>
            </h4>
            <p className="text-sm sm:text-[1rem] font-dmsans font-semibold text-(--key-text-extra-light)">
              1 saal 11 mas
            </p>
          </div>

          {/* Experience in a nut shell */}
          <div className="w-full px-2 sm:px-10 py-2 ">
            <p className="text-sm sm:text-[1rem] font-semibold text-(--key-text-light) text-left [word-spacing:3px]">
              Spent 15 months troubleshooting Premiere Pro, After Effects, and
              Audition—diagnosing export failures, quality bottlenecks,
              install/load bugs, and walking creators through workflows—before
              moving to Microsoft Windows and Microsoft 365 support for
              individual accounts and system issues. Watching real people hit
              walls every day taught me how to write clearer UI flows, catch
              edge cases early, and build software that doesn't leave users
              guessing.
            </p>
          </div>

          {/* Badge Hover card */}
        </div>
      </div>
    </section>
  );
}

export default Experience;
