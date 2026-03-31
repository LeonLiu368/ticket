import React, { useId, useState } from "react";
import EventCardBack from "../../imports/EventCardBack/EventCardBack";
import { TicketFrameOverlay } from "./TicketFrameOverlay";
import { TicketMaskDefs, ticketMaskCss } from "./ticketMaskDefs";
import type { TicketVariant } from "./ticketTypes";

export type { TicketVariant };

type Props = {
  variant?: TicketVariant;
};

export default function TicketCard({ variant = "default" }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const maskId = useId().replace(/:/g, "");

  const flipShadowClass =
    variant === "optedIn"
      ? "shadow-[0px_4px_15.8px_0px_rgba(241,126,9,0.15)]"
      : variant === "matchReady"
        ? "shadow-[0px_4px_15.8px_0px_rgba(0,188,124,0.15)]"
        : "shadow-[0px_4px_15.8px_0px_rgba(210,210,210,0.5)]";

  return (
    <div
      className="relative w-[260px] h-[420px] cursor-pointer [perspective:1000px]"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <TicketMaskDefs maskId={maskId} />

      <div
        className={`relative h-full w-full rounded-[8px] transition-transform duration-700 [transform-style:preserve-3d] ${flipShadowClass} ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Same fill in cutouts on front and back (matches typical page bg). */}
        <div className="absolute inset-0 z-0 rounded-[8px] bg-gray-50" aria-hidden />

        {/* Front of card */}
        <div className="absolute inset-0 z-[1] [backface-visibility:hidden]">
          {variant === "optedIn" && (
            <div
              className="absolute right-[-9.5px] top-[-14px] z-[3] box-border flex h-[20px] w-[72.5px] flex-none flex-row items-center justify-center gap-[6px] rounded-[999px] bg-[#F17E09] px-[12px] py-[4px]"
              aria-hidden
            >
              <span className="whitespace-nowrap text-center text-[11px] font-medium leading-none text-[#f9fafb]">
                opted
              </span>
            </div>
          )}
          {variant === "matchReady" && (
            <div
              className="absolute right-[-9.5px] top-[-14px] z-[3] box-border flex h-[20px] w-[108px] flex-none flex-row items-center justify-center gap-[6px] rounded-[999px] bg-[#00BC7C] px-[12px] py-[4px]"
              aria-hidden
            >
              <span className="whitespace-nowrap text-center text-[11px] font-medium leading-none text-[#f9fafb]">
                match ready
              </span>
            </div>
          )}

          <div
            className="relative h-full w-full bg-[#F9FAFB]"
            style={ticketMaskCss(maskId)}
          >
            {/* Image section - top portion */}
            <div className="absolute left-[20px] right-[20px] top-[19px] h-[262px] overflow-hidden">
              <img
                src="/images/cardFront.png"
                alt="Event"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Dashed line divider */}
            <div className="absolute bottom-[116px] left-[24px] right-[24px] h-0">
              <svg className="block h-[2px] w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 212 2">
                <line stroke="#E5E7EB" strokeDasharray="6 6" strokeLinecap="round" strokeWidth="2" x1="1" x2="211" y1="1" y2="1" />
              </svg>
            </div>

            {/* Bottom section with text */}
            <div className="absolute bottom-0 left-[20px] right-[20px] flex h-[116px] flex-col items-start justify-center gap-[4px] rounded-[8px] px-[8px] py-[20px] backdrop-blur-[0.75px]">
              <p className="w-full text-center font-['Inria_Serif:Bold_Italic',sans-serif] text-[16px] italic leading-[1.3] text-[#374151]">
                Weekend Meet-Up
              </p>
              <p className="w-full text-center font-['Helvetica_Neue:Medium',sans-serif] text-[12px] leading-[1.3] text-[#6b7280]">
                Thursday 8 PM
              </p>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute inset-0 z-[1] [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={ticketMaskCss(maskId)}
        >
          <EventCardBack waitForMatch={variant === "optedIn"} />
        </div>

        {/* Stroke sits above face art so dashed orange/green stay visible when flipped. */}
        <TicketFrameOverlay variant={variant} className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible" />

        {variant === "grayedOut" && (
          <div
            className="absolute inset-0 z-[15] rounded-[8px] bg-white/80"
            style={ticketMaskCss(maskId)}
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
