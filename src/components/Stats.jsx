"use client";
import {
  AnimatedCounter,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion/MotionPrimitives";

const Stats = () => {
  const stats = [
    { number: "300+", label: "Projects Delivered" },
    { number: "99.4%", label: "Client Satisfaction" },
    { number: "75+", label: "Senior Engineers" },
    { number: "50+", label: "Core Technologies" },
    { number: "24/7", label: "Managed Operations" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-8">
      <StaggerGroup
        stagger={0.06}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
      >
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="text-3xl font-bold text-slate-950 dark:text-white tracking-tight mb-1">
              {stat.number.includes("/") ? (
                stat.number
              ) : (
                <AnimatedCounter value={stat.number} />
              )}
            </div>
            <div className="text-[13px] text-slate-500 dark:text-slate-400">
              {stat.label}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
};

export default Stats;
