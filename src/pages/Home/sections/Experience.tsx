import { motion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type Ref } from "react";
import { MdOutlineWork } from "react-icons/md";
import { RiIssuesReopenFill } from "react-icons/ri";
import { MdTroubleshoot } from "react-icons/md";
import { LuUserRound } from "react-icons/lu";

const BADGE_HOVER_CARD = [
  {
    badgeKey: "root",
    badgeName: "Root-Cause Debugging & Performance",
    content:
      "Diagnosed and resolved export failures, rendering bottlenecks, and installation/startup issues across Adobe Premiere Pro, After Effects, and Audition, translating complex failure modes into clear reproduction steps and durable fixes.",
  },
  {
    badgeKey: "troubleshoot",
    badgeName: "Systems & Account Troubleshooting",
    content:
      "Transitioned into Microsoft Windows OS, Microsoft Office/365, and user account support, isolating OS-level conflicts, auth/access friction, and environment bugs for individual customers.",
  },
  {
    badgeKey: "empathy",
    badgeName: "User-Centric Product Empathy",
    content:
      "Delivered concise feature walkthroughs and plain-English resolutions for non-technical users, informing how I design intuitive UI states, resilient error handling, and maintainable full-stack workflows.",
  },
];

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

function Experience() {
  const [badgeSelected, setBadgeSelected] = useState<string>("");
  const [openModel, setOpenModel] = useState<boolean>(false);
  const [cardIndex, setCardIndex] = useState(0);
  const cardBoxRef = useRef<HTMLDivElement>(null);
  const cardModelRef = useRef<HTMLDivElement>(null);

  useEffect(function () {
    function checkClickOutsideCardModel(e: Event) {
      if (!cardBoxRef.current) return;

      if (
        e.target instanceof Node &&
        !cardBoxRef.current.contains(e.target) &&
        !cardModelRef.current?.contains(e.target)
      )
        setOpenModel(false);
    }

    window.addEventListener("click", checkClickOutsideCardModel);

    return () =>
      window.removeEventListener("click", checkClickOutsideCardModel);
  }, []);

  function handleBadge(val: string) {
    setBadgeSelected(val);
  }

  function handleModel() {
    setOpenModel((prev) => !prev);
  }

  function handleIndex(val: number) {
    setCardIndex(val);
  }

  return (
    <section
      id="experience"
      className="w-full xl:w-289 mx-auto px-3 pt-5 pb-20 md:pt-5  sm:px-10 xl:px-2 flex flex-col"
    >
      <motion.h2
        variants={divVariants}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: "some" }}
        className="flex items-center gap-4 pt-10 pb-10 md:pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold"
      >
        <span>Experience</span>
        <MdOutlineWork />
      </motion.h2>

      <div className="grow flex flex-col gap-10 md:py-3 md:px-10 lg:px-30 xl:px-40">
        <div className="w-full pt-5 flex flex-col gap-3">
          {/* Sub heading and time period */}
          <motion.div
            variants={divVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: "some" }}
            className="w-full flex gap-2 sm:gap-0 sm:justify-between items-start sm:items-center flex-col sm:flex-row"
          >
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
          </motion.div>

          {/* Experience in a nut shell */}
          <motion.div
            variants={divVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: "some" }}
            className="w-full px-2 sm:px-10 py-2 "
          >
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
          </motion.div>

          {/*--------- Badge Hover card ------------------ */}
          <motion.div
            variants={divVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: "all" }}
            className="hidden w-full sm:flex justify-center items-center"
          >
            <div
              ref={cardBoxRef}
              className="relative flex justify-center items-center pt-15 pb-16"
            >
              {BADGE_HOVER_CARD.map((badge, i) => {
                const cardClasses =
                  i === 0
                    ? "bg-orange-dark ring-orange-ring"
                    : i === 1
                      ? "bg-purple-dark ring-purple-ring"
                      : "bg-yellow-dark ring-yellow-ring";

                const cardVariants: Variants = {
                  normal: {
                    rotate: i === 0 ? -10 : i === 1 ? 0 : 10,
                    translateY: i === 0 ? 30 : i === 1 ? 24 : 30,
                    translateX: i === 0 ? 20 : i === 1 ? 0 : -20,
                    zIndex: i === 0 ? 10 : i === 1 ? 11 : 10,
                  },
                  hovering: {
                    rotate: i === 0 ? -12 : i === 1 ? 0 : 12,
                    y: i === 0 ? -45 : i === 1 ? -35 : -45,
                    x: i === 0 ? 0 : i === 1 ? 0 : 0,
                    zIndex: badgeSelected === badge.badgeKey ? 12 : 10,
                  },
                };

                return (
                  <motion.div
                    key={badge.badgeKey}
                    variants={cardVariants}
                    initial="normal"
                    whileHover="hovering"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 24,
                    }}
                    onMouseEnter={() => handleBadge(badge.badgeKey)}
                    onMouseLeave={() => setBadgeSelected("")}
                    onClick={() => {
                      handleIndex(i);
                      handleModel();
                    }}
                    className={`cursor-pointer w-40 h-40 ring-4 ${cardClasses} rounded-md`}
                  >
                    <div
                      className={`px-1.5 inset-shadow-[2px_4px_15px] inset-shadow-gray-50 w-full h-full flex justify-center items-center text-center  text-white rounded-md unselectable`}
                    >
                      {badge.badgeName}
                    </div>
                  </motion.div>
                );
              })}
              <div className="absolute w-115 h-26 bottom-0 left-[50%] translate-x-[-50%] bg-yellow-400 z-20 rounded-tl-md rounded-tr-md rounded-bl-sm rounded-br-sm shadow-card-exp">
                <div className="w-full relative h-[40%] bg-yellow-400 curved-top -mt-4.5"></div>
              </div>
              {openModel && (
                <BadgeModel
                  content={BADGE_HOVER_CARD[cardIndex].content}
                  onModel={handleModel}
                  index={cardIndex}
                  cardModelRef={cardModelRef}
                />
              )}
            </div>
          </motion.div>

          {/* Badge Flip Card */}
          <div className="flex sm:hidden flex-col items-center gap-10 w-full">
            {BADGE_HOVER_CARD.map((badge, i) => {
              const cardFrontClasses =
                i === 0
                  ? "bg-orange-light ring-orange-ring"
                  : i === 1
                    ? "bg-purple-light ring-purple-ring"
                    : "bg-yellow-light ring-yellow-ring";
              const cardBackClasses =
                i === 0
                  ? "bg-orange-dark ring-orange-ring"
                  : i === 1
                    ? "bg-purple-dark ring-purple-ring"
                    : "bg-yellow-dark ring-yellow-ring";
              const isFlipped = badgeSelected === badge.badgeKey;

              return (
                <motion.div
                  key={badge.badgeKey}
                  variants={divVariants}
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: "some" }}
                  className="w-50 xss:w-60 h-70 perspective-[1000px]"
                >
                  <motion.div
                    onClick={() => handleBadge(isFlipped ? "" : badge.badgeKey)}
                    animate={{ rotateY: isFlipped ? -180 : 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative w-full h-full cursor-pointer"
                  >
                    {/* Front Face */}
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className={`absolute inset-0 px-5 xss:text-lg ring-3 rounded-md ${cardFrontClasses} flex flex-col justify-center items-center gap-3 text-white`}
                    >
                      {i === 0 ? (
                        <RiIssuesReopenFill className="size-6" />
                      ) : i === 1 ? (
                        <MdTroubleshoot className="size-6" />
                      ) : (
                        <LuUserRound className="size-6" />
                      )}
                      <p className="w-full text-center">{badge.badgeName}</p>
                    </div>

                    {/* Back Face */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBadge("");
                      }}
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                      className={`absolute inset-0  text-sm xss:text-[1rem] px-4 [word-spacing:2px] rounded-md text-white ${cardBackClasses} flex justify-center items-center`}
                    >
                      {badge.content}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;

interface BadgeModelProps {
  content: string;
  onModel: () => void;
  index: number;
  cardModelRef: Ref<HTMLDivElement>;
}

function BadgeModel({
  content,
  onModel,
  index,
  cardModelRef,
}: BadgeModelProps) {
  const cardBg =
    index === 0
      ? "bg-orange-light ring-orange-ring"
      : index === 1
        ? "bg-purple-light ring-purple-ring"
        : "bg-yellow-light ring-yellow-ring";

  return (
    <div
      ref={cardModelRef}
      onClick={(e) => e.stopPropagation()}
      className={`w-80 h-full absolute -top-full left-[50%] translate-x-[-50%] z-1000 ${cardBg} rounded-md ring-2 shadow-card-model`}
    >
      <div
        className={`w-full h-full flex flex-col justify-between items-center gap-2 text-white px-8 py-5`}
      >
        <p className="text-left [word-spacing:2px]">{content}</p>
        <div
          role="button"
          onClick={onModel}
          className="py-1 px-3 ring ring-white rounded-full font-bold hover:ring-2 transition-all duration-200 ease-in cursor-default"
        >
          x
        </div>
      </div>
    </div>
  );
}
