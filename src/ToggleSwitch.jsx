function ToggleSwitch({ isYearly, setIsYearly }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={isYearly}
        onChange={() => setIsYearly(!isYearly)}
      />
      <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition"></div>
      <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md transition peer-checked:translate-x-7"></div>
    </label>
  );
}

export default ToggleSwitch; 