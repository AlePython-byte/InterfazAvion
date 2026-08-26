import type { SeatState } from "@/data/seats";

type SeatProps = {
  label: string;
  state: SeatState;
  disabled?: boolean;
  compact?: boolean;
  onClick?: () => void;
};

export default function Seat({ label, state, disabled, compact, onClick }: SeatProps) {
  const stateClass = {
    available: "border-[#efb19f] bg-white text-[#e58a76] hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(239,177,159,0.18)]",
    selected: "border-[#e9755f] bg-[#e9755f] text-white shadow-[0_10px_18px_rgba(233,117,95,0.28)]",
    taken: "border-[#e4e8f0] bg-[#dfe4ee] text-[#b9c0cf]",
  }[state];

  return (
    <button
      aria-label={`Seat ${label}${state === "taken" ? ", unavailable" : ""}`}
      disabled={state === "taken" || disabled}
      onClick={onClick}
      className={[
        "flex shrink-0 items-center justify-center rounded-[0.7rem] border-2 font-bold transition duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9755f]",
        compact ? "h-8 w-8 text-xs md:h-9 md:w-9" : "h-10 w-10 text-sm lg:h-11 lg:w-11",
        stateClass,
        state === "selected" ? "seat-is-selected" : "",
        disabled && state === "available" ? "cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none" : "",
      ].join(" ")}
    >
      {label}
    </button>
  );
}
