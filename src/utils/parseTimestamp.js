export const parseTimestamp = timestamp => {
  if (typeof timestamp === 'number') {
    return new Date(timestamp * 1000);
  }

  return new Date(timestamp);
};
