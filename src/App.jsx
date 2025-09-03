import { useState } from "react";
import PriceCard from "./PriceCard";
import ToggleSwitch from "./ToggleSwitch";
import bgBottom from './assets/bg-bottom.svg';

function App() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      title: "Basic",
      monthly: "$19.99",
      yearly: "$199.99",
      features: ["500 GB Storage", "2 Users Allowed", "Send up to 3 GB"],
      highlight: false,
    },
    {
      title: "Professional",
      monthly: "$24.99",
      yearly: "$249.99",
      features: ["1 TB Storage", "5 Users Allowed", "Send up to 10 GB"],
      highlight: true,
    },
    {
      title: "Master",
      monthly: "$39.99",
      yearly: "$39.99",
      features: ["2 TB Storage", "10 Users Allowed", "Send up to 20 GB"],
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[url(assets/bg-bottom.svg)] ">
      
    
      <div className="flex items-center justify-center mb-10 gap-3">
        <span className="font-medium text-gray-700">Monthly</span>
        <ToggleSwitch isYearly={isYearly} setIsYearly={setIsYearly} />
        <span className="font-medium text-gray-700">Yearly</span>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {plans.map((plan, index) => (
          <PriceCard key={index} plan={plan} isYearly={isYearly} />
        ))}
      </div>
    </div>
  );
}

export default App;