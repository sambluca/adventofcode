import { exercise1, parse, exercise2 } from ".";
import { data } from "./data";

const mockData = `#...#
.....
.....
.....
#...#`;

describe.skip("parse", () => {
  test("mockData", () => {
    const res = parse(mockData);

    expect(res).toEqual(expect.arrayContaining([]));
  });
});

describe("exercise1", () => {
  test("mockData", () => {
    const res = exercise1(mockData);

    expect(res).toEqual(1);
  });

  test("data", () => {
    const res = exercise1(data);

    expect(res).toEqual(318);
  });
});

const rotatedMocks = [
  `.#...
....#
.....
#....
...#.`,
  `..#..
.....
#...#
.....
..#..`,
  `....#..
.......
#......
.......
......#
.......
..#....`,
];

describe("exercise2", () => {
  test("mockData", () => {
    const res = exercise2(mockData);

    expect(res).toEqual(1);
  });

  test.each(rotatedMocks)("rotated square %#", (map) => {
    const res = exercise2(map);

    expect(res).toEqual(1);
  });

  test("data", () => {
    const res = exercise2(data);

    expect(res).toEqual(1284);
  });
});
