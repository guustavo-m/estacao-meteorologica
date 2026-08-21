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

  const [eventos, setEventos] = useState([]);
  const [mostrarTodosEventos, setMostrarTodosEventos] = useState(false);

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

    socket.on("historicoInicial", (dados) => {

      console.log(
        "Histórico recebido do servidor:",
        dados
      );

      setHistorico(dados);

      if (dados.length > 0) {

        setLeituras(
          dados[dados.length - 1].id
        );

      }

    });

    socket.on("sensorData", (data) => {

      console.log("Leitura completa recebida:", data);

      // =================================
      // DADOS DOS SENSORES
      // =================================

      setTemperatura(data.temperatura);
      setUmidade(data.umidade);
      setMq135(data.mq135);

      // =================================
      // CONTADOR DE LEITURAS
      // =================================

      setLeituras((anterior) => anterior + 1);

      // =================================
      // ÚLTIMA ATUALIZAÇÃO
      // =================================

      setUltimaAtualizacao(data.hora);

      // =================================
      // HISTÓRICO
      // =================================

      setHistorico((anterior) => {

        const novaLeitura = {
          id: data.id,
          hora: data.hora,
          temperatura: data.temperatura,
          umidade: data.umidade,
          mq135: data.mq135,
        };

        return [
          ...anterior,
          novaLeitura,
        ].slice(-30);

      });

    });

    socket.on("sensorEvent", (evento) => {
      console.log("🚨 Novo evento:", evento);

      setEventos((anterior) => {
        return [evento, ...anterior].slice(0, 10);
      });
    });

    // =================================
    // LIMPAR CONEXÕES
    // =================================

    return () => {

      socket.off("connect");
      socket.off("disconnect");
      socket.off("sensorData");
      socket.off("sensorEvent");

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

          <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-900 p-6">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold text-white">
                  Eventos recentes
                </h2>

                <p className="text-sm text-slate-400">
                  Alterações detectadas pela estação
                </p>
              </div>

              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                {eventos.length} eventos
              </span>

            </div>

            {eventos.length === 0 ? (

              <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center">

                <p className="text-slate-400">
                  Nenhum evento detectado
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  A estação está funcionando normalmente.
                </p>

              </div>

            ) : (

              <>

                <div className="space-y-3">

                  {eventos
                    .slice(0, mostrarTodosEventos ? 10 : 5)
                    .map((evento, index) => {

                      const sensorNome = {
                        temperatura: "Temperatura",
                        umidade: "Umidade",
                        mq135: "MQ135",
                      };

                      const statusConfig = {
                        normal: {
                          emoji: "🟢",
                          texto: "Normal",
                        },

                        atencao: {
                          emoji: "🟡",
                          texto: "Atenção",
                        },

                        alerta: {
                          emoji: "🔴",
                          texto: "Alerta",
                        },
                      };

                      const status = statusConfig[evento.atual];

                      return (

                        <div
                          key={`${evento.timestamp}-${evento.sensor}-${index}`}
                          className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-4"
                        >

                          <div className="flex items-center gap-3">

                            <span className="text-xl">
                              {status?.emoji}
                            </span>

                            <div>

                              <p className="font-medium text-white">
                                {sensorNome[evento.sensor]}
                              </p>

                              <p className="text-sm text-slate-400">
                                {statusConfig[evento.anterior]?.texto}
                                {" → "}
                                {status?.texto}
                              </p>

                            </div>

                          </div>

                          <span className="text-xs text-slate-500">
                            {evento.hora}
                          </span>

                        </div>

                      );

                    })}

                </div>

                {/* =============================== */}
                {/* BOTÃO VER MAIS / VER MENOS */}
                {/* =============================== */}

                {eventos.length > 5 && (

                  <div className="mt-5 flex justify-center">

                    <button
                      onClick={() =>
                        setMostrarTodosEventos(
                          (anterior) => !anterior
                        )
                      }
                      className="rounded-xl border border-slate-700 px-5 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
                    >

                      {mostrarTodosEventos
                        ? "Ver menos"
                        : "Ver mais"}

                    </button>

                  </div>

                )}

              </>

            )}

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