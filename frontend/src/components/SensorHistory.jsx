import SensorChart from "./SensorChart";

import {
  FiThermometer,
  FiDroplet,
  FiWind,
} from "react-icons/fi";

export default function SensorHistory({
  sensorSelecionado,
  setSensorSelecionado,
  historico,
}) {
  const configuracoes = {
    temperatura: {
      titulo: "Temperatura",
      chave: "temperatura",
      unidade: "°C",
    },
    umidade: {
      titulo: "Umidade",
      chave: "umidade",
      unidade: "%",
    },
    mq135: {
      titulo: "Leitura MQ135",
      chave: "mq135",
      unidade: "",
    },
  };

  const graficoAtual = configuracoes[sensorSelecionado];

  const botoes = [
    {
      id: "temperatura",
      nome: "Temperatura",
      Icone: FiThermometer,
    },
    {
      id: "umidade",
      nome: "Umidade",
      Icone: FiDroplet,
    },
    {
      id: "mq135",
      nome: "MQ135",
      Icone: FiWind,
    },
  ];

  return (
    <section
      id="historico"
      className="scroll-mt-24 mt-8"
    >
      {/* CABEÇALHO */}
      <div
        className="
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-sm
          transition-colors
          dark:border-slate-700
          dark:bg-slate-900
        "
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Histórico dos sensores
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Acompanhe as últimas leituras em tempo real
            </p>
          </div>

          {/* BOTÕES */}
          <div className="flex flex-wrap gap-2">
            {botoes.map(({ id, nome, Icone }) => {
              const selecionado = sensorSelecionado === id;

              return (
                <button
                  key={id}
                  onClick={() => setSensorSelecionado(id)}
                  className={`
                    flex
                    items-center
                    gap-2
                    rounded-lg
                    px-4
                    py-2
                    text-sm
                    font-medium
                    transition
                    ${
                      selecionado
                        ? "bg-sky-500 text-white hover:bg-sky-400"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    }
                  `}
                >
                  <Icone size={16} />
                  {nome}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* GRÁFICO */}
      <div className="mt-4">
        <SensorChart
          title={graficoAtual.titulo}
          data={historico}
          dataKey={graficoAtual.chave}
          unit={graficoAtual.unidade}
        />
      </div>
    </section>
  );
}