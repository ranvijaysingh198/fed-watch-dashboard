export const addInflationFlag = data => {
  let previous = null;

  return data.map(item => {
    if (item.category !== 'Inflation') {
      return {
        ...item,
        highlight: false,
      };
    }

    let highlight = false;

    if (previous) {
      const percentage = ((item.value - previous.value) / previous.value) * 100;

      highlight = percentage > 5;
    }

    previous = item;

    return {
      ...item,
      highlight,
    };
  });
};
