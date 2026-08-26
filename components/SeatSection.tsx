import { forwardRef } from "react";
import { buildSeats, type SeatSectionData, type SeatState } from "@/data/seats";
import Seat from "./Seat";

type SeatSectionProps = {
  section: SeatSectionData;
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  compact?: boolean;
  disableAvailable?: boolean;
};

const SeatSection = forwardRef<HTMLElement, SeatSectionProps>(function SeatSection({
  section,
  selectedSeats,
  onToggleSeat,
  compact,
  disableAvailable,
}, ref) {
  const seats = buildSeats(section);

  return (
    <section ref={ref} className="seat-section flex flex-col items-center">
      <h2 className="mb-5 text-base font-extrabold text-[#303547]">{section.title}</h2>
      <div className="space-y-3">
        {section.rows.map((row) => {
          const leftSeats = seats.filter((seat) => seat.row === row && seat.group === "left");
          const rightSeats = seats.filter((seat) => seat.row === row && seat.group === "right");

          return (
            <div key={`${section.id}-${row}`} className="grid grid-cols-[1fr_2.2rem_1fr] items-center gap-4">
              <div className="flex justify-end gap-2.5">
                {leftSeats.map((seat) => {
                  const state: SeatState = selectedSeats.includes(seat.id) ? "selected" : seat.state;

                  return (
                    <Seat
                      key={`${section.id}-${seat.id}`}
                      label={seat.label}
                      state={state}
                      compact={compact}
                      disabled={disableAvailable && state === "available"}
                      onClick={() => onToggleSeat(seat.id)}
                    />
                  );
                })}
              </div>
              <div className="text-center text-sm font-semibold text-[#b5bdcc]">{row}</div>
              <div className="flex justify-start gap-2.5">
                {rightSeats.map((seat) => {
                  const state: SeatState = selectedSeats.includes(seat.id) ? "selected" : seat.state;

                  return (
                    <Seat
                      key={`${section.id}-${seat.id}`}
                      label={seat.label}
                      state={state}
                      compact={compact}
                      disabled={disableAvailable && state === "available"}
                      onClick={() => onToggleSeat(seat.id)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});

SeatSection.displayName = "SeatSection";
export default SeatSection;
