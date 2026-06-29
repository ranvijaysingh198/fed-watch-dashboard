import { useEffect, useMemo, useState } from 'react';

import sampleData from '../data/sample-data.json';

import Header from './Header';
import SearchBar from './Searchbar.jsx';
import Toggle from './Toggle';
import Table from './Table';

import { normalizeData } from '../utils/normalizeData';
import { addInflationFlag } from '../utils/inflation';

const Dashboard = () => {
  const [data, setData] = useState([]);

  const [search, setSearch] = useState('');

  const [showHighlight, setShowHighlight] = useState(false);

  useEffect(() => {
    const loadData = () => {
      const normalized = normalizeData(sampleData);

      setData(addInflationFlag(normalized));
    };

    loadData();

    const interval = setInterval(loadData, 2000);

    return () => clearInterval(interval);
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(item => item.source.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <Header />

      <div className="flex justify-between items-center">
        <SearchBar search={search} setSearch={setSearch} />

        <Toggle showHighlight={showHighlight} setShowHighlight={setShowHighlight} />
      </div>

      <Table data={filteredData} showHighlight={showHighlight} />
    </div>
  );
};

export default Dashboard;
