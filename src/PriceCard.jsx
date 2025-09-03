function PriceCard({ plan, isYearly }) {
  return (
    <div
      className={`p-8 rounded-2xl shadow-md transition text-center focus-within:shadow-xl hover:shadow-xl ${
        plan.highlight
          ? "bg-blue-600 text-white scale-105"
          : "bg-white text-gray-800"
      }`}
      tabIndex="0"
    >
      <h3 className="text-lg font-semibold mb-2">{plan.title}</h3>
      <p className="text-4xl font-bold mb-4">
        {isYearly ? plan.yearly : plan.monthly}
      </p>
      <ul className="mb-6">
        {plan.features.map((feature, idx) => (
          <li
            key={idx}
            className={`py-2 border-b ${
              plan.highlight ? "border-blue-400" : "border-gray-300"
            }`}
          >
            {feature}
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-2 rounded-lg font-medium transition ${
          plan.highlight
            ? "bg-white text-blue-600 hover:bg-gray-100 focus:bg-gray-200"
            : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:bg-blue-700 focus:text-white"
        }`}
      >
        Learn More
      </button>
    </div>
  );
}

export default PriceCard;