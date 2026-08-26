"use client";

import { useEffect, useRef, useState } from "react";
import { maxSelectedSeats, seatSections, type SeatClass } from "@/data/seats";
import SeatSection from "./SeatSection";

type SeatMapProps = { selectedSeats: string[]; onToggleSeat: (seatId: string) => void; mobile?: boolean };

export default function SeatMap({ selectedSeats, onToggleSeat, mobile }: SeatMapProps) {
  const isFull = selectedSeats.length >= maxSelectedSeats;
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<SeatClass, HTMLElement | null>>({ business: null, first: null, economy: null });
  const [activeSection, setActiveSection] = useState<SeatClass>("business");

  useEffect(() => {
    const cabin = scrollRef.current;
    if (!cabin) return;
    const syncNavigation = () => {
      const cabinTop = cabin.getBoundingClientRect().top;
      const closest = seatSections.reduce((current, section) => {
        const candidate = sectionRefs.current[section.id];
        const currentElement = sectionRefs.current[current];
        if (!candidate || !currentElement) return current;
        return Math.abs(candidate.getBoundingClientRect().top - cabinTop) < Math.abs(currentElement.getBoundingClientRect().top - cabinTop) ? section.id : current;
      }, "business" as SeatClass);
      setActiveSection(closest);
    };
    cabin.addEventListener("scroll", syncNavigation, { passive: true });
    return () => cabin.removeEventListener("scroll", syncNavigation);
  }, []);

  function goToSection(id: SeatClass) {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  }

  return (
    <div className={mobile ? "w-full" : "flex h-full w-full flex-col items-center overflow-hidden px-8 py-5"}>
      {!mobile && <div className="mb-3 flex flex-col items-center gap-3"><div className="flex items-center gap-8"><span className="text-sm font-bold text-[#aeb4c5]">{selectedSeats.length}/2</span><div className="seat-progress" aria-label={`${selectedSeats.length} of 2 seats selected`}><span style={{ width: `${(selectedSeats.length / maxSelectedSeats) * 100}%` }} /></div></div><Legend availableText="Available" selectedText="Selected" /></div>}
      <nav aria-label="Cabin classes" className={`cabin-nav ${mobile ? "mb-3" : "mb-4"}`}>
        {seatSections.map((section) => <button key={section.id} onClick={() => goToSection(section.id)} className={activeSection === section.id ? "is-active" : ""}>{section.shortTitle}</button>)}
      </nav>
      <div className={["cabin-shell", mobile ? "mobile-cabin" : "desktop-cabin"].join(" ")}>
        <div ref={scrollRef} className="cabin-scroll" tabIndex={0} aria-label="Scrollable cabin seat map">
          <div className="cabin-content">
            {seatSections.map((section) => <SeatSection key={section.id} ref={(element) => { sectionRefs.current[section.id] = element; }} section={section} selectedSeats={selectedSeats} onToggleSeat={onToggleSeat} compact={mobile} disableAvailable={isFull} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

type LegendProps = { availableText: string; selectedText: string };
export function Legend({ availableText, selectedText }: LegendProps) {
  return <div className="flex items-center justify-center gap-5 text-sm font-bold text-[#9199ad]"><span className="flex items-center gap-2"><span className="h-4 w-4 rounded-md border-2 border-[#efb19f] bg-white" />{availableText}</span><span className="flex items-center gap-2"><span className="h-4 w-4 rounded-md bg-[#e9755f]" />{selectedText}</span><span className="flex items-center gap-2"><span className="h-4 w-4 rounded-md bg-[#e4e8f0]" />Taken</span></div>;
}
