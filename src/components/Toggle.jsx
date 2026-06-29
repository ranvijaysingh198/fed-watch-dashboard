const Toggle = ({ showHighlight, setShowHighlight }) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" className="accent-blue-500 w-5 h-5" checked={showHighlight} onChange={() => setShowHighlight(!showHighlight)} />
      <span className="text-slate-300">Highlight Inflation &gt; 5%</span>
    </label>
  );
};

export default Toggle;
