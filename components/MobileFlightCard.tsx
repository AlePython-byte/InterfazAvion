export default function MobileFlightCard() {
  return (
    <div className="mt-4 rounded-3xl bg-[#8198bd] px-6 py-6 text-white shadow-[0_16px_30px_rgba(91,113,151,0.2)]">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <div><div className="text-3xl font-black leading-none">MUC</div><div className="mt-2 text-sm text-white/70">Munich</div></div>
        <div className="relative flex items-center justify-center"><span className="h-px w-full border-t-2 border-dashed border-white/65" /><span className="route-plane absolute text-xl">✈</span></div>
        <div className="text-right"><div className="text-3xl font-black leading-none">LXR</div><div className="mt-2 text-sm text-white/70">London</div></div>
      </div>
    </div>
  );
}
