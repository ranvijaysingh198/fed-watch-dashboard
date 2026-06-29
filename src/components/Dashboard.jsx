import { useEffect, useMemo, useState } from 'react';

import sampleData from '../data/sample-data.json';

import Header from './Header';
import SearchBar from './Searchbar.jsx';
import Toggle from './Toggle';
import Table from './Table';

import { normalizeData } from '../utils/normalizeData';
import { addBusinessLogic } from '../utils/inflation';

const Dashboard = () => {
  const [data, setData] = useState([]);

  const [search, setSearch] = useState('');

  const [showHighlight, setShowHighlight] = useState(false);

  useEffect(() => {
    const loadData = () => {
      const normalized = normalizeData(sampleData);

      setData(addBusinessLogic(normalized));
    };

    loadData();

    const interval = setInterval(loadData, 2000);

    return () => clearInterval(interval);
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(item => item.source.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  return (
    <div className="min-h-screen bg-[#0B1220] text-gray-100 px-8 py-10">
      <div className="max-w-7xl mx-auto">
        <Header />
        <div className="flex justify-between items-center">
          <SearchBar search={search} setSearch={setSearch} />
          <Toggle showHighlight={showHighlight} setShowHighlight={setShowHighlight} />
        </div>
        <Table data={filteredData} showHighlight={showHighlight} />
      </div>
    </div>
  );
};

export default Dashboard;
