import { Arr } from "../utils";

export const parse = (text: string) => text.split(/\n/).map(String);

export const exercise = (text: string, rarity: "most" | "least") => {
  const arr = new Arr(parse(text));
  const values = rarity === "most" ? arr.mostCommon(3) : arr.leastCommon(3);

  return values.reduce((acc, value) => acc * Number(value), 1);
};
