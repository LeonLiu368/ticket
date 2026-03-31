import React from "react";

/** Side cutouts at the perforation line (y = 304 for 420px-tall ticket). */
const CUTOUT_R = 10;
const TICKET_W = 260;
const TICKET_H = 420;
const PERFORATION_Y = 304;

type Props = { maskId: string };

/**
 * Inline SVG mask: rounded ticket minus two edge circles so the page background shows through.
 */
export function TicketMaskDefs({ maskId }: Props) {
  return (
    <svg width="0" height="0" className="absolute overflow-hidden" aria-hidden>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={TICKET_W} height={TICKET_H}>
          <rect x="0" y="0" width={TICKET_W} height={TICKET_H} rx="8" ry="8" fill="white" />
          <circle cx="0" cy={PERFORATION_Y} r={CUTOUT_R} fill="black" />
          <circle cx={TICKET_W} cy={PERFORATION_Y} r={CUTOUT_R} fill="black" />
        </mask>
      </defs>
    </svg>
  );
}

export function ticketMaskCss(maskId: string): React.CSSProperties {
  const url = `url(#${maskId})`;
  return {
    mask: url,
    WebkitMask: url,
    maskSize: `${TICKET_W}px ${TICKET_H}px`,
    WebkitMaskSize: `${TICKET_W}px ${TICKET_H}px`,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "0 0",
    WebkitMaskPosition: "0 0",
  };
}
