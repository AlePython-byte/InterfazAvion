import { seatSections } from "@/data/seats";
import AnimatedPrice from "./AnimatedPrice";
import FlightRoute from "./FlightRoute";

type FlightDetailsProps = {
  selectedSeats: string[];
  total: number;
};

export default function FlightDetails({ selectedSeats, total }: FlightDetailsProps) {
  return (
    <aside className="hidden bg-gradient-to-b from-[#f5f8fd] to-[#edf4ff] px-9 py-12 lg:flex lg:flex-col">
      <div className="mb-10 flex items-center gap-4">
        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#aeb5c5] shadow-[0_12px_22px_rgba(168,180,199,0.18)]">
          ‹
        </button>
        <span className="text-base font-bold text-[#969fb2]">Flight details</span>
      </div>

      <div className="mb-10 rounded-3xl bg-white p-7 shadow-[0_22px_50px_rgba(151,166,190,0.14)]">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0ec] text-[#e9755f]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#e9755f]" />
          </div>
          <h2 className="max-w-32 text-xl font-extrabold leading-6 text-[#272c3f]">{selectedCategory(selectedSeats)}</h2>
        </div>
        <div className="grid grid-cols-2 gap-5 text-sm font-bold text-[#a1a9bb]">
          <span>Seat</span>
          <span>Seat</span>
          <span className="text-3xl leading-none text-[#283044]">{seatLabel(selectedSeats[0])}</span>
          <span className="text-3xl leading-none text-[#283044]">{seatLabel(selectedSeats[1])}</span>
        </div>
        <p className="mt-8 text-base text-[#8992a7]">
          Price: <span className="font-extrabold text-[#e9755f]"><AnimatedPrice value={total} /></span>
        </p>
      </div>

      <div className="mt-auto">
        <div>
          <div className="text-5xl font-black tracking-tight text-[#22283a]">MUC</div>
          <div className="mt-2 text-lg text-[#9fa7ba]">Munich</div>
        </div>
        <FlightRoute />
        <div>
          <div className="text-5xl font-black tracking-tight text-[#22283a]">LXR</div>
          <div className="mt-2 text-lg text-[#9fa7ba]">London</div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4">
          <InfoCard label="Date" value="Dec 1, 2026" />
          <InfoCard label="Flight" value="No 25" />
        </div>
      </div>
    </aside>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white px-5 py-4 shadow-[0_18px_42px_rgba(151,166,190,0.12)]">
      <div className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#a6aebf]">{label}</div>
      <div className="mt-2 text-base font-extrabold text-[#293044]">{value}</div>
    </div>
  );
}

function seatLabel(seatId?: string) {
  return seatId?.split("-")[1] ?? "--";
}

function selectedCategory(selectedSeats: string[]) {
  const sectionId = selectedSeats[0]?.split("-")[0];
  return seatSections.find((section) => section.id === sectionId)?.title ?? "Select a class";
}
