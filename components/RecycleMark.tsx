type Props = {
  className?: string;
  greenStroke?: string;
  orangeStroke?: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
};

export function RecycleMark({
  className,
  greenStroke = "#1c6740",
  orangeStroke = "#f39200",
  width,
  height,
  strokeWidth = 2,
}: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      stroke={greenStroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      <path
        d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"
        stroke={orangeStroke}
      />
      <path
        d="m13.378 9.633 4.096 1.098 1.097-4.096"
        stroke={orangeStroke}
      />
    </svg>
  );
}
