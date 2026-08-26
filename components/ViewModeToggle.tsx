type ViewModeToggleProps = {
  activeMode: "web" | "mobile";
};

export default function ViewModeToggle({ activeMode }: ViewModeToggleProps) {
  const itemClass = (mode: "web" | "mobile") =>
    [
      "flex h-10 min-w-16 items-center justify-center rounded-full px-4 text-sm font-bold transition md:h-12 md:min-w-24 md:px-6 md:text-base",
      activeMode === mode ? "bg-[#e9755f] text-white shadow-[0_12px_26px_rgba(233,117,95,0.32)]" : "text-[#9aa1b4]",
    ].join(" ");

  return (
    <div className="flex rounded-full bg-white/90 p-1.5 shadow-[0_16px_48px_rgba(229,150,132,0.18)]">
      <div className={itemClass("web")}>Web</div>
      <div className={itemClass("mobile")}>Mobile</div>
    </div>
  );
}
