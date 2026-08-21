import { useState } from "react";

import {
  FiCheckCircle,
  FiAlertCircle,
  FiAlertTriangle,
  FiThermometer,
  FiDroplet,
  FiWind,
  FiPlus,
  FiMinus,
  FiCornerLeftUp,
} from "react-icons/fi";

export default function EventSection({ eventos }) {

  const [quantidadeVisivel, setQuantidadeVisivel] = useState(10);

  // =================================
  // NOMES DOS SENSORES
  // =================================

  const sensorConfig = {
    temperatura: {
      nome: "Temperatura",
      Icone: FiThermometer,
    },

    umidade: {
      nome: "Umidade",
      Icone: FiDroplet,
    },

    mq135: {
      nome: "MQ135",
      Icone: FiWind,
    },
  };

  // =================================
  // CONFIGURAÇÃO DOS STATUS
  // =================================

  const statusConfig = {
    normal: {
      texto: "Normal",
      Icone: FiCheckCircle,
      cor: "text-green-600 dark:text-green-400",
      fundo: "bg-green-500/10",
    },

    atencao: {
      texto: "Atenção",
      Icone: FiAlertCircle,
      cor: "text-yellow-600 dark:text-yellow-400",
      fundo: "bg-yellow-500/10",
    },

    alerta: {
      texto: "Alerta",
      Icone: FiAlertTriangle,
      cor: "text-red-600 dark:text-red-400",
      fundo: "bg-red-500/10",
    },
  };

  // =================================
  // EVENTOS VISÍVEIS
  // =================================

  const eventosVisiveis = eventos.slice(
    0,
    quantidadeVisivel
  );

  // =================================
  // CONTROLES
  // =================================

  const mostrarMais = () => {
    setQuantidadeVisivel(
      (anterior) => anterior + 10
    );
  };

  const mostrarMenos = () => {
    setQuantidadeVisivel(
      (anterior) =>
        Math.max(10, anterior - 10)
    );
  };

  const voltarInicio = () => {
    setQuantidadeVisivel(10);
  };

  return (

    <section
      id="eventos"
      className="
        scroll-mt-24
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

      {/* =================================
          CABEÇALHO
      ================================= */}

      <div className="mb-5 flex items-center justify-between gap-4">

        <div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Eventos recentes
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Alterações detectadas pela estação
          </p>

        </div>

        <span
          className="
            rounded-full
            bg-slate-100
            px-3
            py-1
            text-xs
            text-slate-600
            dark:bg-slate-800
            dark:text-slate-300
          "
        >
          {eventos.length} eventos
        </span>

      </div>


      {/* =================================
          SEM EVENTOS
      ================================= */}

      {eventos.length === 0 ? (

        <div
          className="
            rounded-xl
            border
            border-dashed
            border-slate-300
            p-8
            text-center
            dark:border-slate-700
          "
        >

          <FiCheckCircle
            size={32}
            className="
              mx-auto
              text-green-600
              dark:text-green-400
            "
          />

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Nenhum evento detectado
          </p>

          <p className="mt-1 text-xs text-slate-500">
            A estação está funcionando normalmente.
          </p>

        </div>

      ) : (

        <>

          {/* =================================
              LISTA DE EVENTOS
          ================================= */}

          <div className="space-y-3">

            {eventosVisiveis.map(
              (evento, index) => {

                const sensor =
                  sensorConfig[evento.sensor];

                const status =
                  statusConfig[evento.atual];

                const SensorIcon =
                  sensor?.Icone || FiActivity;

                const StatusIcon =
                  status?.Icone || FiAlertCircle;

                return (

                  <div
                    key={`${evento.timestamp}-${evento.sensor}-${index}`}
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      p-4
                      transition-colors
                      dark:border-slate-800
                      dark:bg-slate-950
                    "
                  >

                    {/* =================================
                        INFORMAÇÕES
                    ================================= */}

                    <div className="flex min-w-0 items-center gap-3">

                      {/* ÍCONE DO SENSOR */}

                      <div
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-lg
                          bg-slate-200
                          text-slate-600
                          dark:bg-slate-800
                          dark:text-slate-300
                        "
                      >

                        <SensorIcon size={20} />

                      </div>


                      {/* TEXTO */}

                      <div className="min-w-0">

                        <p className="font-medium text-slate-900 dark:text-white">
                          {sensor?.nome || evento.sensor}
                        </p>

                        <div className="mt-1 flex items-center gap-2">

                          <StatusIcon
                            size={15}
                            className={
                              status?.cor ||
                              "text-slate-500"
                            }
                          />

                          <p className="text-sm text-slate-500 dark:text-slate-400">

                            {statusConfig[
                              evento.anterior
                            ]?.texto || evento.anterior}

                            {" → "}

                            <span
                              className={
                                status?.cor
                              }
                            >
                              {status?.texto ||
                                evento.atual}
                            </span>

                          </p>

                        </div>

                      </div>

                    </div>


                    {/* =================================
                        HORÁRIO
                    ================================= */}

                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-500">
                      {evento.hora}
                    </span>

                  </div>

                );
              }
            )}

          </div>


          {/* =================================
              CONTADOR
          ================================= */}

          <div className="mt-5 text-center text-xs text-slate-500">

            Mostrando{" "}

            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {Math.min(
                quantidadeVisivel,
                eventos.length
              )}
            </span>

            {" de "}

            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {eventos.length}
            </span>

            {" eventos"}

          </div>


          {/* =================================
              BOTÕES
          ================================= */}

          <div className="mt-5 flex flex-wrap justify-center gap-3">

            {/* VER MAIS */}

            {quantidadeVisivel < eventos.length && (

              <button
                onClick={mostrarMais}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-sky-500
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-sky-400
                "
              >

                <FiPlus size={16} />

                Ver Mais

              </button>

            )}


            {/* VER MENOS */}

            {quantidadeVisivel > 10 && (

              <button
                onClick={mostrarMenos}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-slate-600
                  transition
                  hover:bg-slate-100
                  hover:text-slate-900
                  dark:border-slate-700
                  dark:text-slate-300
                  dark:hover:bg-slate-800
                  dark:hover:text-white
                "
              >

                <FiMinus size={16} />

                Ver Menos

              </button>

            )}


            {/* VOLTAR */}

            {quantidadeVisivel > 10 && (

              <button
                onClick={voltarInicio}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-300
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-slate-600
                  transition
                  hover:bg-slate-100
                  hover:text-slate-900
                  dark:border-slate-700
                  dark:text-slate-300
                  dark:hover:bg-slate-800
                  dark:hover:text-white
                "
              >

                <FiCornerLeftUp size={16} />

                Voltar

              </button>

            )}

          </div>

        </>

      )}

    </section>
  );
}