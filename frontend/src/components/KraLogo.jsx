import React from "react";

/**
 * Authentic Kenya Revenue Authority (KRA) Logo Component.
 * Features the signature KRA Red & Black stylized lion profile
 * alongside the official bold wordmark.
 */
export default function KraLogo({
  className = "",
  size = "md",
  showWordmark = true,
  subtitle = null,
  center = false,
}) {
  const sizeMap = {
    xs: { icon: 28, textMain: "text-[11px]", textSub: "text-[9px]" },
    sm: { icon: 34, textMain: "text-xs", textSub: "text-[10px]" },
    md: { icon: 44, textMain: "text-sm", textSub: "text-xs" },
    lg: { icon: 54, textMain: "text-base", textSub: "text-xs" },
    xl: { icon: 64, textMain: "text-lg", textSub: "text-sm" },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`flex items-center gap-3.5 select-none ${
        center ? "justify-center" : ""
      } ${className}`}
    >
      {/* Official KRA Lion Emblem SVG */}
      <svg
        width={currentSize.icon}
        height={currentSize.icon}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-xs"
        aria-label="Kenya Revenue Authority Logo"
      >
        {/* Lion Mane Strands (Black & Red Stylized Flow) */}
        {/* Back outer mane swirl 1 (Black) */}
        <path
          d="M32 20C24 32 20 48 24 64C26 71 30 80 38 88C33 80 32 70 34 60C36 48 44 34 56 26C47 23 39 21 32 20Z"
          fill="#111827"
        />
        {/* Mane swirl 2 (Red - #BA0C2F) */}
        <path
          d="M48 16C38 26 34 40 37 54C39 63 45 72 52 78C47 70 46 60 48 50C50 38 58 27 68 20C61 17 54 16 48 16Z"
          fill="#BA0C2F"
        />
        {/* Back mane arc 3 (Black) */}
        <path
          d="M62 14C52 24 49 38 52 50C54 58 60 66 66 72C62 65 61 56 63 47C65 37 72 27 82 20C75 16 68 14 62 14Z"
          fill="#111827"
        />
        {/* Crown mane strand (Red) */}
        <path
          d="M74 16C66 26 64 38 67 48C69 54 74 61 80 66C76 60 75 52 77 44C79 36 85 28 93 22C86 19 80 17 74 16Z"
          fill="#BA0C2F"
        />

        {/* Lion Forehead & Brow (Black) */}
        <path
          d="M76 34C82 32 89 33 94 36C97 38 98 42 96 45C93 49 88 50 84 50C80 50 76 46 76 42C76 38 76 36 76 34Z"
          fill="#111827"
        />

        {/* Lion Eye (Red) */}
        <ellipse cx="88" cy="42" rx="3" ry="4" fill="#BA0C2F" />

        {/* Snout, Nose & Upper Jaw (Red) */}
        <path
          d="M86 44C92 45 98 47 103 52C106 55 107 58 105 61C102 65 96 66 91 66C85 66 80 63 78 58C80 53 83 48 86 44Z"
          fill="#BA0C2F"
        />
        {/* Nose Tip (Black) */}
        <path
          d="M102 52C105 54 106 56 104 59C102 60 100 59 99 57C98 55 99 53 102 52Z"
          fill="#111827"
        />

        {/* Open Roaring Jaw & Teeth Profile (Black) */}
        <path
          d="M87 64C93 64 99 66 102 69C100 73 95 76 89 77C83 78 78 75 75 70C78 67 82 65 87 64Z"
          fill="#111827"
        />

        {/* Lower Jaw & Chin Curve (Red) */}
        <path
          d="M76 72C82 72 88 74 92 78C89 82 83 85 77 84C72 83 68 79 66 74C69 73 72 72 76 72Z"
          fill="#BA0C2F"
        />

        {/* Beard / Rump lower tufts (Black & Red) */}
        <path
          d="M45 74C40 84 45 94 54 99C50 93 49 85 53 78C56 74 59 71 63 69C56 70 50 71 45 74Z"
          fill="#111827"
        />
        <path
          d="M58 80C55 88 60 96 68 100C65 94 65 87 68 81C70 78 73 75 76 73C70 74 64 76 58 80Z"
          fill="#BA0C2F"
        />
      </svg>

      {/* Typography */}
      {showWordmark && (
        <div className="flex flex-col text-left leading-none">
          <span
            className={`font-black tracking-wider text-slate-900 dark:text-white uppercase ${currentSize.textMain}`}
            style={{ fontFamily: "'Cinzel', 'Trajan Pro', 'Georgia', serif, system-ui" }}
          >
            KENYA REVENUE
          </span>
          <span
            className={`font-black tracking-widest text-slate-900 dark:text-white uppercase mt-0.5 ${currentSize.textSub}`}
            style={{ fontFamily: "'Cinzel', 'Trajan Pro', 'Georgia', serif, system-ui" }}
          >
            AUTHORITY
          </span>
          {subtitle && (
            <span className="text-[10px] text-[#BA0C2F] font-bold tracking-tight uppercase mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
