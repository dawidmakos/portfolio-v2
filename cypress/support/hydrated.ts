export const hydrated = ([el]: JQuery<HTMLElement>) => {
  expect(Object.keys(el).some((key) => key.startsWith('__react'))).to.equal(
    true,
  );
};
