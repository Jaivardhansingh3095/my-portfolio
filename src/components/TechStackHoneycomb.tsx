import React, { useEffect, useRef, useState } from "react";
import Hexagon from "../utils/svg/Hexagon";
import { AnimatePresence, motion } from "motion/react";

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
  const [hexSize, setHexSize] = useState<number>(96);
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
  const clusterWidth = devWidth > 580 ? hexSize * 5.2 : hexSize * 3.3;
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
      className=" w-full h-full relative flex justify-center items-center"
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
            <div
              key={item.label}
              role="button"
              className="absolute top-0 left-0 transition-transform duration-200"
              style={{
                width: `${hexSize}px`,
                height: `${hexSize}px`,
                transform: `translate3d(${x}px, ${y}px, 0)`,
              }}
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
            </div>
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
    </div>
  );
}

const labelFullForm = {
  js: "JavaScript",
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
    if (side === "left") position = "left-[-30%]";
    else position = "right-[-40%]";
  } else if (devWidth >= 768) {
    if (side === "left") position = "right-[20%]";
    else position = "left-[20%]";
  } else {
    position = "left-[50%] translate-x-[-50%]";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      exit={{ opacity: 0, scale: 0 }}
      className={`absolute top-[50%] translate-y-[-50%] ${position} w-40 h-[${Math.floor(modelHeight * 1)}px] ${side === "left" ? "shadow-techstack-model-left" : side === "right" ? "shadow-techstack-model-right" : "shadow-techstack-model-center"} rounded-md`}
    >
      <div className="w-full h-full relative flex flex-col items-start gap-3 p-3">
        <p className="text-lg font-semibold text-(--key-text-light)">{label}</p>
      </div>
    </motion.div>
  );
}
