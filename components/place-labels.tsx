import type { Place } from "@/lib/places";

export function PlaceLabels({ place }: { place: Place }) {
  return (
    <ul className="flex flex-wrap gap-2">
      <li className="bg-pink px-2 py-1 text-[10px] font-extrabold tracking-wide text-ink uppercase">Preview listing</li>
      {place.claimed ? (
        <li className="border border-paper px-2 py-1 text-[10px] font-extrabold tracking-wide uppercase">Claimed</li>
      ) : null}
      {place.paidPlacement ? (
        <li className="border border-yellow px-2 py-1 text-[10px] font-extrabold tracking-wide text-yellow uppercase">
          Paid placement
        </li>
      ) : null}
      {place.isNewOpening ? (
        <li className="border border-teal px-2 py-1 text-[10px] font-extrabold tracking-wide text-teal uppercase">New opening</li>
      ) : null}
    </ul>
  );
}
