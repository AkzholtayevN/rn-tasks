export type SeatType = "lower" | "upper" | "side_lower" | "side_upper";
export type SeatStatus = "available" | "taken" | "selected";

export interface Seat {
  id: string;
  number: number;
  type: SeatType;
  status: SeatStatus;
  compartment: number;
}

export interface Carriage {
  id: string;
  number: number;
  type: "platzkart"; // плацкарт
  priceByType: Record<SeatType, number>;
  seats: Seat[];
}

function makeSeat(
  compartment: number,
  localNum: number,
  type: SeatType,
  takenProbability: number,
): Seat {
  const globalNum = (compartment - 1) * 4 + localNum;
  const sideBase = 32;
  let number: number;
  if (type === "side_lower") {
    number = sideBase + (compartment - 1) * 2 + 1;
  } else if (type === "side_upper") {
    number = sideBase + (compartment - 1) * 2 + 2;
  } else {
    number = (compartment - 1) * 4 + localNum;
  }

  return {
    id: `seat-${number}-${type}`,
    number,
    type,
    status: Math.random() < takenProbability ? "taken" : "available",
    compartment,
  };
}

function buildCarriage(): Carriage {
  const seats: Seat[] = [];

  for (let comp = 1; comp <= 8; comp++) {
    seats.push(makeSeat(comp, 1, "lower", 0.4));
    seats.push(makeSeat(comp, 2, "upper", 0.3));
    seats.push(makeSeat(comp, 3, "lower", 0.45));
    seats.push(makeSeat(comp, 4, "upper", 0.25));
  }

  for (let comp = 1; comp <= 8; comp++) {
    seats.push({
      id: `seat-side-lower-${comp}`,
      number: 32 + (comp - 1) * 2 + 1,
      type: "side_lower",
      status: Math.random() < 0.5 ? "taken" : "available",
      compartment: comp,
    });
    seats.push({
      id: `seat-side-upper-${comp}`,
      number: 32 + (comp - 1) * 2 + 2,
      type: "side_upper",
      status: Math.random() < 0.4 ? "taken" : "available",
      compartment: comp,
    });
  }

  return {
    id: "carriage-7",
    number: 7,
    type: "platzkart",
    priceByType: {
      lower: 45,
      upper: 32,
      side_lower: 28,
      side_upper: 22,
    },
    seats,
  };
}

let _carriage: Carriage | null = null;
export function getMockCarriage(): Carriage {
  if (!_carriage) {
    const origRandom = Math.random;
    let seed = 42;
    Math.random = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    _carriage = buildCarriage();
    Math.random = origRandom;
  }
  return _carriage;
}

export const SEAT_TYPE_LABELS: Record<SeatType, string> = {
  lower: "Нижнее",
  upper: "Верхнее",
  side_lower: "Боковое нижнее",
  side_upper: "Боковое верхнее",
};

export const SEAT_TYPE_COLORS: Record<SeatType, string> = {
  lower: "#3949ab",
  upper: "#5c6bc0",
  side_lower: "#7986cb",
  side_upper: "#9fa8da",
};
