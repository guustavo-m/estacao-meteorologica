export default function AirQualityStatus({ value }) {
  const numero = Number(value);

  let status;
  let mensagem;
  let classe;

  if (numero < 1200) {
    status = "NORMAL";
    mensagem = "Qualidade do ar dentro do nível normal.";
    classe = "border-green-500/30 bg-green-500/10 text-green-400";
  } else if (numero < 2500) {
    status = "ATENÇÃO";
    mensagem = "Leitura elevada. Fique atento às condições do ambiente.";
    classe = "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";
  } else {
    status = "ALERTA";
    mensagem = "Leitura muito elevada.";
    classe = "border-red-500/30 bg-red-500/10 text-red-400";
  }

  return (
    <div className={`rounded-2xl border p-6 ${classe}`}>

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm opacity-70">
            Status do MQ135
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            {status}
          </h2>
        </div>

        <div className="text-4xl">
          {status === "NORMAL" && "🟢"}
          {status === "ATENÇÃO" && "🟡"}
          {status === "ALERTA" && "🔴"}
        </div>

      </div>

      <p className="mt-4 text-sm opacity-80">
        {mensagem}
      </p>

      <div className="mt-4 flex items-center justify-between text-sm">

        <span>
          Leitura atual
        </span>

        <strong>
          {value}
        </strong>

      </div>

    </div>
  );
}