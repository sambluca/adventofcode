import { exercise1, parse, exercise2 } from ".";
import { data } from "./data";

const mockData = `162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`;

describe("parse", () => {
  test("mockData", () => {
    const res = parse(mockData);

    expect(res).toEqual(expect.arrayContaining([]));
  });
});

describe("exercise1", () => {
  test("mockData", () => {
    const res = exercise1(mockData);

    expect(res).toEqual(40);
  });

  test.skip("data", () => {
    const res = exercise1(data);

    expect(res).toEqual();
  });
});

describe.skip("exercise2", () => {
  test("mockData", () => {
    const res = exercise2(mockData);

    expect(res).toEqual();
  });

  test.skip("data", () => {
    const res = exercise2(data);

    expect(res).toEqual();
  });
});
