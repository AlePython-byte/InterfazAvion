import ViewModeToggle from "./ViewModeToggle";

type HeaderProps = {
  activeMode: "web" | "mobile";
};

export default function Header({ activeMode }: HeaderProps) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-[86rem] items-center justify-between px-5 pt-8 md:px-10 xl:px-0">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ef876f] text-2xl leading-none text-white shadow-[0_18px_34px_rgba(233,117,95,0.26)] md:h-14 md:w-14 md:text-3xl">
          <span className="-translate-y-px">✈</span>
        </div>
        <div>
          <div className="text-xl font-extrabold leading-none text-[#252a3c] md:text-2xl">Aerial</div>
          <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#aeb4c5] md:text-sm md:tracking-[0.22em]">Seat Selection</div>
        </div>
      </div>
      <ViewModeToggle activeMode={activeMode} />
    </header>
  );
}
