const Header = () => {
  return (
    <div className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-5xl font-bold tracking-wide">FED WATCH DASHBOARD</h1>

        <p className="text-slate-400 mt-2">Real-time Federal Reserve Economic Monitor</p>
      </div>
      <div className="text-green-400 font-semibold flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></span>
        LIVE
      </div>
    </div>
  );
};

export default Header;
