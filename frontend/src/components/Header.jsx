export default function Header() {
    return (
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
    )
}