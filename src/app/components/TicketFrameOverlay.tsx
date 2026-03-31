import React from "react";
import type { TicketVariant } from "./ticketTypes";

/**
 * Stroke path matching ticketMaskDefs: 260×420, rx 8, side notches r 10 at y 304.
 * Clockwise from top-left (after corner); arcs use sweep so notches bulge inward.
 */
export const TICKET_OUTLINE_PATH =
  "M 8 0 H 252 A 8 8 0 0 1 260 8 V 294 A 10 10 0 0 0 260 314 V 412 A 8 8 0 0 1 252 420 H 8 A 8 8 0 0 1 0 412 V 314 A 10 10 0 0 0 0 294 V 8 A 8 8 0 0 1 8 0 Z";

type Props = {
  variant: TicketVariant;
  className?: string;
};

export function TicketFrameOverlay({ variant, className = "" }: Props) {
  const stroke =
    variant === "optedIn" ? "#F17E09" : variant === "matchReady" ? "#00BC7C" : "#ffffff";
  const dash = variant === "optedIn" || variant === "matchReady" ? "7 5" : undefined;

  return (
    <svg
      className={className}
      viewBox="0 0 260 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d={TICKET_OUTLINE_PATH}
        stroke={stroke}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeDasharray={dash}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
