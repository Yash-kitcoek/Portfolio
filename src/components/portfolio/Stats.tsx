import { stats } from "../../data";

export function Stats() {
  return (
    <div className="max-w-[1100px] mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-5">
      {stats.map((stat) => (
        <div key={stat.label} className="card text-center">
          <p className="link text-3xl font-bold">{stat.value}</p>
          <p className="soft text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
