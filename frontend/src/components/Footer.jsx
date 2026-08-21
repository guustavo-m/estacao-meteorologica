export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 transition-colors dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">

          {/* PROJETO */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Estação Meteorológica IoT
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Sistema de monitoramento ambiental desenvolvido
              com IoT, sensores e comunicação em tempo real.
            </p>
          </div>

          {/* TECNOLOGIAS */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Tecnologias
            </h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "ESP32",
                "DHT11",
                "MQ135",
                "MQTT",
                "Mosquitto",
                "React",
              ].map((tecnologia) => (
                <span
                  key={tecnologia}
                  className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs text-slate-700 transition-colors dark:bg-slate-800 dark:text-slate-300"
                >
                  {tecnologia}
                </span>
              ))}
            </div>
          </div>

          {/* AUTORIA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Autoria
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Feito por Gustavo Millamonte, com os professores
              orientadores Tupinambá, Odair, Leandro e Eduardo.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-500">
              <span className="h-2 w-2 rounded-full bg-sky-400" />

              Análise e Desenvolvimento de Sistemas - SENAI
            </div>
          </div>
        </div>

        {/* LINHA INFERIOR */}
        <div className="mt-10 border-t border-slate-200 pt-6 text-center dark:border-slate-800">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Estação Meteorológica IoT.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}