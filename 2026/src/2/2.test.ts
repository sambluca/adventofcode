import { exercise1, parse, exercise2, rearrangeProgram } from ".";
import { data } from "./data";

describe("parse", () => {
  test("roygbv", () => {
    const res = parse("roygbv");

    expect(res).toEqual(expect.arrayContaining(["r", "o", "y", "g", "b", "v"]));
  });
});

describe("exercise1", () => {
  test("obbvb", () => {
    const res = exercise1("obbvb");

    expect(res).toEqual(16);
  });

  test("roygbv", () => {
    const res = exercise1("roygbv");

    expect(res).toEqual(11);
  });
  test("vbgyor", () => {
    const res = exercise1("vbgyor");

    expect(res).toEqual(30);
  });

  test("vvvvvv", () => {
    const res = exercise1("vvvvvv");

    expect(res).toEqual(35);
  });

  test("data", () => {
    const res = exercise1(data);

    expect(res).toEqual(3577);
  });
});

describe("exercise2", () => {
  test("rearrange rybryb", () => {
    const res = rearrangeProgram("rybryb".split(""));

    expect(res).toEqual(["r", "r", "b", "b", "y", "y"]);
  });
  test("rybryb", () => {
    const res = exercise2("rybryb");

    expect(res).toEqual(32);
  });
  test("vrvbvg", () => {
    const res = exercise2("vrvbvg");

    expect(res).toEqual(33);
  });
  test("groovyyoyo", () => {
    const res = exercise2("groovyyoyo");

    expect(res).toEqual(55);
  });
  test("roygbvroygbvroygbv", () => {
    const res = exercise2("roygbvroygbvroygbv");

    expect(res).toEqual(103);
  });

  test("data", () => {
    const res = exercise2(data);

    expect(res).toEqual(5947);
  });
});
