import React from 'react';

const TableRow = ({ item, showHighlight }) => {
  const formatValue = value => {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    }

    if (value >= 1e6) {
      return `${(value / 1e6).toFixed(2)}M`;
    }

    return value.toLocaleString();
  };

  return (
    <tr
      className={`
    border-b border-slate-700 transition-colors
    hover:bg-slate-800
    ${item.highlight && showHighlight ? 'bg-red-500/10 border-l-4 border-l-red-500' : ''}
  `}
    >
      <td className="p-3">{item.timestamp.toLocaleString()}</td>
      <td>
        <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold ">{item.source}</span>
      </td>
      <td>{item.category}</td>
      <td>{formatValue(item.value)}</td>
      <td>{item.increase > 0 ? <span className="text-red-400 font-semibold">▲ ${item.increase.toFixed(2)}% </span> : <span className="text-green-400">-</span>}</td>
      <td>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            item.signal === 'Good News' ? 'bg-green-500/20 text-green-400' : item.signal === 'Bad News' ? 'bg-red-500/20 text-red-400' : 'bg-gray-600 text-white'
          }`}
        >
          {item.signal}
        </span>
      </td>
    </tr>
  );
};

export default React.memo(TableRow);
