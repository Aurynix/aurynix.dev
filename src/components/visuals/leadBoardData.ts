// Pulse lead board layout, shared by LeadBoard (client) and ProductCard (server).

export const BOARD_SIZE = 8;

/** [row, col, score] of the red squares, in the order they appear. */
export const HOT_LEADS: [number, number, number][] = [
  [1, 5, 98],
  [2, 2, 96],
  [4, 6, 91],
  [5, 1, 88],
  [6, 4, 83],
];

export const HOT_SCORES = HOT_LEADS.map(([, , score]) => score);
