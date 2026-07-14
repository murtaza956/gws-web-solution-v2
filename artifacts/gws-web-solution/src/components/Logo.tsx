import { cn } from "@/lib/utils";

interface LogoProps {
  /** "light" = for use on dark/teal backgrounds, "dark" = for use on light backgrounds */
  variant?: "light" | "dark";
  /** hides the "WEB SOLUTION" subline, showing just the mark + "GWS" */
  compact?: boolean;
  className?: string;
}

/**
 * Professional GWS logo lockup: a monogram mark (bold "G" set inside a
 * rounded square, wrapped by a partial "growth orbit" ring) paired with a
 * two-tier wordmark that mixes the brand's display font (Syne, for "GWS")
 * with the body font (Plus Jakarta Sans, for the "WEB SOLUTION" subline).
 */
export function Logo({ variant = "dark", compact = false, className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Mark background */}
        <rect
          x="1" y="1" width="38" height="38" rx="9"
          className={isLight ? "fill-[#ff551a]" : "fill-primary"}
        />
        {/* Growth orbit ring (partial, leaves a gap top-right) */}
        <circle
          cx="20" cy="20" r="14.5"
          fill="none"
          className={isLight ? "stroke-white/70" : "stroke-[#ff551a]"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="72 20"
          transform="rotate(200 20 20)"
        />
        {/* Orbit dot marking the growth trajectory */}
        <circle cx="31" cy="12.5" r="2.1" className={isLight ? "fill-white" : "fill-[#ff551a]"} />
        {/* "G" letterform */}
        <text
          x="20" y="26"
          textAnchor="middle"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="15"
          className="fill-white"
        >
          G
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold text-2xl tracking-tight",
            isLight ? "text-white" : "text-primary"
          )}
        >
          GWS
        </span>
        {!compact && (
          <span
            className={cn(
              "font-sans font-semibold text-[9px] tracking-[0.25em] uppercase -mt-0.5",
              isLight ? "text-white/60" : "text-muted-foreground"
            )}
          >
            Web Solution
          </span>
        )}
      </div>
    </div>
  );
}
