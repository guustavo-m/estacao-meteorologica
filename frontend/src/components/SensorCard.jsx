export default function SensorCard({
  icon,
  title,
  sensor,
  value,
  unit,
  status = "Normal",
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition hover:-translate-y-1 hover:border-slate-700">

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl">
            {icon}
          </div>

          <div>

            <h2 className="font-semibold">
              {title}
            </h2>

            <p className="text-sm text-slate-500">
              {sensor}
            </p>

          </div>

        </div>

        <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Normal"
            ? "bg-green-500/10 text-green-400"
            : status === "Atenção"
            ? "bg-yellow-500/10 text-yellow-400"
            : "bg-red-500/10 text-red-400"
        }`}
        >
        {status}
        </span>

      </div>

      <div className="mt-8">

        <span className="text-4xl font-bold tracking-tight">
          {value}
        </span>

        <span className="ml-2 text-lg text-slate-400">
          {unit}
        </span>

      </div>

    </div>
  );
}