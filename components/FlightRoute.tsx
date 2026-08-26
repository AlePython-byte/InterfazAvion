export default function FlightRoute() {
  return (
    <div className="relative my-10 h-20 w-full">
      <div className="route-arc" />
      <div className="absolute bottom-2 left-0 h-3 w-3 rounded-full bg-[#e9755f]" />
      <div className="absolute bottom-2 right-2 h-3 w-3 rounded-full bg-[#e9755f]" />
      <div className="route-plane absolute left-0 top-2 text-2xl text-[#e9755f]">✈</div>
      <div className="absolute bottom-0 right-0 text-xs font-semibold text-[#a4acbe]">2h&nbsp;&nbsp;10m</div>
    </div>
  );
}
