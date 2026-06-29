export const parseValue = value => {
  if (typeof value === 'number') return value;

  const str = value.trim();

  if (str.includes('B')) {
    return parseFloat(str.replace(/[$B]/g, '')) * 1e9;
  }

  if (str.includes('M')) {
    return parseFloat(str.replace(/[$M]/g, '')) * 1e6;
  }

  if (str.includes('%')) {
    return parseFloat(str);
  }

  return Number(str.replace(/[$,]/g, ''));
};
