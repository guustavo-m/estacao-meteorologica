import {
  FiCheckCircle,
  FiXCircle,
  FiRadio,
  FiDatabase,
  FiClock,
} from "react-icons/fi";

export default function SystemStatus({
  online,
  leituras,
  ultimaAtualizacao,
}) {
  const StatusIcon = online
    ? FiCheckCircle
    : FiXCircle;

  return (
    <section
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
      {/* CABEÇALHO */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Status do sistema
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitoramento da estação em tempo real
          </p>
        </div>

        {/* STATUS GERAL */}
        <div
          className={`
            flex
            items-center
            gap-2
            rounded-full
            border
            px-3
            py-2
            text-sm
            font-medium
            ${
              online
                ? "border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400"
                : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
            }
          `}
        >
          <StatusIcon size={16} />

          {online ? "Online" : "Offline"}
        </div>
      </div>

      {/* INFORMAÇÕES */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">

        {/* MQTT */}
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-4
            transition-colors
            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <div className="flex items-center gap-2">
            <FiRadio
              size={17}
              className="text-slate-500 dark:text-slate-400"
            />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              MQTT
            </p>
          </div>

          <div
            className={`
              mt-2
              flex
              items-center
              gap-2
              font-medium
              ${
                online
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }
            `}
          >
            <StatusIcon size={16} />

            {online
              ? "Conectado"
              : "Desconectado"}
          </div>
        </div>

        {/* LEITURAS */}
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-4
            transition-colors
            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <div className="flex items-center gap-2">
            <FiDatabase
              size={17}
              className="text-slate-500 dark:text-slate-400"
            />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Leituras recebidas
            </p>
          </div>

          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {leituras}
          </p>
        </div>

        {/* ATUALIZAÇÃO */}
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-4
            transition-colors
            dark:border-slate-700
            dark:bg-slate-800
          "
        >
          <div className="flex items-center gap-2">
            <FiClock
              size={17}
              className="text-slate-500 dark:text-slate-400"
            />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Última atualização
            </p>
          </div>

          <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
            {ultimaAtualizacao || "--:--:--"}
          </p>
        </div>

      </div>
    </section>
  );
}