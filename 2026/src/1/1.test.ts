import { parse, exercise } from ".";
import { data } from "./data";

const mockData = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

describe("parse", () => {
  test("mockData", () => {
    const res = parse(mockData);

    expect(res).toEqual(
      expect.arrayContaining([
        "57",
        "57",
        "55",
        "57",
        "76",
        "78",
        "57",
        "45",
        "43",
        "78",
        "43",
        "76",
        "43",
        "78",
        "57",
        "45",
        "57",
        "76",
        "43",
        "43",
        "76",
      ]),
    );
  });
});

// Maybe there's a faster way to find what they're looking for: identify the three most common IDs in the list. For example:

describe("exercise1", () => {
  test("mockData", () => {
    const res = exercise(mockData, "most");

    expect(res).toEqual(186276);
  });

  test("data", () => {
    const res = exercise(data, "most");

    expect(res).toEqual(147517440);
  });
});

describe("exercise2", () => {
  test("mockData", () => {
    const res = exercise(mockData, "least");

    expect(res).toEqual(193050);
  });

  test("data", () => {
    const res = exercise(data, "least");

    expect(res).toEqual(333520242);
  });
});
