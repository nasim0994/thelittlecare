import type { IIconProps } from "@/interface/iconInterface";

export default function ISearch({ width, height, color }: IIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeWidth="1.8"
      width={width ? `${width}px` : "28px"}
      height={height ? `${height}px` : "28px"}
      stroke={color ? `${color}` : "#333"}
    >
      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
      <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></g>
      <g id="SVGRepo_iconCarrier">
        <circle cx="28" cy="28" r="20"></circle>
        <line x1="56" y1="56" x2="42.14" y2="42.14"></line>
      </g>
    </svg>
  );
}
