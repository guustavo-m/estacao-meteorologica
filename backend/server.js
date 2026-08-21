const mqtt = require("mqtt");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");

// =================================
// CONFIGURAÇÕES
// =================================

const MQTT_SERVER = "mqtt://192.168.1.44:1883";

const MQTT_TOPICS = [
  "estacao/temperatura",
  "estacao/umidade",
  "estacao/mq135",
];

// =================================
// ARQUIVO DOS EVENTOS
// =================================

const ARQUIVO_EVENTOS = path.join(
  __dirname,
  "eventos.json"
);

// =================================
// MQTT
// =================================

const mqttClient = mqtt.connect(MQTT_SERVER);

// =================================
// SOCKET.IO
// =================================

const io = new Server(3001, {
  cors: {
    origin: "*",
  },
});

// =================================
// LEITURA ATUAL
// =================================

let leituraAtual = {
  temperatura: null,
  umidade: null,
  mq135: null,
};

// =================================
// CONTADOR
// =================================

let numeroLeitura = 0;

// =================================
// LIMITES DOS SENSORES
// =================================

const LIMITES = {
  temperatura: {
    atencao: 30,
    alerta: 35,
  },

  umidade: {
    baixa: 30,
    alta: 70,
  },

  mq135: {
    atencao: 400,
    alerta: 800,
  },
};

// =================================
// STATUS DA TEMPERATURA
// =================================

function statusTemperatura(valor) {
  if (valor >= LIMITES.temperatura.alerta) {
    return "alerta";
  }

  if (valor >= LIMITES.temperatura.atencao) {
    return "atencao";
  }

  return "normal";
}

// =================================
// STATUS DA UMIDADE
// =================================

function statusUmidade(valor) {
  if (
    valor < LIMITES.umidade.baixa ||
    valor > LIMITES.umidade.alta
  ) {
    return "atencao";
  }

  return "normal";
}

// =================================
// STATUS DO MQ135
// =================================

function statusMQ135(valor) {
  if (valor >= LIMITES.mq135.alerta) {
    return "alerta";
  }

  if (valor >= LIMITES.mq135.atencao) {
    return "atencao";
  }

  return "normal";
}

// =================================
// STATUS GERAL DA ESTAÇÃO
// =================================

function calcularStatusGeral(status) {
  // Se algum sensor estiver em alerta
  if (
    status.temperatura === "alerta" ||
    status.umidade === "alerta" ||
    status.mq135 === "alerta"
  ) {
    return "alerta";
  }

  // Se algum sensor estiver em atenção
  if (
    status.temperatura === "atencao" ||
    status.umidade === "atencao" ||
    status.mq135 === "atencao"
  ) {
    return "atencao";
  }

  return "normal";
}

// =================================
// HISTÓRICO
// =================================

let historico = [];

const LIMITE_HISTORICO = 100;

// =================================
// EVENTOS
// =================================

let eventosSalvos = [];

const LIMITE_EVENTOS = 100;

// =================================
// CARREGAR EVENTOS DO ARQUIVO
// =================================

function carregarEventos() {
  try {
    if (!fs.existsSync(ARQUIVO_EVENTOS)) {
      fs.writeFileSync(
        ARQUIVO_EVENTOS,
        JSON.stringify([], null, 2)
      );

      console.log("Arquivo eventos.json criado.");

      return [];
    }

    const arquivo = fs.readFileSync(
      ARQUIVO_EVENTOS,
      "utf8"
    );

    const dados = JSON.parse(arquivo);

    if (Array.isArray(dados)) {
      console.log(
        `Eventos carregados: ${dados.length}`
      );

      return dados;
    }

    return [];

  } catch (erro) {
    console.log(
      "Erro ao carregar eventos:"
    );

    console.log(erro.message);

    return [];
  }
}

// =================================
// SALVAR EVENTOS NO ARQUIVO
// =================================

function salvarEventos() {
  try {
    fs.writeFileSync(
      ARQUIVO_EVENTOS,
      JSON.stringify(
        eventosSalvos,
        null,
        2
      )
    );

  } catch (erro) {
    console.log(
      "Erro ao salvar eventos:"
    );

    console.log(erro.message);
  }
}

// =================================
// INICIALIZAR EVENTOS
// =================================

eventosSalvos = carregarEventos();

// =================================
// STATUS ANTERIOR
// =================================

let statusAnterior = {
  temperatura: "normal",
  umidade: "normal",
  mq135: "normal",
};

// =================================
// CONEXÃO MQTT
// =================================

mqttClient.on("connect", () => {
  console.log("=================================");
  console.log("       SERVIDOR DA ESTACAO");
  console.log("=================================");
  console.log("MQTT conectado!");
  console.log();

  MQTT_TOPICS.forEach((topic) => {
    mqttClient.subscribe(
      topic,
      (error) => {
        if (error) {
          console.log(
            `Erro ao assinar: ${topic}`
          );
        } else {
          console.log(
            `Inscrito em: ${topic}`
          );
        }
      }
    );
  });
});

// =================================
// ERRO MQTT
// =================================

mqttClient.on("error", (error) => {
  console.log("Erro MQTT:");
  console.log(error.message);
});

// =================================
// RECEBER MQTT
// =================================

mqttClient.on(
  "message",
  (topic, message) => {

    const valor = message.toString();

    console.log(
      `${topic}: ${valor}`
    );

    // =================================
    // IDENTIFICAR O SENSOR
    // =================================

    if (
      topic === "estacao/temperatura"
    ) {
      leituraAtual.temperatura =
        Number(valor);
    }

    if (
      topic === "estacao/umidade"
    ) {
      leituraAtual.umidade =
        Number(valor);
    }

    if (
      topic === "estacao/mq135"
    ) {
      leituraAtual.mq135 =
        Number(valor);
    }

    // =================================
    // VERIFICAR LEITURA COMPLETA
    // =================================

    const leituraCompleta =
      leituraAtual.temperatura !== null &&
      leituraAtual.umidade !== null &&
      leituraAtual.mq135 !== null;

    if (!leituraCompleta) {
      return;
    }

    // =================================
    // NOVA LEITURA
    // =================================

    numeroLeitura++;

    const agora = new Date();

    // =================================
    // CALCULAR STATUS
    // =================================

    const statusAtual = {
      temperatura:
        statusTemperatura(
          leituraAtual.temperatura
        ),

      umidade:
        statusUmidade(
          leituraAtual.umidade
        ),

      mq135:
        statusMQ135(
          leituraAtual.mq135
        ),
    };

    // =================================
    // STATUS GERAL
    // =================================

    const statusGeral =
      calcularStatusGeral(
        statusAtual
      );

    // =================================
    // CRIAR LEITURA
    // =================================

    const leitura = {
      id: numeroLeitura,

      temperatura:
        leituraAtual.temperatura,

      umidade:
        leituraAtual.umidade,

      mq135:
        leituraAtual.mq135,

      hora:
        agora.toLocaleTimeString(
          "pt-BR"
        ),

      timestamp:
        agora.getTime(),

      status:
        statusAtual,

      statusGeral:
        statusGeral,
    };

    // =================================
    // SALVAR NO HISTÓRICO
    // =================================

    historico.push(leitura);

    if (
      historico.length >
      LIMITE_HISTORICO
    ) {
      historico.shift();
    }

    // =================================
    // DETECTAR EVENTOS
    // =================================

    const novosEventos = [];

    Object.keys(statusAtual).forEach(
      (sensor) => {

        const atual =
          statusAtual[sensor];

        const anterior =
          statusAnterior[sensor];

        if (atual !== anterior) {

          const evento = {
            sensor: sensor,

            anterior: anterior,

            atual: atual,

            hora: leitura.hora,

            timestamp:
              leitura.timestamp,

            leituraId:
              leitura.id,
          };

          novosEventos.push(evento);

        }
      }
    );

    // =================================
    // SALVAR NOVOS EVENTOS
    // =================================

    if (novosEventos.length > 0) {

      eventosSalvos.push(
        ...novosEventos
      );

      // Mantém somente os 100
      // eventos mais recentes

      if (
        eventosSalvos.length >
        LIMITE_EVENTOS
      ) {

        eventosSalvos =
          eventosSalvos.slice(
            -LIMITE_EVENTOS
          );
      }

      // Salvar no eventos.json

      salvarEventos();

    }

    // =================================
    // ATUALIZAR STATUS ANTERIOR
    // =================================

    statusAnterior = {
      ...statusAtual,
    };

    // =================================
    // MOSTRAR NO TERMINAL
    // =================================

    console.log();

    console.log(
      "----------- LEITURA COMPLETA -----------"
    );

    console.log(
      `Leitura #${leitura.id}`
    );

    console.log(
      `Temperatura: ${leitura.temperatura} °C`
    );

    console.log(
      `Umidade: ${leitura.umidade} %`
    );

    console.log(
      `MQ135: ${leitura.mq135}`
    );

    console.log(
      `Horário: ${leitura.hora}`
    );

    console.log();

    console.log("STATUS:");

    console.log(
      `Temperatura: ${statusAtual.temperatura}`
    );

    console.log(
      `Umidade: ${statusAtual.umidade}`
    );

    console.log(
      `MQ135: ${statusAtual.mq135}`
    );

    console.log(
      `Status geral: ${statusGeral}`
    );

    // =================================
    // MOSTRAR EVENTOS
    // =================================

    if (
      novosEventos.length > 0
    ) {

      console.log();

      console.log("EVENTOS:");

      novosEventos.forEach(
        (evento) => {

          console.log(
            `${evento.sensor}: ${evento.anterior} -> ${evento.atual}`
          );

        }
      );
    }

    console.log(
      "----------------------------------------"
    );

    console.log();

    // =================================
    // ENVIAR LEITURA PARA O REACT
    // =================================

    io.emit(
      "sensorData",
      leitura
    );

    // =================================
    // ENVIAR STATUS GERAL
    // =================================

    io.emit(
      "statusGeral",
      {
        status: statusGeral,

        hora: leitura.hora,

        timestamp:
          leitura.timestamp,
      }
    );

    // =================================
    // ENVIAR EVENTOS NOVOS
    // =================================

    novosEventos.forEach(
      (evento) => {

        io.emit(
          "sensorEvent",
          evento
        );

      }
    );

    // =================================
    // RESETAR LEITURA
    // =================================

    leituraAtual = {
      temperatura: null,
      umidade: null,
      mq135: null,
    };
  }
);

// =================================
// SOCKET.IO
// =================================

io.on(
  "connection",
  (socket) => {

    console.log(
      "Frontend conectado!"
    );

    // =================================
    // ENVIAR HISTÓRICO
    // =================================

    socket.emit(
      "historicoInicial",
      historico
    );

    // =================================
    // ENVIAR EVENTOS SALVOS
    // =================================

    socket.emit(
      "eventosIniciais",
      eventosSalvos
    );

    // =================================
    // DESCONEXÃO
    // =================================

    socket.on(
      "disconnect",
      () => {

        console.log(
          "Frontend desconectado!"
        );

      }
    );
  }
);

// =================================
// SERVIDOR
// =================================

console.log(
  "Servidor Node.js iniciado!"
);

console.log(
  "Socket.IO: porta 3001"
);

console.log(
  `Eventos salvos: ${eventosSalvos.length}`
);