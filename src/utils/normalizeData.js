import { parseValue } from './parseValue';
import { parseTimestamp } from './parseTimestamp';

export const normalizeData = data => {
  return data.map(item => ({
    ...item,
    source: item.source.toUpperCase(),
    value: parseValue(item.value),
    timestamp: parseTimestamp(item.timestamp),
  }));
};
