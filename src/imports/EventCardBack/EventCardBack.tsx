import svgPaths from "./svg-dkkph6dp0m";

function TitleTime() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.3] relative shrink-0 text-center w-full" data-name="Title & Time">
      <p className="font-['Inria_Serif:Bold_Italic',sans-serif] italic relative shrink-0 text-[#374151] text-[16px] w-full">Weekend Meet-Up</p>
      <p className="font-['Helvetica_Neue:Medium',sans-serif] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-full">Thursday 8 PM</p>
    </div>
  );
}

function Description() {
  return (
    <div className="absolute backdrop-blur-[0.75px] content-stretch flex flex-col gap-[24px] h-[304px] items-start justify-center left-0 px-[32px] py-[20px] right-0 rounded-[8px] top-0" data-name="Description">
      <TitleTime />
      <p className="font-['Helvetica_Neue:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#374151] text-[14px] w-full">A cozy evening to ease into the weekend. Think rooftop drinks, lo-fi beats, and good company.</p>
    </div>
  );
}

type EventCardBackProps = {
  /** When true (opted-in ticket), show disabled-style “Wait for your match” CTA. */
  waitForMatch?: boolean;
};

export default function EventCardBack({ waitForMatch = false }: EventCardBackProps) {
  return (
    <div className="relative size-full" data-name="Event Card / Back">
      <div className="absolute h-[420px] left-0 top-0 w-[260px]" data-name="Background">
        <div className="absolute inset-[-2.81%_-6.08%_-4.71%_-6.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 291.6 451.6">
            <g filter="url(#filter0_d_1_550)" id="Background">
              <mask fill="white" id="path-1-inside-1_1_550">
                <path d={svgPaths.p199d4f00} />
              </mask>
              <path d={svgPaths.p199d4f00} fill="var(--fill-0, #F9FAFB)" />
              <path d={svgPaths.p4a1c600} fill="var(--stroke-0, white)" mask="url(#path-1-inside-1_1_550)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="451.6" id="filter0_d_1_550" width="291.6" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="7.9" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.824745 0 0 0 0 0.824745 0 0 0 0 0.824745 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_550" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_550" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      {waitForMatch ? (
        <div
          className="absolute bottom-[38px] left-[32px] right-[32px] flex h-[43px] flex-row items-center justify-center gap-[10px] rounded-[999px] bg-[#F3F4F6] px-[32px] py-[12px]"
          data-name="CTA"
        >
          <p className="whitespace-nowrap font-['Helvetica_Neue:Medium',sans-serif] text-[16px] font-medium leading-[120%] text-[#D1D5DB]">
            Wait for your match
          </p>
        </div>
      ) : (
        <div
          className="absolute bottom-[38px] left-[32px] right-[32px] flex cursor-pointer flex-row items-center justify-center gap-[10px] rounded-[999px] bg-[#f17e09] px-[32px] py-[12px] shadow-[0px_4px_8.5px_0px_rgba(121,85,25,0.08)]"
          data-name="CTA"
        >
          <p className="whitespace-nowrap font-['Helvetica_Neue:Medium',sans-serif] text-[16px] font-medium leading-[1.2] text-[#f9fafb]">
            I’m In
          </p>
        </div>
      )}
      <div className="absolute bottom-[116px] h-0 left-[24px] right-[24px]" data-name="Divider">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 212 2">
            <line id="Divider" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="6 6" strokeLinecap="round" strokeWidth="2" x1="1" x2="211" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Description />
    </div>
  );
}