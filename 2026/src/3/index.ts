import { Coord, Grid } from "../utils/Grid";

// splits the input into a grid of single characters, one row per line
export const parse = (text: string) => text.trim().split(/\n/).map((l) => l.split(""));

const TREE = "#";

// checks if the tree at [x, y] is the top left corner of a square this big
// so the other 3 corners all need to be trees too
const isSquare = (grid: Grid<string>, [x, y]: Coord, sideLength: number) =>
  grid.getValue([x + sideLength, y]) === TREE &&
  grid.getValue([x + sideLength, y + sideLength]) === TREE &&
  grid.getValue([x, y + sideLength]) === TREE;

// counts the squares where this tree is the top left corner
// only looking right and down means each square only gets counted once
const countSquaresFromTree = (grid: Grid<string>, [x, y]: Coord) => {
  // biggest square that still fits in the grid from here
  const maxSideLength = Math.min(
    grid.grid.length - y - 1,
    grid.grid[0].length - x - 1,
  );

  let squareCount = 0;
  for (let sideLength = 1; sideLength <= maxSideLength; sideLength++) {
    if (isSquare(grid, [x, y], sideLength)) squareCount++;
  }

  return squareCount;
};

// part 1 - count every straight square that has a tree on all 4 corners
export const exercise1 = (text: string) => {
  const grid = new Grid(parse(text));
  const trees = grid.getAllPoints(TREE);

  return trees.reduce(
    (acc, tree) => acc + countSquaresFromTree(grid, tree),
    0,
  );
};

// coords as strings so they work in a set, arrays compare by reference so [1,2] !== [1,2]
const toKey = ([x, y]: Coord) => `${x},${y}`;

// part 2 - same as part 1 but the squares can be tilted too
//
// i use every pair of trees as if its an edge, then turn it a quarter turn
// to find where the other two corners would be. if theres a tree at both its a square
export const exercise2 = (text: string) => {
  const grid = new Grid(parse(text));
  const trees = grid.getAllPoints(TREE);
  // quick way to check if theres a tree at a spot
  const treeKeys = new Set(trees.map(toKey));

  let squareCount = 0;
  trees.forEach(([ax, ay]) => {
    trees.forEach(([bx, by]) => {
      if (ax === bx && ay === by) return;

      // turn the step from a to b a quarter turn, (dx, dy) -> (-dy, dx)
      // then add it to b and a to get the other two corners
      const rotX = -(by - ay);
      const rotY = bx - ax;
      const c: Coord = [bx + rotX, by + rotY];
      const d: Coord = [ax + rotX, ay + rotY];

      // if theres a tree at both of the other corners then a and b really were an edge of a square
      if (treeKeys.has(toKey(c)) && treeKeys.has(toKey(d))) squareCount++;
    });
  });

  // divide by 4 because each square has 4 edges and i found it once from each,
  // without checking if id already counted it. going along an edge the other way
  // turns away from the square so it doesnt get counted extra
  return squareCount / 4;
};
