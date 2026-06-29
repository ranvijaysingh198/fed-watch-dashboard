import React from 'react';

const TableRow = ({ item, showHighlight }) => {
  return (
    <tr className={item.highlight && showHighlight ? 'bg-yellow-700' : 'hover:bg-slate-700'}>
      <td className="p-3">{item.timestamp.toLocaleString()}</td>
      <td>{item.source}</td>
      <td>{item.category}</td>
      <td>{item.value.toLocaleString()}</td>
      <td>{item.increase > 0 ? `▲ ${item.increase.toFixed(2)}%` : '-'}</td>
      <td>
        <span
          className={`px-2 py-1 rounded text-sm font-semibold ${
            item.signal === 'Good News' ? 'bg-green-600 text-white' : item.signal === 'Bad News' ? 'bg-red-600 text-white' : 'bg-gray-600 text-white'
          }`}
        >
          {item.signal}
        </span>
      </td>
    </tr>
  );
};

export default React.memo(TableRow);
