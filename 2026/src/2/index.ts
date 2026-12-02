export const parse = (text: string) => text.split("");

const pattern = "roygbv";
const optimalPattern = "rvbgyo";

const findDistanceNext = (instruction: string, waypoint: string): number => {
  if (instruction === waypoint) return 6;
  const instIndex = pattern.indexOf(instruction);
  const waypointIndex = pattern.indexOf(waypoint);

  if (waypointIndex > instIndex) {
    const startOfPattern = pattern.slice(waypointIndex, 6);
    const endOfPattern = pattern.slice(0, waypointIndex);
    const newPattern = [...startOfPattern, ...endOfPattern];

    return newPattern.indexOf(instruction);
  }

  return instIndex - waypointIndex;
};

const loopThrough = (
  instructions: string[],
  currentWaypoint: string,
  distance: number = 0,
) => {
  const currInstruction = instructions.shift();
  if (!currInstruction) return distance;

  const additionalDistance = findDistanceNext(currInstruction, currentWaypoint);

  return loopThrough(
    instructions,
    currInstruction,
    distance + additionalDistance,
  );
};
export const exercise1 = (text: string) => {
  const program = parse(text);

  return loopThrough(program, "r");
};

export const rearrangeProgram = (instructions: string[]) =>
  instructions.toSorted((a, b) => {
    const optimalAIndex = optimalPattern.indexOf(a);
    const optimalBIndex = optimalPattern.indexOf(b);

    return optimalAIndex - optimalBIndex;
  });

export const exercise2 = (text: string) => {
  const program = parse(text);
  const rearrangedProgram = rearrangeProgram(program);

  return loopThrough(rearrangedProgram, "r");
};
