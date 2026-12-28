import { TbReportAnalytics } from "react-icons/tb";
import { IoIosClose } from "react-icons/io";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import Hexagon from "../utils/svg/Hexagon";

const HEX_DURATION: { [key: string]: number } = {
  js: 0.3,
  html: 0.6,
  css: 0.7,
  ts: 0.6,
  react: 0.7,
  next: 0.6,
  node: 0.7,
  tw: 0.8,
  motion: 0.8,
  ex: 0.8,
  psql: 0.8,
  python: 0.8,
  sass: 0.85,
  mongo: 0.85,
};

interface HexItem {
  label: React.ComponentProps<typeof Hexagon>["label"];
  row: number;
  col: number;
  rowOffsetCols?: number; // shifts a row horizontally in column units (e.g., 0.5 = half-hex stagger)
  rowS: number; //for device width size lower than 580px
  colS: number;
  rowOffsetColsS?: number;
}

const HEX_ITEMS: HexItem[] = [
  // Row 0 (1 item)
  {
    label: "sass",
    row: 0,
    col: 0,
    rowOffsetCols: 1,
    rowS: 0,
    colS: 0,
    rowOffsetColsS: 1,
  },

  // Row 1 (3 items)
  {
    label: "tw",
    row: 1,
    col: 0,
    rowOffsetCols: 0.5,
    rowS: 1,
    colS: 0,
    rowOffsetColsS: 0.5,
  },
  {
    label: "css",
    row: 1,
    col: 1,
    rowOffsetCols: 0.5,
    rowS: 1,
    colS: 1,
    rowOffsetColsS: 0.5,
  },
  {
    label: "html",
    row: 1,
    col: 2,
    rowOffsetCols: 0.5,
    rowS: 1,
    colS: 2,
    rowOffsetColsS: 0.5,
  },
  {
    label: "python",
    row: 1,
    col: 3,
    rowOffsetCols: 0.5,
    rowS: 0,
    colS: 1,
    rowOffsetColsS: 1,
  },

  // Row 2 (4 items)
  {
    label: "ts",
    row: 2,
    col: 0,
    rowOffsetCols: 1,
    rowS: 3,
    colS: 0,
    rowOffsetColsS: 0.5,
  },
  {
    label: "js",
    row: 2,
    col: 1,
    rowOffsetCols: 1,
    rowS: 2,
    colS: 0,
    rowOffsetColsS: 1,
  },
  {
    label: "node",
    row: 2,
    col: 2,
    rowOffsetCols: 1,
    rowS: 2,
    colS: 1,
    rowOffsetColsS: 1,
  },
  {
    label: "psql",
    row: 2,
    col: 3,
    rowOffsetCols: 1,
    rowS: 5,
    colS: 0,
    rowOffsetColsS: 0.5,
  },

  // Row 3 (5 items)
  {
    label: "motion",
    row: 3,
    col: 0,
    rowOffsetCols: 0.5,
    rowS: 4,
    colS: 0,
    rowOffsetColsS: 1,
  },
  {
    label: "react",
    row: 3,
    col: 1,
    rowOffsetCols: 0.5,
    rowS: 3,
    colS: 1,
    rowOffsetColsS: 0.5,
  },
  {
    label: "next",
    row: 3,
    col: 2,
    rowOffsetCols: 0.5,
    rowS: 4,
    colS: 1,
    rowOffsetColsS: 1,
  },
  {
    label: "ex",
    row: 3,
    col: 3,
    rowOffsetCols: 0.5,
    rowS: 3,
    colS: 2,
    rowOffsetColsS: 0.5,
  },
  {
    label: "mongo",
    row: 3,
    col: 4,
    rowOffsetCols: 0.5,
    rowS: 5,
    colS: 1,
    rowOffsetColsS: 0.5,
  },
];

// Tailwind default breakpoint widths: sm=640, md=768, lg=1024, xl=1280, 2xl=1536
function getResponsiveHexWidth(width: number): number {
  if (width >= 1536) return 112; // 2xl
  if (width >= 1280) return 104; // xl
  if (width >= 768) return 96; // md
  if (width >= 580) return 84; //sms
  if (width >= 500) return 72;
  if (width >= 340) return 68;
  return 64; // < xss (base)
}

export function TechStackHoneycomb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hexSize, setHexSize] = useState<number>(() => {
    return getResponsiveHexWidth(window.innerWidth);
  });
  const [sideLabel, setSideLabel] = useState<string>("");
  const [openToolTip, setOpenToolTip] = useState<boolean>(false);
  const [devWidth, setDevWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      // Measure viewport or container width to match Tailwind breakpoints
      setHexSize(getResponsiveHexWidth(window.innerWidth));
      setDevWidth(window.innerWidth);
    };

    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Matches path aspect ratio (~1.2435 : 1.107) and interlocking vertical step
  const stepX = hexSize * 0.96;
  const stepY = hexSize * 0.72;
  const clusterWidth = devWidth > 580 ? hexSize * 5.5 : hexSize * 3.3;
  const clusterHeight = devWidth > 580 ? hexSize * 3.4 : hexSize * 5;

  function handleSide(val: number, label: string) {
    setSideLabel(() => {
      if (devWidth < 768) return "center " + label;

      return devWidth - val > Math.floor(devWidth / 2)
        ? "left " + label
        : "right " + label;
    });
  }

  function handleToolTip(val: boolean) {
    setOpenToolTip(val);
  }

  return (
    <div
      ref={containerRef}
      className=" w-full h-full relative flex flex-col justify-center items-center"
    >
      <div
        className="relative shrink-0"
        style={{ width: `${clusterWidth}px`, height: `${clusterHeight}px` }}
      >
        {HEX_ITEMS.map((item) => {
          const x =
            devWidth > 580
              ? (item.col + (item.rowOffsetCols ?? 0)) * stepX
              : (item.colS + (item.rowOffsetColsS ?? 0)) * stepX;
          const y = devWidth > 580 ? item.row * stepY : item.rowS * stepY;
          return (
            <motion.div
              key={item.label}
              role="button"
              style={{
                width: `${hexSize}px`,
                height: `${hexSize}px`,
                // transform: `translate3d(${x}px, ${y}px, 0)`,
              }}
              initial={{
                opacity: 0,
                position: "absolute",
                top: "50%",
                left: "50%",
                translateX: "-50%",
                translateY: "-50%",
              }}
              whileInView={{
                opacity: 1,
                position: "absolute",
                top: "0",
                left: "0",
                translateX: `${x}px`,
                translateY: `${y}px`,
              }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: HEX_DURATION[item.label],
                ease: "easeOut",
              }}
              //className="absolute top-0 left-0 transition-transform duration-200"
              onClick={(e) => {
                if (devWidth >= 768) return;
                handleSide(e.clientX, item.label);
                setOpenToolTip(true);
              }}
              onMouseEnter={(e) => {
                if (devWidth < 768) return;
                handleSide(e.clientX, item.label);
                setOpenToolTip(true);
              }}
              onMouseLeave={() => {
                if (devWidth < 768) return;
                setSideLabel("");
                setOpenToolTip(false);
              }}
            >
              <Hexagon label={item.label} width="100%" height="100%" />
            </motion.div>
          );
        })}
        <AnimatePresence>
          {openToolTip && (
            <TechDetailModel
              modelHeight={clusterHeight}
              sideLabel={sideLabel}
              handleToolTip={handleToolTip}
              devWidth={devWidth}
            />
          )}
        </AnimatePresence>
      </div>
      <div className="w-full border-b-2 border-dashed border-(--key-primary-extra-light)"></div>
    </div>
  );
}

type NestedLabelDetails = {
  name: string;
  content: string;
};

type DynamicLabelObj = {
  [key: string]: NestedLabelDetails;
};

const labelFullForm: DynamicLabelObj = {
  js: {
    name: "JavaScript",
    content:
      "Used across Burger-Killa and KeyTypp, wiring async APIs and state on one end, and interactive client logic on the other.",
  },
  html: {
    name: "HTML",
    content:
      "Clean, semantic page structure across Burger-Killa and KeyTypp, along with several smaller interface builds.",
  },
  css: {
    name: "CSS",
    content:
      "Responsive styling and visual transitions across Burger-Killa and KeyTypp, plus a few standalone layout experiments.",
  },
  react: {
    name: "React.js",
    content:
      "Built the modular UI, custom components, and state-driven interactions across KeyTypp and Burger-Killa.",
  },
  node: {
    name: "Node.js",
    content:
      "Backend runtime powering Burger-Killa's REST API, JWT auth, and Razorpay payment flows, plus a handful of smaller server builds.",
  },
  tw: {
    name: "Tailwind CSS",
    content:
      "Drives responsive UI, custom theme variables, and dark/light modes across KeyTypp, Burger-Killa, and several smaller builds.",
  },
  mongo: {
    name: "MongoDB",
    content:
      "Schema design, queries, and order/user persistence for Burger-Killa, plus a handful of smaller CRUD practice apps.",
  },
  ex: {
    name: "Express.js",
    content:
      "Structured MVC routes, role-based auth, and error handling powering Burger-Killa and a few API builds.",
  },
  ts: {
    name: "TypeScript",
    content:
      "End-to-end type safety across Casenage and this portfolio, keeping UI state, photo-editor logic, and order/payment flows predictable.",
  },
  next: {
    name: "Next.js",
    content:
      "Full-stack framework powering Casenage's phone-case editor, Kinde auth, Razorpay checkout, and admin order dashboard, backed by Prisma and PostgreSQL.",
  },
  psql: {
    name: "PstgreSQL",
    content:
      "Relational database backing Casenage's orders, edited-case references, and admin status workflows via Prisma.",
  },
  motion: {
    name: "Framer Motion",
    content:
      "Choreographs spring transitions, interactive elements, and layout animations across this portfolio and KeyTypp.",
  },
  python: {
    name: "Python",
    content:
      "Currently learning core syntax and scripting to expand beyond JavaScript into backend tooling and AI engineering.",
  },
  sass: {
    name: "Sass",
    content:
      "Early-stage Sass work across Natours (flexbox) and Nexter (CSS Grid), pairing responsive layouts with hover/scroll animations and validated forms.",
  },
};

interface TechDetailModelProps {
  modelHeight: number;
  sideLabel: string;
  handleToolTip: (val: boolean) => void;
  devWidth: number;
}

function TechDetailModel({
  modelHeight,
  sideLabel,
  handleToolTip,
  devWidth,
}: TechDetailModelProps) {
  //position indicator and tech stack label
  const [side, label] = sideLabel.split(" ");

  //finding the position of model window on screen: left, right or center
  let position;
  if (devWidth >= 1024) {
    if (side === "left") position = "left-[-35%] xl:left-[-40%]";
    else position = "right-[-40%] xl:right-[-40%]";
  } else if (devWidth >= 768) {
    if (side === "left") position = "right-[-10%]";
    else position = "left-[-10%]";
  } else {
    position = "left-[50%] translate-x-[-50%]";
  }

  return (
    <motion.div
      role="tool-tip"
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      exit={{ opacity: 0, scale: 0 }}
      className={`${devWidth < 1024 ? "bg-(--key-hex-tooltip-bg-tab)" : "bg-(--key-hex-tooltip-bg)"} absolute top-[50%] translate-y-[-50%] ${position} w-50 xss:w-60 md:w-50  xl:w-60 h-[${Math.floor(modelHeight * 1)}px] ${side === "left" ? "shadow-techstack-model-left" : side === "right" ? "shadow-techstack-model-right" : "shadow-techstack-model-center"} rounded-md`}
    >
      <div
        className={`w-full h-full relative flex flex-col items-start gap-3 ${side === "center" ? "px-3 pb-2 pt-4" : "p-3"}`}
      >
        {devWidth < 768 && (
          <button
            onClick={() => handleToolTip(false)}
            className="absolute top-1 right-1"
          >
            <IoIosClose className="size-7 text-(--key-text)" />
          </button>
        )}
        <p className="text-lg font-semibold text-(--key-text-light)">
          {labelFullForm[label].name}
        </p>
        <p className=" flex flex-wrap justify-start items-center gap-1 text-sm xl:text-[1rem] text-(--key-text-extra-light) [word-spacing:1px]">
          <TbReportAnalytics className="size-5 text-(--key-primary-light)" />
          <span>{labelFullForm[label].content}</span>
        </p>
      </div>
    </motion.div>
  );
}
