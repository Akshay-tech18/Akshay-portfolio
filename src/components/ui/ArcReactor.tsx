import { cn } from "@/lib/utils";

interface ArcReactorProps {
  size?: "sm" | "lg";
  className?: string;
}

const COIL_ANGLES = Array.from({ length: 10 }, (_, i) => i * 36);
const TICK_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Stark-engineered Arc Reactor SVG using its authentic ice-blue / arc-cyan
 * core luminosity (#22D3EE / #38BDF8 / #E0F2FE) paired with dark titanium
 * housing and copper-gold induction coils. Scoped strictly to the reactor.
 */
export function ArcReactor({ size = "sm", className }: ArcReactorProps) {
  const isLarge = size === "lg";
  const px = isLarge ? 260 : 28;

  if (!isLarge) {
    return (
      <div
        className={cn(
          "relative inline-flex h-7 w-7 items-center justify-center select-none",
          className
        )}
        aria-hidden="true"
      >
        <svg width={px} height={px} viewBox="0 0 64 64" fill="none">
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="#090D14"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
          />
          <circle
            cx="32"
            cy="32"
            r="22"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeDasharray="9 4.8"
          />
          <circle
            cx="32"
            cy="32"
            r="14"
            fill="#07131E"
            stroke="#22D3EE"
            strokeOpacity="0.85"
            strokeWidth="1.6"
          />
          <polygon
            points="32,23 41,38 23,38"
            fill="#E0F2FE"
            fillOpacity="0.95"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative inline-flex h-60 w-60 items-center justify-center select-none sm:h-68 sm:w-68",
        className
      )}
      aria-hidden="true"
    >
      {/* Authentic Arc Reactor blue/cyan energy aura */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.3)_0%,rgba(34,211,238,0.14)_46%,transparent_74%)] blur-xl" />

      <svg
        width={px}
        height={px}
        viewBox="0 0 240 240"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="reactor-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="32%" stopColor="#E0F2FE" stopOpacity="0.96" />
            <stop offset="65%" stopColor="#22D3EE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="stark-chassis"
            x1="0"
            y1="0"
            x2="240"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#27272A" />
            <stop offset="50%" stopColor="#09090B" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="coil-titanium" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="45%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>
        </defs>

        {/* Outer Titanium Housing */}
        <circle
          cx="120"
          cy="120"
          r="112"
          fill="url(#stark-chassis)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="120"
          r="104"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1"
        />

        {/* Perimeter Calibration Ticks */}
        <g>
          {TICK_ANGLES.map((angle) => (
            <line
              key={angle}
              x1="120"
              y1="11"
              x2="120"
              y2={angle % 90 === 0 ? "18" : "15"}
              stroke={
                angle % 90 === 0 ? "#38BDF8" : "rgba(255,255,255,0.24)"
              }
              strokeWidth={angle % 90 === 0 ? "1.6" : "1"}
              transform={`rotate(${angle} 120 120)`}
            />
          ))}
        </g>

        {/* Recessed Palladium/Dark Ring */}
        <circle
          cx="120"
          cy="120"
          r="94"
          fill="#05080D"
          stroke="rgba(56,189,248,0.2)"
          strokeWidth="1.2"
        />

        {/* 10 Segmented Toroidal Coils */}
        <g className="origin-center animate-spin-slow">
          {COIL_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 120 120)`}>
              <rect
                x="111"
                y="29"
                width="18"
                height="24"
                rx="3"
                fill="url(#coil-titanium)"
                fillOpacity="0.92"
                stroke="#0C4A6E"
                strokeWidth="1"
              />
              <line
                x1="113"
                y1="35"
                x2="127"
                y2="35"
                stroke="#082F49"
                strokeWidth="1"
              />
              <line
                x1="113"
                y1="41"
                x2="127"
                y2="41"
                stroke="#082F49"
                strokeWidth="1"
              />
              <line
                x1="113"
                y1="47"
                x2="127"
                y2="47"
                stroke="#082F49"
                strokeWidth="1"
              />
              {/* Copper conductor strut */}
              <line
                x1="120"
                y1="53"
                x2="120"
                y2="64"
                stroke="#D97706"
                strokeWidth="2"
              />
            </g>
          ))}
        </g>

        {/* Inner Ring & Energy Well */}
        <circle
          cx="120"
          cy="120"
          r="64"
          fill="#040911"
          stroke="rgba(34,211,238,0.55)"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="120"
          r="56"
          stroke="rgba(224,242,254,0.2)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Radiant Arc Energy Core */}
        <circle cx="120" cy="120" r="52" fill="url(#reactor-core-glow)" />

        {/* Mark VI Triangular Core Aperture */}
        <polygon
          points="120,76 158,142 82,142"
          fill="rgba(224, 242, 254, 0.22)"
          stroke="#38BDF8"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="120,88 148,136 92,136"
          fill="rgba(240, 249, 255, 0.94)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Central Emitter */}
        <circle cx="120" cy="120" r="5" fill="#FFFFFF" />
        <circle
          cx="120"
          cy="120"
          r="9"
          stroke="#22D3EE"
          strokeOpacity="0.85"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
