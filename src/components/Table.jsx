import TableRow from './TableRow';

const Table = ({ data, showHighlight }) => {
  return (
    <table className="w-full mt-6 border-collapse">
      <thead>
        <tr className="bg-slate-800">
          <th className="p-3">Timestamp</th>

          <th>Source</th>

          <th>Category</th>

          <th>Value</th>

          <th>Change</th>
          <th>Signal</th>
        </tr>
      </thead>

      <tbody>
        {data.map(item => (
          <TableRow key={item.id} item={item} showHighlight={showHighlight} />
        ))}
      </tbody>
    </table>
  );
};

export default Table;
