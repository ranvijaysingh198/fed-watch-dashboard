import TableRow from './TableRow';

const Table = ({ data, showHighlight }) => {
  return (
    <div className="mt-8 rounded-xl overflow-hidden border border-slate-700 shadow-xl ">
      <table>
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
    </div>
  );
};

export default Table;
