import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

export default function App() {

  const [temperatura, setTemperatura] = useState("--");
  const [umidade, setUmidade] = useState("--");
  const [mq135, setMq135] = useState("--");

  const [online, setOnline] = useState(false);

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

      if (data.topic === "estacao/temperatura") {

        setTemperatura(data.valor);

      }

      if (data.topic === "estacao/umidade") {

        setUmidade(data.valor);

      }

      if (data.topic === "estacao/mq135") {

        setMq135(data.valor);

      }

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

          {/* TEMPERATURA */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="flex items-center justify-between">

              <span className="text-4xl">
                🌡️
              </span>

              <span className="text-sm text-slate-400">
                DHT11
              </span>

            </div>

            <p className="mt-6 text-sm text-slate-400">
              Temperatura
            </p>

            <p className="mt-2 text-4xl font-bold">
              {temperatura} °C
            </p>

          </div>

          {/* UMIDADE */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="flex items-center justify-between">

              <span className="text-4xl">
                💧
              </span>

              <span className="text-sm text-slate-400">
                DHT11
              </span>

            </div>

            <p className="mt-6 text-sm text-slate-400">
              Umidade
            </p>

            <p className="mt-2 text-4xl font-bold">
              {umidade} %
            </p>

          </div>

          {/* MQ135 */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="flex items-center justify-between">

              <span className="text-4xl">
                🫧
              </span>

              <span className="text-sm text-slate-400">
                MQ135
              </span>

            </div>

            <p className="mt-6 text-sm text-slate-400">
              Qualidade do ar
            </p>

            <p className="mt-2 text-4xl font-bold">
              {mq135}
            </p>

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