export function parseTimestamp(timestamp) {
  if (typeof timestamp === 'number') {
    return new Date(timestamp * 1000);
  }

  return new Date(timestamp);
}

export function parseValue(value) {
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
}
