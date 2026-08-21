import {
  FiCheckCircle,
  FiAlertCircle,
  FiAlertTriangle,
  FiThermometer,
  FiDroplet,
} from "react-icons/fi";

export default function ClimateStatus({
  temperatura,
  umidade,
}) {

  // =================================
  // STATUS TEMPERATURA
  // =================================

  const numeroTemperatura = Number(temperatura);

  let statusTemperatura;
  let mensagemTemperatura;
  let classeTemperatura;
  let IconeTemperatura;

  if (numeroTemperatura < 30) {

    statusTemperatura = "NORMAL";

    mensagemTemperatura =
      "Temperatura dentro do nível normal.";

    classeTemperatura =
      "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400";

    IconeTemperatura = FiCheckCircle;

  } else if (numeroTemperatura < 35) {

    statusTemperatura = "ATENÇÃO";

    mensagemTemperatura =
      "Temperatura elevada. Fique atento às condições do ambiente.";

    classeTemperatura =
      "border-yellow-500/30 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400";

    IconeTemperatura = FiAlertCircle;

  } else {

    statusTemperatura = "ALERTA";

    mensagemTemperatura =
      "Temperatura muito elevada.";

    classeTemperatura =
      "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400";

    IconeTemperatura = FiAlertTriangle;

  }


  // =================================
  // STATUS UMIDADE
  // =================================

  const numeroUmidade = Number(umidade);

  let statusUmidade;
  let mensagemUmidade;
  let classeUmidade;
  let IconeUmidade;

  if (
    numeroUmidade >= 30 &&
    numeroUmidade <= 70
  ) {

    statusUmidade = "NORMAL";

    mensagemUmidade =
      "Umidade dentro do nível normal.";

    classeUmidade =
      "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400";

    IconeUmidade = FiCheckCircle;

  } else if (
    numeroUmidade >= 20 &&
    numeroUmidade <= 80
  ) {

    statusUmidade = "ATENÇÃO";

    mensagemUmidade =
      "Umidade fora da faixa ideal. Fique atento às condições do ambiente.";

    classeUmidade =
      "border-yellow-500/30 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400";

    IconeUmidade = FiAlertCircle;

  } else {

    statusUmidade = "ALERTA";

    mensagemUmidade =
      "Umidade em nível muito fora do normal.";

    classeUmidade =
      "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400";

    IconeUmidade = FiAlertTriangle;

  }


  return (

    <div className="grid gap-6 md:grid-cols-2">

      {/* ===============================
          TEMPERATURA
      =============================== */}

      <div
        className={`
          rounded-2xl
          border
          p-6
          transition-colors
          ${classeTemperatura}
        `}
      >

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <FiThermometer
                size={18}
                className="opacity-70"
              />

              <p className="text-sm opacity-70">
                Status da temperatura
              </p>

            </div>

            <h2 className="mt-1 text-2xl font-bold">
              {statusTemperatura}
            </h2>

          </div>

          <IconeTemperatura
            size={42}
            strokeWidth={1.8}
            aria-label={`Status: ${statusTemperatura}`}
          />

        </div>

        <p className="mt-4 text-sm opacity-80">
          {mensagemTemperatura}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">

          <span>
            Leitura atual
          </span>

          <strong>
            {temperatura} °C
          </strong>

        </div>

      </div>


      {/* ===============================
          UMIDADE
      =============================== */}

      <div
        className={`
          rounded-2xl
          border
          p-6
          transition-colors
          ${classeUmidade}
        `}
      >

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <FiDroplet
                size={18}
                className="opacity-70"
              />

              <p className="text-sm opacity-70">
                Status da umidade
              </p>

            </div>

            <h2 className="mt-1 text-2xl font-bold">
              {statusUmidade}
            </h2>

          </div>

          <IconeUmidade
            size={42}
            strokeWidth={1.8}
            aria-label={`Status: ${statusUmidade}`}
          />

        </div>

        <p className="mt-4 text-sm opacity-80">
          {mensagemUmidade}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">

          <span>
            Leitura atual
          </span>

          <strong>
            {umidade} %
          </strong>

        </div>

      </div>

    </div>
  );
}