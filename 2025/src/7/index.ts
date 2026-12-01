import { Coord, Grid } from "../utils/Grid";

export const parse = (text: string) => text.split(/\n/).map((i) => i.split(""));

const processBeam = (
  grid: Grid<string>,
  beamPoint: Coord,
  timelineCount: number,
  countSplits: boolean
): {
  nextPositions: Map<string, number>;
  splitCount: number;
  exitCount: number;
} => {
  const {
    south: below,
    southEast: left,
    southWest: right,
  } = grid.getSurroundingValues(beamPoint);

  const nextPositions = new Map<string, number>();
  let splitCount = 0;
  let exitCount = 0;

  if (below.value === undefined) {
    exitCount = timelineCount;
    return { nextPositions, splitCount, exitCount };
  }

  if (below.value === ".") {
    const [x, y] = below.coord;
    grid.grid[y][x] = "|";
    const nextKey = JSON.stringify(below.coord);
    nextPositions.set(nextKey, timelineCount);
    return { nextPositions, splitCount, exitCount };
  }

  if (below.value === "|") {
    const nextKey = JSON.stringify(below.coord);
    nextPositions.set(nextKey, timelineCount);
    return { nextPositions, splitCount, exitCount };
  }

  if (below.value === "^") {
    if (countSplits) splitCount = 1;

    const [leftX, leftY] = left.coord;
    const [rightX, rightY] = right.coord;

    if (left.value === "." || (left.value === "|" && !countSplits)) {
      if (left.value === ".") grid.grid[leftY][leftX] = "|";
      const leftKey = JSON.stringify(left.coord);
      nextPositions.set(leftKey, timelineCount);
    }

    if (right.value === "." || (right.value === "|" && !countSplits)) {
      if (right.value === ".") grid.grid[rightY][rightX] = "|";
      const rightKey = JSON.stringify(right.coord);
      nextPositions.set(rightKey, timelineCount);
    }
  }

  return { nextPositions, splitCount, exitCount };
};

const solve = (text: string, countSplits: boolean): number => {
  const grid = new Grid(parse(text));
  const startPoint = grid.getPoint("S");

  const activePositions = new Map<string, number>();
  activePositions.set(JSON.stringify(startPoint), 1);

  const processed = new Set<string>();
  let totalSplits = 0;
  let totalExits = 0;

  while (activePositions.size > 0) {
    const newPositions = new Map<string, number>();

    for (const [posKey, timelineCount] of activePositions.entries()) {
      if (processed.has(posKey)) continue;
      processed.add(posKey);

      const beamPoint: Coord = JSON.parse(posKey);
      const { nextPositions, splitCount, exitCount } = processBeam(
        grid,
        beamPoint,
        timelineCount,
        countSplits
      );

      totalSplits += splitCount;
      totalExits += exitCount;

      for (const [nextKey, count] of nextPositions.entries()) {
        newPositions.set(nextKey, (newPositions.get(nextKey) || 0) + count);
      }
    }

    activePositions.clear();
    for (const [key, count] of newPositions.entries()) {
      activePositions.set(key, count);
    }
  }

  return countSplits ? totalSplits : totalExits;
};

export const exercise1 = (text: string) => solve(text, true);

export const exercise2 = (text: string) => solve(text, false);
