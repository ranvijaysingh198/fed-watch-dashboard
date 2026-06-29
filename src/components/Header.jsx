const Header = () => {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold">FED WATCH DASHBOARD</h1>

        <p className="text-gray-400 mt-2">Live Economic Feed</p>
      </div>

      <div className="text-green-400 animate-pulse font-bold">● LIVE</div>
    </div>
  );
};

export default Header;
