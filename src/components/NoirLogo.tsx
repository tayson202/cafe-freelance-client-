import React from "react";

interface NoirLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Vector lockup matching the NOIR — CAFÉ brand mark:
 * serif N · coffee-bean O · serif I R over — CAFÉ —.
 */
export default function NoirLogo({ size = "md", className = "" }: NoirLogoProps) {
  const widthClass =
    size === "sm" ? "w-28" : size === "lg" ? "w-44" : "w-32 md:w-36";

  return (
    <div className={`inline-flex flex-col items-center select-none ${widthClass} ${className}`}>
      <svg
        viewBox="0 0 240 105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="NOIR CAFÉ"
      >
        {/* N */}
        <path
          d="M22 66V21H17V18H30L56 54V21H51V18H64V21H59V66H55L26 26V63H31V66H22Z"
          fill="#EFE0CC"
        />

        {/* Stylized Coffee-Bean O */}
        <g transform="translate(74, 15)">
          <path
            d="M27 2C12.5 2 2 13 2 27.5C2 42 12.5 53 27 53C28.8 53 30.5 52.8 32 52.4C24.5 46.5 22 36.2 26.5 25.5C30.3 16.5 36.5 9.5 41.2 5.6C37 3.3 32.2 2 27 2Z"
            fill="#EFE0CC"
          />
          <path
            d="M35 3.8C44.5 7.5 52 16.8 52 27.5C52 40.5 42.5 51.5 29.8 52.8C36.8 45.8 39.2 35.5 34.8 25C31.2 16.5 28.2 9.8 35 3.8Z"
            fill="#EFE0CC"
          />
        </g>

        {/* I */}
        <path
          d="M142 66V63H147V21H142V18H158V21H153V63H158V66H142Z"
          fill="#EFE0CC"
        />

        {/* R */}
        <path
          d="M172 66V63H177V21H172V18H196C207 18 214 23.8 214 31.8C214 38.6 208.5 43.6 199.5 45.2L213.8 61.5C215.5 63.2 217.5 63.5 219.5 63.5V66H209L192.5 46H184V63H189V66H172ZM184 42.5H194.5C201.5 42.5 206 38.5 206 32C206 25.4 201.5 21.5 194.5 21.5H184V42.5Z"
          fill="#EFE0CC"
        />

        {/* Horizontal hairlines flanking CAFÉ */}
        <line x1="20" y1="88" x2="72" y2="88" stroke="#C59B63" strokeWidth="1.5" />
        <line x1="168" y1="88" x2="220" y2="88" stroke="#C59B63" strokeWidth="1.5" />

        {/* CAFÉ */}
        <text
          x="120"
          y="92.5"
          textAnchor="middle"
          fill="#EFE0CC"
          fontSize="13.5"
          fontWeight="500"
          letterSpacing="6.5"
          fontFamily="var(--font-jakarta), system-ui, sans-serif"
        >
          CAFÉ
        </text>
      </svg>
    </div>
  );
}
