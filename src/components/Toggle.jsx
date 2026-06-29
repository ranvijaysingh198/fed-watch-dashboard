const Toggle = ({ showHighlight, setShowHighlight }) => {
  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" checked={showHighlight} onChange={() => setShowHighlight(!showHighlight)} />
      {'Highlight Inflation > 5%'}
    </label>
  );
};

export default Toggle;
