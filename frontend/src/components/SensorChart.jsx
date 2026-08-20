import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function SensorChart({
  title,
  data,
  dataKey,
  unit,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      {/* CABEÇALHO */}

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Histórico em tempo real
          </p>

        </div>

        <div className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-400">
          Últimas 30 leituras
        </div>

      </div>

      {/* GRÁFICO */}

      <div className="h-80 w-full">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e293b"
            />

            <XAxis
              dataKey="hora"
              stroke="#64748b"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              stroke="#64748b"
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: "10px",
                color: "#fff",
              }}
              formatter={(value) => [
                `${value} ${unit}`,
                title,
              ]}
            />

            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#38bdf8"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
              connectNulls
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}