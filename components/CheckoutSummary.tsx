"use client";

import { useState } from "react";
import { seatSections } from "@/data/seats";
import AnimatedPrice from "./AnimatedPrice";

type CheckoutSummaryProps = { selectedSeats: string[]; total: number; onRemoveSeat: (seatId: string) => void; mobile?: boolean };

export default function CheckoutSummary({ selectedSeats, total, onRemoveSeat, mobile }: CheckoutSummaryProps) {
  const [confirmedSeats, setConfirmedSeats] = useState<string | null>(null);
  const selectionSignature = selectedSeats.join(",");
  const confirmed = confirmedSeats === selectionSignature && selectionSignature.length > 0;
  const fees = selectedSeats.length * 21;
  const grandTotal = total + fees;
  const action = () => { if (selectedSeats.length) setConfirmedSeats(selectionSignature); };

  if (mobile) return <div className="absolute inset-x-0 bottom-0 z-30 flex items-end gap-3 bg-white/95 px-6 pb-7 pt-3 backdrop-blur"><div className="w-16"><div className="text-xs font-bold text-[#a6aebf]">Total</div><div className="text-3xl font-black leading-none text-[#23283a]"><AnimatedPrice value={grandTotal} /></div></div><button onClick={action} disabled={!selectedSeats.length || confirmed} className="h-14 flex-1 rounded-full bg-[#e9e0dc] px-3 text-sm font-extrabold text-[#b9b1ad] transition enabled:bg-[#e9755f] enabled:text-white enabled:shadow-[0_16px_30px_rgba(233,117,95,0.24)]">{confirmed ? "Seats reserved ✓" : selectedSeats.length ? "Buy ticket" : "Select a seat"}</button></div>;

  return <aside className="hidden min-h-0 bg-white px-10 py-10 lg:flex lg:flex-col"><h2 className="text-xl font-extrabold text-[#242a3d]">Your selection</h2><div className="mt-6 space-y-3">{selectedSeats.length ? selectedSeats.map((seatId) => <SelectedSeatCard key={seatId} seatId={seatId} onRemove={() => onRemoveSeat(seatId)} />) : <div className="flex min-h-28 items-center justify-center rounded-3xl border-2 border-dashed border-[#f0d6cc] p-4 text-center text-base leading-6 text-[#c0b5b1]">Pick up to 2 seats<br />from the cabin map</div>}</div><div className="mt-auto"><SummaryLine label="Seats" value={selectedSeats.length ? selectedSeats.map(seatNumber).join(" · ") : "None"} /><SummaryLine label="Taxes & fees" value={`$${fees}`} /><div className="my-4 h-px bg-[#eee8e5]" /><div className="flex items-end justify-between"><span className="text-base text-[#98a0b2]">Total</span><span className="text-5xl font-black tracking-tight text-[#202638]"><AnimatedPrice value={grandTotal} /></span></div><button onClick={action} disabled={!selectedSeats.length || confirmed} className="mt-5 h-14 w-full rounded-full bg-[#e9e0dc] text-lg font-extrabold text-[#b9b1ad] transition enabled:bg-[#e9755f] enabled:text-white enabled:shadow-[0_16px_30px_rgba(233,117,95,0.24)]">{confirmed ? "Seats reserved ✓" : "Buy ticket"}</button></div></aside>;
}

function SelectedSeatCard({ seatId, onRemove }: { seatId: string; onRemove: () => void }) {
  const [sectionId, label] = seatId.split("-");
  const section = seatSections.find((item) => item.id === sectionId);
  return <article className="selected-seat-card"><div className="selected-seat-label">{label}</div><div className="min-w-0 flex-1"><h3>{section?.title ?? sectionId}</h3><p>Window · extra legroom</p></div><strong>${section?.price ?? 0}</strong><button onClick={onRemove} aria-label={`Remove seat ${label}`} className="remove-seat">×</button></article>;
}

function seatNumber(id: string) { return id.split("-")[1] ?? id; }
function SummaryLine({ label, value }: { label: string; value: string }) { return <div className="mb-5 flex items-center justify-between text-base"><span className="text-[#98a0b2]">{label}</span><span className="max-w-44 text-right font-extrabold text-[#303548]">{value}</span></div>; }
