import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import SensorCard from "./components/SensorCard";
import SensorChart from "./components/SensorChart";
import AirQualityStatus from "./components/AirQualityStatus";
import SystemStatus from "./components/SystemStatus";

const socket = io("http://localhost:3001");

export default function App() {

  const [temperatura, setTemperatura] = useState("--");
  const [umidade, setUmidade] = useState("--");
  const [mq135, setMq135] = useState("--");
  const [sensorSelecionado, setSensorSelecionado] = useState("temperatura");

  const [historico, setHistorico] = useState([]);

  const [online, setOnline] = useState(false);

  const [leituras, setLeituras] = useState(0);
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState("");

  useEffect(() => {

    // =================================
    // CONECTAR AO NODE
    // =================================

    socket.on("connect", () => {

      console.log("Conectado ao servidor!");

      setOnline(true);

    });

    // =================================
    // DESCONECTAR
    // =================================

    socket.on("disconnect", () => {

      console.log("Servidor desconectado!");

      setOnline(false);

    });

    // =================================
    // RECEBER DADOS DOS SENSORES
    // =================================

    socket.on("sensorData", (data) => {

      console.log("Dado recebido:", data);

      setLeituras((anterior) => anterior + 1);

      const agora = new Date();

      setUltimaAtualizacao(
        agora.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );

      const valor = Number(data.valor);

      if (data.topic === "estacao/temperatura") {

        setTemperatura(data.valor);

      }

      if (data.topic === "estacao/umidade") {

        setUmidade(data.valor);

      }

      if (data.topic === "estacao/mq135") {

        setMq135(data.valor);

      }

      // =================================
      // HISTÓRICO
      // =================================

      setHistorico((anterior) => {

        const agora = new Date();

        const hora = agora.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        const ultimo = anterior[anterior.length - 1];

        // Se ainda estamos no mesmo segundo,
        // atualizamos o ponto existente.

        if (ultimo && ultimo.hora === hora) {

          const atualizado = {
            ...ultimo,
          };

          if (data.topic === "estacao/temperatura") {
            atualizado.temperatura = valor;
          }

          if (data.topic === "estacao/umidade") {
            atualizado.umidade = valor;
          }

          if (data.topic === "estacao/mq135") {
            atualizado.mq135 = valor;
          }

          return [...anterior.slice(0, -1), atualizado];
        }

        // Criar novo ponto

        const novoPonto = {
          hora,
          temperatura: null,
          umidade: null,
          mq135: null,
        };

        if (data.topic === "estacao/temperatura") {
          novoPonto.temperatura = valor;
        }

        if (data.topic === "estacao/umidade") {
          novoPonto.umidade = valor;
        }

        if (data.topic === "estacao/mq135") {
          novoPonto.mq135 = valor;
        }

        return [...anterior, novoPonto].slice(-30);

      });

    });

    // =================================
    // LIMPAR CONEXÕES
    // =================================

    return () => {

      socket.off("connect");
      socket.off("disconnect");
      socket.off("sensorData");

    };

  }, []);

  const numeroMQ135 = Number(mq135);

  let statusMQ135 = "Normal";

  if (numeroMQ135 >= 1200 && numeroMQ135 < 2500) {
    statusMQ135 = "Atenção";
  }

  if (numeroMQ135 >= 2500) {
    statusMQ135 = "Alerta";
  }

  const configuracoesGrafico = {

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

  const graficoAtual = configuracoesGrafico[sensorSelecionado];

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}

      <header className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-6xl px-6 py-6">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h1 className="text-3xl font-bold">
                🌤️ Estação Meteorológica
              </h1>

              <p className="mt-1 text-slate-400">
                Monitoramento em tempo real
              </p>

            </div>

            <div className="flex items-center gap-2">

              <span
                className={`h-3 w-3 rounded-full ${
                  online
                    ? "bg-green-400"
                    : "bg-red-400"
                }`}
              />

              <span className="text-sm text-slate-300">

                {online
                  ? "Sistema online"
                  : "Sistema offline"}

              </span>

            </div>

          </div>

        </div>

      </header>

      {/* CONTEÚDO */}

      <main className="mx-auto max-w-6xl px-6 py-10">

          <div className="grid gap-6 md:grid-cols-3">

            <SensorCard
              icon="🌡️"
              title="Temperatura"
              sensor="DHT11"
              value={temperatura}
              unit="°C"
            />

            <SensorCard
              icon="💧"
              title="Umidade"
              sensor="DHT11"
              value={umidade}
              unit="%"
            />

            <SensorCard
              icon="🫧"
              title="Qualidade do ar"
              sensor="MQ135"
              value={mq135}
              unit=""
              status={statusMQ135}
            />

          </div>

          <div className="mt-6">
            <SystemStatus
              online={online}
              leituras={leituras}
              ultimaAtualizacao={ultimaAtualizacao}
            />
          </div>

          <div className="mt-6">
            <AirQualityStatus value={mq135} />
          </div>

          <div className="mt-8 grid gap-6">

            <div className="mt-8">

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                {/* CABEÇALHO */}

                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                  <div>

                    <h2 className="text-xl font-semibold">
                      Histórico dos sensores
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Acompanhe as últimas leituras em tempo real
                    </p>

                  </div>

                  {/* BOTÕES */}

                  <div className="flex flex-wrap gap-2">

                    <button
                      onClick={() =>
                        setSensorSelecionado("temperatura")
                      }
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                        sensorSelecionado === "temperatura"
                          ? "bg-sky-500 text-white"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      🌡️ Temperatura
                    </button>

                    <button
                      onClick={() =>
                        setSensorSelecionado("umidade")
                      }
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                        sensorSelecionado === "umidade"
                          ? "bg-sky-500 text-white"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      💧 Umidade
                    </button>

                    <button
                      onClick={() =>
                        setSensorSelecionado("mq135")
                      }
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                        sensorSelecionado === "mq135"
                          ? "bg-sky-500 text-white"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      🫧 MQ135
                    </button>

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

            </div>

          </div>

        {/* STATUS */}

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-xl font-semibold">
            Status dos sensores
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">

            <StatusSensor
              nome="DHT11"
              status={online}
            />

            <StatusSensor
              nome="MQ135"
              status={online}
            />

            <StatusSensor
              nome="MQTT"
              status={online}
            />

          </div>

        </div>

      </main>

    </div>
  );
}


// =================================
// COMPONENTE STATUS
// =================================

function StatusSensor({ nome, status }) {

  return (

    <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">

      <span className="text-slate-300">
        {nome}
      </span>

      <div className="flex items-center gap-2">

        <span
          className={`h-2.5 w-2.5 rounded-full ${
            status
              ? "bg-green-400"
              : "bg-red-400"
          }`}
        />

        <span className="text-sm">

          {status
            ? "Online"
            : "Offline"}

        </span>

      </div>

    </div>

  );
}