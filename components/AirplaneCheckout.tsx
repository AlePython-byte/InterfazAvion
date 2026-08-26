"use client";

import { useMemo, useState } from "react";
import { maxSelectedSeats, seatSections } from "@/data/seats";
import CheckoutSummary from "./CheckoutSummary";
import FlightDetails from "./FlightDetails";
import MobileFlightCard from "./MobileFlightCard";
import SeatMap, { Legend } from "./SeatMap";

export default function AirplaneCheckout() {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const seatPrices = useMemo<Map<string, number>>(() => {
    return new Map<string, number>(
      seatSections.flatMap((section) =>
        section.rows.flatMap((row) =>
          [...section.leftColumns, ...section.rightColumns].map((column) => [`${section.id}-${row}${column}`, section.price]),
        ),
      ),
    );
  }, []);

  const total = selectedSeats.reduce((sum, seatId) => sum + (seatPrices.get(seatId) ?? 0), 0);

  function toggleSeat(seatId: string) {
    setSelectedSeats((currentSeats) => {
      if (currentSeats.includes(seatId)) {
        return currentSeats.filter((selectedSeat) => selectedSeat !== seatId);
      }

      if (currentSeats.length >= maxSelectedSeats) {
        return currentSeats;
      }

      return [...currentSeats, seatId];
    });
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#262c3e]">

      <section className="hidden min-h-screen lg:block">
        <div className="grid min-h-[60rem] w-full grid-cols-[0.9fr_2.25fr_1.1fr] overflow-hidden bg-white">
          <FlightDetails selectedSeats={selectedSeats} total={total} />
          <SeatMap selectedSeats={selectedSeats} onToggleSeat={toggleSeat} />
          <CheckoutSummary selectedSeats={selectedSeats} total={total} onRemoveSeat={toggleSeat} />
        </div>
      </section>

      <section className="mx-auto flex min-h-screen w-full justify-center lg:hidden">
        <div className="phone-frame relative h-[100svh] min-h-[42rem] w-full max-w-[33.5rem] overflow-hidden bg-white px-8 pb-24 pt-5">
          <div className="mb-5 grid grid-cols-3 items-center text-[#4d546a]">
            <div className="text-base font-extrabold">9:41</div>
            <div className="mx-auto h-9 w-32 rounded-full bg-[#171b26]" />
            <div className="flex justify-end gap-1.5">
              <span className="h-3 w-1 rounded-sm bg-[#4d546a]" />
              <span className="h-3 w-1 rounded-sm bg-[#4d546a]" />
              <span className="h-3 w-1 rounded-sm bg-[#4d546a]" />
            </div>
          </div>

          <div className="mb-4 grid grid-cols-3 items-center">
            <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f7fc] text-2xl font-bold text-[#737b90]">‹</button>
            <div className="text-center text-base font-bold text-[#b3bbc9]">{selectedSeats.length}/2</div>
            <button className="ml-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f7fc] text-xl font-bold text-[#737b90]">⚙</button>
          </div>

          <MobileFlightCard />
          <div className="my-5">
            <Legend availableText="Free" selectedText="Yours" />
          </div>
          <SeatMap selectedSeats={selectedSeats} onToggleSeat={toggleSeat} mobile />
          <CheckoutSummary selectedSeats={selectedSeats} total={total} onRemoveSeat={toggleSeat} mobile />
        </div>
      </section>
    </main>
  );
}
