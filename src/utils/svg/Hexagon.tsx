import { useId, useState } from "react";

const labelStopColors = {
  js: {
    first: "#CFB300",
    second: "#E8D44D",
    firstHover: "#FFE019",
    secondHover: "#E3C500",
    floodColorHover: "#6d5f00",
    strokePathHover: "#e2c400",
  },
  html: {
    first: "#D44300",
    second: "#FF7B3D",
    firstHover: "#FF6924",
    secondHover: "#DB4500",
    floodColorHover: "#802800",
    strokePathHover: "#EB4A00",
  },
  css: {
    first: "#0026BD",
    second: "#335CFF",
    firstHover: "#365EFF",
    secondHover: "#0029CC",
    floodColorHover: "#00156B",
    strokePathHover: "#002DE3",
  },
  react: {
    first: "#009FB8",
    second: "#2BE3FF",
    firstHover: "#1FE1FF",
    secondHover: "#00A1BA",
    floodColorHover: "#005F6E",
    strokePathHover: "#009BB3",
  },
  ts: {
    first: "#0070BA",
    second: "#21A6FF",
    firstHover: "#2EABFF",
    secondHover: "#0079C9",
    floodColorHover: "#005085",
    strokePathHover: "#0067AB",
  },
  node: {
    first: "#65B800",
    second: "#8CFF00",
    firstHover: "#9DFF26",
    secondHover: "#6DC700",
    floodColorHover: "#427800",
    strokePathHover: "#68BD00",
  },
  sass: {
    first: "#CC4586",
    second: "#FF80BD",
    firstHover: "#FF6EB4",
    secondHover: "#C92A77",
    floodColorHover: "#6E0035",
    strokePathHover: "#B30056",
  },
  tw: {
    first: "#0C92CC",
    second: "#24BDFF",
    firstHover: "#2EC0FF",
    secondHover: "#0090E3",
    floodColorHover: "#004D6E",
    strokePathHover: "#166EA1",
  },
  ex: {
    first: "#D1AB11",
    second: "#FFD52B",
    firstHover: "#EBC52D",
    secondHover: "#C7A10A",
    floodColorHover: "#8A7007",
    strokePathHover: "#A88700",
  },
  psql: {
    first: "#31648C",
    second: "#479CDE",
    firstHover: "#268EDE",
    secondHover: "#185E94",
    floodColorHover: "#00457A",
    strokePathHover: "#0064B0",
  },
  mongo: {
    first: "#08803A",
    second: "#14C75E",
    firstHover: "#00C954",
    secondHover: "#069441",
    floodColorHover: "#006B2D",
    strokePathHover: "#009C41",
  },
  motion: {
    first: "#CFB300",
    second: "#E8D44D",
    firstHover: "#FFE019",
    secondHover: "#E3C500",
    floodColorHover: "#6d5f00",
    strokePathHover: "#e2c400",
  },
  next: {
    first: "#404040",
    second: "#89ABAA",
    firstHover: "#86BDB5",
    secondHover: "#595959",
    floodColorHover: "#3B3B3B",
    strokePathHover: "#737373",
  },
  python: {
    first: "#356C99",
    second: "#9BB2BA",
    third: "#F7C93D",
    firstHover: "#1A7BC9",
    secondHover: "#4C6269",
    thirdHover: "#FFBF00",
    floodColorHover: "#3B3B3B",
    strokePathHover: "#737373",
  },
};

type HexagonLabel = keyof typeof labelStopColors;

type HexagonProps = React.SVGProps<SVGSVGElement> & {
  label: HexagonLabel;
  width: string;
  height: string;
};

function Hexagon({ label, width, height, ...props }: HexagonProps) {
  const uid = useId();
  const hexGradId = `hex-gradient-${uid}`;
  const hexGradHoverId = `hex-gradient-hover-${uid}`;
  const shadowId = `hex-path-shadow-${uid}`;

  const [isHover, setIsHover] = useState(false);

  function handleHover(val: boolean) {
    setIsHover(val);
  }

  const pathData =
    "M12.8001 21.5382C12.5087 21.7065 12.3629 21.7906 12.208 21.8235C12.0709 21.8527 11.9293 21.8527 11.7922 21.8235C11.6373 21.7906 11.4915 21.7065 11.2001 21.5382L4.13984 17.462C3.8484 17.2937 3.70268 17.2096 3.5967 17.0919C3.50293 16.9877 3.43209 16.865 3.38879 16.7318C3.33984 16.5811 3.33984 16.4129 3.33984 16.0763V7.92385C3.33984 7.58732 3.33984 7.41905 3.38879 7.26842C3.43209 7.13514 3.50293 7.01245 3.5967 6.9083C3.70268 6.7906 3.8484 6.70647 4.13984 6.5382L11.2001 2.46196C11.4915 2.2937 11.6373 2.20957 11.7922 2.17664C11.9293 2.1475 12.0709 2.1475 12.208 2.17664C12.3629 2.20957 12.5087 2.2937 12.8001 2.46196L19.8604 6.5382C20.1518 6.70647 20.2975 6.7906 20.4035 6.9083C20.4973 7.01245 20.5681 7.13514 20.6114 7.26842C20.6604 7.41905 20.6604 7.58732 20.6604 7.92384V16.0763C20.6604 16.4129 20.6604 16.5811 20.6114 16.7318C20.5681 16.865 20.4973 16.9877 20.4035 17.0919C20.2975 17.2096 20.1518 17.2937 19.8604 17.462L12.8001 21.5382Z";
  const transformAttr =
    "translate(12 12) scale(1.2435 1.107) translate(-12 -12)";

  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className=""
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      {...props}
    >
      <defs>
        <linearGradient id={hexGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="20%" stopColor={`${labelStopColors[label].first}`} />
          <stop offset="50%" stopColor={`${labelStopColors[label].second}`} />
          <stop
            offset="80%"
            stopColor={`${label !== "python" ? labelStopColors[label].first : labelStopColors[label].third}`}
          />
        </linearGradient>

        <linearGradient id={hexGradHoverId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="20%"
            stopColor={`${labelStopColors[label].firstHover}`}
          />
          <stop
            offset="50%"
            stopColor={`${labelStopColors[label].secondHover}`}
          />
          <stop
            offset="80%"
            stopColor={`${label !== "python" ? labelStopColors[label].firstHover : labelStopColors[label].thirdHover}`}
          />
        </linearGradient>

        <filter id={shadowId} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0.3"
            dy="0.5"
            stdDeviation="0.2"
            floodColor={
              isHover ? labelStopColors[label].floodColorHover : "#0f172a"
            }
            floodOpacity="0.4"
          />
        </filter>
      </defs>
      <path
        d={pathData}
        stroke="#8e8e8e"
        strokeWidth="0.1"
        strokeLinejoin="round"
        transform={transformAttr}
        filter={`url(#${shadowId})`}
        style={{ fill: `url(#${hexGradId})` }}
      />
      {/* path on hover */}
      <path
        d={pathData}
        stroke={labelStopColors[label].strokePathHover}
        strokeWidth="0.4"
        strokeLinejoin="round"
        transform={transformAttr}
        filter={`url(#${shadowId})`}
        style={{
          fill: `url(#${hexGradHoverId})`,
          opacity: isHover ? 1 : 0,
          transition: "opacity 200ms linear",
        }}
      />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="sans-serif"
        fontWeight="700"
        pointerEvents="none"
        style={{
          fill: isHover ? "#ffffff" : "#52606d",
          transition: "fill 100ms linear",
        }}
        className="text-[3px] sm:text-[4px] tracking-[0.25px]"
      >
        {label}
      </text>
    </svg>
  );
}

export default Hexagon;
