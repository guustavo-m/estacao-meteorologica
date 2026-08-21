import { useEffect, useState } from "react";
import { io } from "socket.io-client";

import {
  FiThermometer,
  FiDroplet,
  FiWind,
} from "react-icons/fi";

import AirQualityStatus from "./components/AirQualityStatus";
import ClimateStatus from "./components/ClimateStatus";
import EventsSection from "./components/EventsSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SensorCard from "./components/SensorCard";
import SensorConnectionStatus from "./components/SensorConnectionStatus";
import SensorHistory from "./components/SensorHistory";
import StationStatus from "./components/StationStatus";
import SystemStatus from "./components/SystemStatus";
import BackToTop from "./components/BackToTop";

const socket = io("http://localhost:3001");

export default function App() {
  const [temperatura, setTemperatura] = useState("--");
  const [umidade, setUmidade] = useState("--");
  const [mq135, setMq135] = useState("--");

  const [sensorSelecionado, setSensorSelecionado] =
    useState("temperatura");

  const [historico, setHistorico] = useState([]);

  const [online, setOnline] = useState(false);
  const [leituras, setLeituras] = useState(0);
  const [ultimaAtualizacao, setUltimaAtualizacao] =
    useState("");

  const [eventos, setEventos] = useState([]);

  const [statusGeral, setStatusGeral] =
    useState("normal");

  const [statusTemperatura, setStatusTemperatura] =
    useState("normal");

  const [statusUmidade, setStatusUmidade] =
    useState("normal");

  const [statusMq135, setStatusMq135] =
    useState("normal");

  useEffect(() => {
    // =================================
    // CONECTAR AO NODE
    // =================================

    socket.on("connect", () => {
      console.log(
        "🟢 SOCKET CONECTOU:",
        socket.id
      );

      setOnline(true);
    });

    // =================================
    // DESCONECTAR
    // =================================

    socket.on("disconnect", (motivo) => {
      console.log("🔴 SOCKET DESCONECTOU!");
      console.log("Motivo:", motivo);

      setOnline(false);
    });

    // =================================
    // HISTÓRICO INICIAL
    // =================================

    socket.on("historicoInicial", (dados) => {
      console.log(
        "Histórico recebido do servidor:",
        dados
      );

      if (dados.length > 0) {
        setHistorico(dados.slice(-30));

        setLeituras(
          dados[dados.length - 1].id
        );
      } else {
        console.log(
          "⚠️ Servidor enviou histórico vazio. Mantendo histórico atual."
        );
      }
    });

    // =================================
    // EVENTOS INICIAIS
    // =================================

    socket.on("eventosIniciais", (dados) => {
      console.log("Eventos salvos recebidos:", dados);

      setEventos(dados.slice(0, 100));
    });

    // =================================
    // RECEBER DADOS DOS SENSORES
    // =================================

    socket.on("sensorData", (data) => {
      console.log(
        "Leitura completa recebida:",
        data
      );

      console.log(
        "📊 DADO PARA O GRÁFICO:",
        {
          temperatura: data.temperatura,
          umidade: data.umidade,
          mq135: data.mq135,
          status: data.status,
        }
      );

      // ================================
      // DADOS ATUAIS
      // ================================

      setTemperatura(data.temperatura);
      setUmidade(data.umidade);
      setMq135(data.mq135);

      // ================================
      // STATUS
      // ================================

      if (data.status) {
        setStatusTemperatura(
          data.status.temperatura
        );

        setStatusUmidade(
          data.status.umidade
        );

        setStatusMq135(
          data.status.mq135
        );
      }

      // ================================
      // CONTADOR
      // ================================

      setLeituras(
        (anterior) => anterior + 1
      );

      // ================================
      // ATUALIZAÇÃO
      // ================================

      setUltimaAtualizacao(data.hora);

      // ================================
      // HISTÓRICO
      // ================================

      setHistorico((anterior) => {
        const novaLeitura = {
          id: data.id,
          hora: data.hora,
          timestamp: data.timestamp,

          temperatura: Number(
            data.temperatura
          ),

          umidade: Number(
            data.umidade
          ),

          mq135: Number(
            data.mq135
          ),
        };

        return [
          ...anterior,
          novaLeitura,
        ]
          .filter(
            (leitura) =>
              Number.isFinite(
                leitura.temperatura
              ) &&
              Number.isFinite(
                leitura.umidade
              ) &&
              Number.isFinite(
                leitura.mq135
              )
          )
          .slice(-30);
      });
    });

    // =================================
    // NOVO EVENTO
    // =================================

    socket.on("sensorEvent", (evento) => {
      console.log("🚨 Novo evento:", evento);

      setEventos((anterior) => {
        return [evento, ...anterior].slice(0, 100);
      });
    });

    // =================================
    // STATUS GERAL
    // =================================

    socket.on("statusGeral", (data) => {
      console.log(
        "📡 Status geral:",
        data
      );

      setStatusGeral(data.status);
    });

    // =================================
    // LIMPAR CONEXÕES
    // =================================

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("sensorData");
      socket.off("sensorEvent");
      socket.off("statusGeral");
      socket.off("historicoInicial");
      socket.off("eventosIniciais");
    };
  }, []);

  // =================================
  // FUNÇÃO PARA TEXTO DO STATUS
  // =================================

  const converterStatus = (status) => {
    if (status === "normal") {
      return "Normal";
    }

    if (status === "atencao") {
      return "Atenção";
    }

    return "Alerta";
  };

  return (
    <div
      id="inicio"
      className="
        min-h-screen
        scroll-mt-24
        bg-slate-50
        text-slate-900
        transition-colors
        dark:bg-slate-950
        dark:text-white
      "
    >
      {/* =================================
          HEADER
      ================================= */}

      <Header />

      {/* =================================
          CONTEÚDO PRINCIPAL
      ================================= */}

      <main
        className="
          mx-auto
          max-w-6xl
          px-6
          py-10
        "
      >
        {/* =================================
            SENSORES
        ================================= */}

        <section
          id="sensores"
          className="
            scroll-mt-24
            grid
            gap-6
            md:grid-cols-3
          "
        >
          {/* TEMPERATURA */}

          <SensorCard
            icon={<FiThermometer />}
            title="Temperatura"
            sensor="DHT11"
            value={temperatura}
            unit="°C"
            status={converterStatus(
              statusTemperatura
            )}
          />

          {/* UMIDADE */}

          <SensorCard
            icon={<FiDroplet />}
            title="Umidade"
            sensor="DHT11"
            value={umidade}
            unit="%"
            status={converterStatus(
              statusUmidade
            )}
          />

          {/* QUALIDADE DO AR */}

          <SensorCard
            icon={<FiWind />}
            title="Qualidade do ar"
            sensor="MQ135"
            value={mq135}
            unit=""
            status={converterStatus(
              statusMq135
            )}
          />
        </section>

        {/* =================================
            STATUS DA ESTAÇÃO
        ================================= */}

        <div className="mt-6">
          <StationStatus
            status={statusGeral}
          />
        </div>

        {/* =================================
            QUALIDADE DO AR
        ================================= */}

        <div className="mt-6">
          <AirQualityStatus
            value={mq135}
            status={statusMq135}
          />
        </div>

        {/* =================================
            CLIMA
        ================================= */}

        <div className="mt-6">
          <ClimateStatus
            temperatura={temperatura}
            umidade={umidade}
          />
        </div>

        {/* =================================
            EVENTOS
        ================================= */}

        <EventsSection
          eventos={eventos}
        />

        {/* =================================
            HISTÓRICO
        ================================= */}

        <SensorHistory
          sensorSelecionado={
            sensorSelecionado
          }
          setSensorSelecionado={
            setSensorSelecionado
          }
          historico={historico}
        />

        {/* =================================
            STATUS DO SISTEMA
        ================================= */}

        <div className="mt-6">
          <SystemStatus
            online={online}
            leituras={leituras}
            ultimaAtualizacao={
              ultimaAtualizacao
            }
          />
        </div>

        {/* =================================
            CONEXÃO DOS SENSORES
        ================================= */}

        <SensorConnectionStatus
          online={online}
        />
      </main>

      {/* =================================
          FOOTER
      ================================= */}

      <Footer />

      {/* =================================
          VOLTAR AO TOPO
      ================================= */}

      <BackToTop />
    </div>
  );
}