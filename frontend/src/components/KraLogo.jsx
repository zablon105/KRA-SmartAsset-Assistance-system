import React from "react";

/**
 * Official Kenya Revenue Authority (KRA) Logo Component.
 * Supports rendering the vector lion emblem alone (e.g. for sidebar badges)
 * or paired with full official typography ("KENYA REVENUE AUTHORITY").
 */
export default function KraLogo({
  className = "",
  emblemHeight = 44,
  showWordmark = true,
  wordmarkColor = "text-slate-900",
}) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Vector KRA Lion Emblem */}
      <svg
        width={emblemHeight}
        height={emblemHeight}
        viewBox="12.38 22.11 158.68 158.68"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-2xs"
        aria-hidden="true"
      >
        <circle cx="91.72" cy="101.45" fill="#fff" r="79.34" />
        {/* Red Lion Face & Tufts */}
        <path
          d="m98.4 87.9c1.74 4.51 3.73 8.94 5.16 13.54 2.27 7.31 6.84 12 13.98 14.86 3.64 1.46 7.03 3.99 9.94 6.68 4.69 4.33 8.84 4.57 12.45-.76 2.3-3.39 3.67-7.45 5.21-11.3.98-2.47-.31-4.08-2.79-4.6-2.82-.59-5.68-.98-8.51-1.53-3.27-.64-4.75-2.72-4.15-5.98.59-3.21 3.08-3.6 5.76-3.27 2.34.29 4.66.74 6.98 1.18 2.54.47 4.12-.45 4.47-3.06.59-4.42 1.21-8.84 1.59-13.27.3-3.46-1.36-5.85-4.81-6.65-5.44-1.28-9.49-4.42-12.26-9.15-10.07-17.17-25.55-27-44.08-32.74-.49-.15-.95-.38-1.56-.63 22.58-3.35 58.42 9.15 71.65 42.61 12.64 31.98.94 71.9-25.4 85.11-.17-.79-.48-1.52-.47-2.25.19-9.33-3.96-16.67-10.5-22.88a671.57 671.57 0 0 0 -13.31-12.28c-10.24-9.16-12.87-20.56-9.35-33.63z"
          fill="#c8102e"
        />
        {/* Black Lion Mane Contours */}
        <path
          d="m36.08 144.85c-6.84-8.89-12.06-18.66-13.9-29.85-4.46-27.19 2.83-50.53 24.39-68.31 9.16-7.55 19.95-11.6 32.25-8.76 1.22.28 2.37.83 4.67 1.65-27.03 13.52-43.37 33.25-42.47 64.22 3.9-4.8 7.54-9.86 11.79-14.33 4.29-4.51 9.21-8.43 13.85-12.61.35.31.69.62 1.04.93-.95 1.27-1.9 2.53-2.85 3.8-6.21 8.29-12.63 16.43-18.57 24.9-6.43 9.17-9.57 19.46-8.94 30.78.13 2.43.02 4.88.02 7.32-.42.08-.85.17-1.28.26zm26.01 21.02c.72-1.36.82-1.8 1.09-2.02 11.62-9.55 14.94-22.83 16.92-36.86.65-4.61 2.21-9.12 3.68-13.57.51-1.55 2-2.77 3.58-4.85.72 7.37 1.29 13.68 1.98 19.97.51 4.68 1.43 9.32 1.75 14.01.7 9.98-2.92 18.49-9.65 25.69-.99 1.06-3.02 2.08-4.29 1.8-4.91-1.04-9.72-2.63-15.06-4.17zm20.49-83.29c-1.99 3.83-3.9 7.7-5.99 11.47-4.13 7.46-6 15.44-4.76 23.86 2.49 17.01-4.92 29.35-17.74 39.42-2.04 1.61-3.51 1.73-5.38-.04-2.06-1.95-4.29-3.71-6.46-5.57.47-.7.61-1.11.89-1.31 13.12-9.1 18.74-22.43 21.18-37.55 1.26-7.8 2.68-15.61 7.76-21.97 2.76-3.45 6.2-6.36 9.34-9.51.39.4.77.8 1.16 1.2zm31.75 86.13a28146 28146 0 0 1 -18.01 3.5c.56-10.2 1.06-19.36 1.54-28.08 5.3 7.91 10.63 15.87 16.47 24.58zm-15.12-108.2c1.53-.41 3.04-.99 4.59-1.2 2.06-.28 4.16-.31 6.24-.39 8.11-.31 10.59 2.96 8.26 12.18-3.56-9.49-12.17-7.35-19.02-9.1-.02-.49-.05-.99-.07-1.49z"
          fill="#111827"
        />
      </svg>

      {/* Official Typography (hidden if showWordmark is false) */}
      {showWordmark && (
        <div className="flex flex-col justify-center text-left leading-none">
          <span
            className={`text-sm sm:text-base font-black tracking-wider ${wordmarkColor} uppercase`}
            style={{ fontFamily: "'Cinzel', 'Trajan Pro', 'Georgia', serif, system-ui" }}
          >
            KENYA REVENUE
          </span>
          <span
            className={`text-[11px] sm:text-xs font-bold tracking-[0.26em] ${wordmarkColor} uppercase mt-0.5`}
            style={{ fontFamily: "'Cinzel', 'Trajan Pro', 'Georgia', serif, system-ui" }}
          >
            AUTHORITY
          </span>
        </div>
      )}
    </div>
  );
}
