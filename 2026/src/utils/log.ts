export const log = (logValues: object, title?: string) => {
  const keyValues = Object.entries(logValues);

  if (title) console.log(title);
  keyValues.forEach(([key, value]) => {
    console.log(key, ": ", JSON.stringify(value));
  });
};
