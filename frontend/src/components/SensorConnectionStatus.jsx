import {
  FiCheckCircle,
  FiXCircle,
  FiCpu,
  FiWind,
  FiRadio,
} from "react-icons/fi";

function StatusSensor({ nome, status }) {
  const configuracao = {
    DHT11: {
      icone: FiCpu,
    },
    MQ135: {
      icone: FiWind,
    },
    MQTT: {
      icone: FiRadio,
    },
  };

  const Icone = configuracao[nome]?.icone || FiCpu;

  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors dark:border-slate-800 dark:bg-slate-800">

      {/* SENSOR */}
      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-600 dark:bg-slate-700 dark:text-slate-300">
          <Icone size={18} />
        </div>

        <span className="text-slate-700 dark:text-slate-300">
          {nome}
        </span>

      </div>

      {/* STATUS */}
      <div className="flex items-center gap-2">

        {status ? (
          <FiCheckCircle
            size={18}
            className="text-green-600 dark:text-green-400"
          />
        ) : (
          <FiXCircle
            size={18}
            className="text-red-600 dark:text-red-400"
          />
        )}

        <span
          className={`text-sm font-medium ${
            status
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {status ? "Online" : "Offline"}
        </span>

      </div>

    </div>
  );
}

export default function SensorConnectionStatus({ online }) {
  return (
    <section
      id="status"
      className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-slate-900"
    >

      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Status dos sensores
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Conexão dos dispositivos da estação
      </p>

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

    </section>
  );
}