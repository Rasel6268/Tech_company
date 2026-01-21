const Stats = () => {
  const stats = [
    { number: "300+", label: "Projects Delivered", icon: "🚀" },
    { number: "98%", label: "Client Satisfaction", icon: "⭐" },
    { number: "75+", label: "Tech Experts", icon: "👨‍💻" },
    { number: "50+", label: "Technologies", icon: "⚡" },
    { number: "24/7", label: "Support", icon: "🛡️" },
    { number: "10+", label: "Years Experience", icon: "📈" },
  ];

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;