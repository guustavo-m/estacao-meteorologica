export default function SystemStatus({
  online,
  leituras,
  ultimaAtualizacao,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold">
            Status do sistema
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitoramento da estação em tempo real
          </p>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm ${
            online
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >

          <span
            className={`h-2.5 w-2.5 rounded-full ${
              online
                ? "bg-green-400"
                : "bg-red-400"
            }`}
          />

          {online ? "Online" : "Offline"}

        </div>

      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">

        {/* MQTT */}

        <div className="rounded-xl bg-slate-800 p-4">

          <p className="text-sm text-slate-500">
            MQTT
          </p>

          <div className="mt-2 flex items-center gap-2">

            <span
              className={`h-2.5 w-2.5 rounded-full ${
                online
                  ? "bg-green-400"
                  : "bg-red-400"
              }`}
            />

            <span className="font-medium">
              {online ? "Conectado" : "Desconectado"}
            </span>

          </div>

        </div>

        {/* LEITURAS */}

        <div className="rounded-xl bg-slate-800 p-4">

          <p className="text-sm text-slate-500">
            Leituras recebidas
          </p>

          <p className="mt-2 text-2xl font-bold">
            {leituras}
          </p>

        </div>

        {/* ATUALIZAÇÃO */}

        <div className="rounded-xl bg-slate-800 p-4">

          <p className="text-sm text-slate-500">
            Última atualização
          </p>

          <p className="mt-2 text-lg font-semibold">
            {ultimaAtualizacao || "--:--:--"}
          </p>

        </div>

      </div>

    </div>
  );
}