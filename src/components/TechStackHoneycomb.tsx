import React, { useEffect, useRef, useState } from "react";
import Hexagon from "../utils/svg/Hexagon";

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
  if (width >= 340) return 86;
  return 70; // < xss (base)
}

export function TechStackHoneycomb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hexSize, setHexSize] = useState<number>(96);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      // Measure viewport or container width to match Tailwind breakpoints
      setHexSize(getResponsiveHexWidth(window.innerWidth));
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Matches path aspect ratio (~1.2435 : 1.107) and interlocking vertical step
  const stepX = hexSize * 0.96;
  const stepY = hexSize * 0.72;
  const clusterWidth =
    hexSize !== 86 && hexSize !== 70 ? hexSize * 5.2 : hexSize * 3.5;
  const clusterHeight =
    hexSize !== 86 && hexSize !== 70 ? hexSize * 3.4 : hexSize * 5;

  return (
    <div
      ref={containerRef}
      className=" w-full h-full relative flex items-center justify-center"
    >
      <div
        className="relative sms:shrink-0"
        style={{ width: `${clusterWidth}px`, height: `${clusterHeight}px` }}
      >
        {HEX_ITEMS.map((item) => {
          const x =
            hexSize !== 86 && hexSize !== 70
              ? (item.col + (item.rowOffsetCols ?? 0)) * stepX
              : (item.colS + (item.rowOffsetColsS ?? 0)) * stepX;
          const y =
            hexSize !== 86 && hexSize !== 70
              ? item.row * stepY
              : item.rowS * stepY;
          return (
            <div
              key={item.label}
              className="absolute top-0 left-0 transition-transform duration-200"
              style={{
                width: `${hexSize}px`,
                height: `${hexSize}px`,
                transform: `translate3d(${x}px, ${y}px, 0)`,
              }}
            >
              <Hexagon label={item.label} width="100%" height="100%" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
