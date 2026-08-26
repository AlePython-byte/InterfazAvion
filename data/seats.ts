export type SeatClass = "business" | "first" | "economy";

export type SeatState = "available" | "selected" | "taken";

export type SeatInfo = {
  id: string;
  label: string;
  row: number;
  group: "left" | "right";
  state: Exclude<SeatState, "selected">;
  price: number;
};

export type SeatSectionData = {
  id: SeatClass;
  title: string;
  shortTitle: string;
  rows: number[];
  leftColumns: string[];
  rightColumns: string[];
  price: number;
  taken: string[];
};

export const maxSelectedSeats = 2;

export const seatSections: SeatSectionData[] = [
  {
    id: "business",
    title: "Business Class",
    shortTitle: "Business",
    rows: [1, 2, 3, 4],
    leftColumns: ["A", "B"],
    rightColumns: ["C", "D"],
    price: 180,
    taken: ["1C", "1D", "2A", "2D", "4A", "4B", "4C"],
  },
  {
    id: "first",
    title: "First Class",
    shortTitle: "First",
    rows: [1, 2, 3, 4, 5, 6],
    leftColumns: ["A", "B", "C"],
    rightColumns: ["D", "E"],
    price: 120,
    taken: ["1A", "3B", "3C", "4C", "4D", "5B", "5D", "5E"],
  },
  {
    id: "economy",
    title: "Economy Class",
    shortTitle: "Economy",
    rows: [7, 8, 9, 10, 11, 12, 13, 14],
    leftColumns: ["A", "B", "C"],
    rightColumns: ["D", "E", "F"],
    price: 45,
    taken: ["7B", "8E", "9A", "9F", "10C", "10D", "11B", "12E", "13A", "14F"],
  },
];

export function buildSeats(section: SeatSectionData): SeatInfo[] {
  return section.rows.flatMap((row) => {
    const leftSeats = section.leftColumns.map((label) => createSeat(section, row, label, "left"));
    const rightSeats = section.rightColumns.map((label) => createSeat(section, row, label, "right"));

    return [...leftSeats, ...rightSeats];
  });
}

function createSeat(
  section: SeatSectionData,
  row: number,
  label: string,
  group: "left" | "right",
): SeatInfo {
  const labelWithRow = `${row}${label}`;

  return {
    id: `${section.id}-${labelWithRow}`,
    label: labelWithRow,
    row,
    group,
    price: section.price,
    state: section.taken.includes(labelWithRow) ? "taken" : "available",
  };
}
