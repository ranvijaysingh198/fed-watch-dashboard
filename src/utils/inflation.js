export const addBusinessLogic = data => {
  let previousInflation = null;

  return data.map(item => {
    let highlight = false;
    let increase = 0;
    let signal = 'Neutral';

    if (item.category === 'Inflation') {
      if (previousInflation) {
        increase = ((item.value - previousInflation.value) / previousInflation.value) * 100;

        highlight = increase > 5;
      }

      previousInflation = item;

      signal = highlight ? 'Bad News' : 'Good News';
    }

    if (item.category === 'GDP') {
      signal = 'Good News';
    }

    if (item.category === 'Employment') {
      signal = 'Good News';
    }

    if (item.category === 'Rates') {
      signal = 'Bad News';
    }

    return {
      ...item,
      highlight,
      increase: Number(increase.toFixed(2)),
      signal,
    };
  });
};
