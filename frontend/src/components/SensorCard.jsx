export default function SensorCard({
  icon,
  title,
  sensor,
  value,
  unit,
  status = "Normal",
}) {
  const classeStatus =
    status === "Normal"
      ? "bg-green-500/10 text-green-600 dark:text-green-400"
      : status === "Atenção"
      ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
      : "bg-red-500/10 text-red-600 dark:text-red-400";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      
      {/* CABEÇALHO */}
      <div className="flex items-start justify-between">
        
        <div className="flex items-center gap-3">
          
          {/* ÍCONE */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl transition-colors dark:bg-slate-800">
            {icon}
          </div>

          {/* INFORMAÇÕES */}
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">
              {title}
            </h2>

            <p className="text-sm text-slate-500">
              {sensor}
            </p>
          </div>

        </div>

        {/* STATUS */}
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${classeStatus}`}
        >
          {status}
        </span>
      </div>

      {/* VALOR */}
      <div className="mt-8">
        <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {value}
        </span>

        <span className="ml-2 text-lg text-slate-500 dark:text-slate-400">
          {unit}
        </span>
      </div>

    </div>
  );
}