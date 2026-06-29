import React from 'react';

const TableRow = ({ item, showHighlight }) => {
  return (
    <tr className={item.highlight && showHighlight ? 'bg-yellow-700' : 'hover:bg-slate-700'}>
      <td className="p-3">{item.timestamp.toLocaleString()}</td>

      <td>{item.source}</td>

      <td>{item.category}</td>

      <td>{item.value.toLocaleString()}</td>

      <td>{item.highlight && showHighlight ? <span className="text-yellow-300">▲ +5%</span> : '-'}</td>
    </tr>
  );
};

export default React.memo(TableRow);
