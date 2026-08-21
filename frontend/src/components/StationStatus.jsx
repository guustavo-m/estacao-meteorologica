import {
  FiCheckCircle,
  FiAlertCircle,
  FiAlertTriangle,
} from "react-icons/fi";

export default function StationStatus({ status }) {
  const configuracao = {
    normal: {
      texto: "Estação Normal",
      Icone: FiCheckCircle,
      cor: "text-green-600 dark:text-green-400",
      fundo: "bg-green-500/10",
      borda: "border-green-500/20",
    },

    atencao: {
      texto: "Estação em Atenção",
      Icone: FiAlertCircle,
      cor: "text-yellow-600 dark:text-yellow-400",
      fundo: "bg-yellow-500/10",
      borda: "border-yellow-500/20",
    },

    alerta: {
      texto: "Estação em Alerta",
      Icone: FiAlertTriangle,
      cor: "text-red-600 dark:text-red-400",
      fundo: "bg-red-500/10",
      borda: "border-red-500/20",
    },
  };

  const atual =
    configuracao[status] || configuracao.normal;

  const Icone = atual.Icone;

  return (
    <section
      className="
        mt-6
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
      <div className="flex items-center gap-4">

        {/* ÍCONE */}
        <div
          className={`
            flex
            h-14
            w-14
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            ${atual.fundo}
            ${atual.borda}
          `}
        >
          <Icone
            size={30}
            strokeWidth={2}
            className={atual.cor}
          />
        </div>

        {/* TEXTO */}
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Status da estação
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {atual.texto}
          </h2>
        </div>

      </div>
    </section>
  );
}