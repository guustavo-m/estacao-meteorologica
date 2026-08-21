import {
  FiCheckCircle,
  FiAlertCircle,
  FiAlertTriangle,
  FiWind,
} from "react-icons/fi";

export default function AirQualityStatus({ value }) {
  const numero = Number(value);

  let status;
  let mensagem;
  let classe;
  let Icone;

  if (numero < 400) {
    status = "NORMAL";
    mensagem = "Qualidade do ar dentro do nível normal.";
    classe =
      "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400";
    Icone = FiCheckCircle;
  } else if (numero < 800) {
    status = "ATENÇÃO";
    mensagem =
      "Leitura elevada. Fique atento às condições do ambiente.";
    classe =
      "border-yellow-500/30 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400";
    Icone = FiAlertCircle;
  } else {
    status = "ALERTA";
    mensagem =
      "Leitura muito elevada. Verifique as condições do ambiente.";
    classe =
      "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400";
    Icone = FiAlertTriangle;
  }

  return (
    <div
      className={`rounded-2xl border p-6 transition-colors ${classe}`}
    >
      {/* CABEÇALHO */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <FiWind
              size={18}
              className="opacity-70"
            />

            <p className="text-sm opacity-70">
              Status da qualidade do ar
            </p>
          </div>

          <h2 className="mt-1 text-2xl font-bold">
            {status}
          </h2>
        </div>

        {/* ÍCONE DO STATUS */}
        <Icone size={36} />
      </div>

      {/* MENSAGEM */}
      <p className="mt-4 text-sm opacity-80">
        {mensagem}
      </p>

      {/* LEITURA */}
      <div className="mt-4 flex items-center justify-between text-sm">
        <span>Leitura atual</span>

        <strong>{value}</strong>
      </div>
    </div>
  );
}