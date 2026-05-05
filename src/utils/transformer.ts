const toSnakeCase = (str: string): string =>
  str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

export const transformKeysToSnakeCase = (
  obj: Record<string, any>,
): Record<string, any> => {
  return Object.entries(obj).reduce(
    (acc, [key, value]) => {
      const snakeKey = toSnakeCase(key);
      acc[snakeKey] = value;
      return acc;
    },
    {} as Record<string, any>,
  );
};
