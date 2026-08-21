import { useEffect, useState } from "react";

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
  // =================================
  // DETECTAR TEMA
  // =================================

  const [temaEscuro, setTemaEscuro] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTemaEscuro(
        document.documentElement.classList.contains("dark")
      );
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // =================================
  // CORES DO GRÁFICO
  // =================================

  const cores = {
    texto: temaEscuro ? "#94a3b8" : "#64748b",

    grid: temaEscuro ? "#1e293b" : "#e2e8f0",

    fundoTooltip: temaEscuro
      ? "#0f172a"
      : "#ffffff",

    bordaTooltip: temaEscuro
      ? "#334155"
      : "#cbd5e1",

    textoTooltip: temaEscuro
      ? "#ffffff"
      : "#0f172a",

    linha: "#38bdf8",
  };

  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-colors
        dark:border-slate-800
        dark:bg-slate-900
      "
    >
      {/* =================================
          CABEÇALHO
      ================================= */}

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Histórico em tempo real
          </p>
        </div>

        <div
          className="
            rounded-lg
            bg-slate-100
            px-3
            py-2
            text-sm
            text-slate-600
            transition-colors
            dark:bg-slate-800
            dark:text-slate-400
          "
        >
          Últimas 30 leituras
        </div>
      </div>

      {/* =================================
          GRÁFICO
      ================================= */}

      <div className="h-80 w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={data}>
            {/* GRID */}

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={cores.grid}
            />

            {/* EIXO X */}

            <XAxis
              dataKey="hora"
              stroke={cores.texto}
              tick={{
                fontSize: 12,
                fill: cores.texto,
              }}
            />

            {/* EIXO Y */}

            <YAxis
              stroke={cores.texto}
              tick={{
                fontSize: 12,
                fill: cores.texto,
              }}
            />

            {/* TOOLTIP */}

            <Tooltip
              contentStyle={{
                backgroundColor: cores.fundoTooltip,
                border: `1px solid ${cores.bordaTooltip}`,
                borderRadius: "10px",
                color: cores.textoTooltip,
              }}
              labelStyle={{
                color: cores.textoTooltip,
              }}
              itemStyle={{
                color: cores.linha,
              }}
              formatter={(value) => [
                `${value} ${unit}`,
                title,
              ]}
            />

            {/* LINHA */}

            <Line
              type="linear"
              dataKey={dataKey}
              stroke={cores.linha}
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