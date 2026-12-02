export const bindShortWords = <T>(messages: T): T => {
  return JSON.parse(JSON.stringify(messages), (_, value) => {
    return typeof value === 'string'
      ? value.replace(/(?<=^|\s)([aiouwz]) /gi, '$1 ')
      : value;
  });
};
