const mqtt = require("mqtt");
const { Server } = require("socket.io");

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
    atencao: 2500,
    alerta: 3500,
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
// HISTÓRICO
// =================================

let historico = [];

const LIMITE_HISTORICO = 100;

// =================================
// STATUS ANTERIOR
// =================================

// IMPORTANTE:
// fica FORA do recebimento MQTT
// para conseguirmos comparar
// uma leitura com a anterior.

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
    mqttClient.subscribe(topic, (error) => {
      if (error) {
        console.log(`Erro ao assinar: ${topic}`);
      } else {
        console.log(`Inscrito em: ${topic}`);
      }
    });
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

mqttClient.on("message", (topic, message) => {
  const valor = message.toString();

  console.log(`${topic}: ${valor}`);

  // =================================
  // IDENTIFICAR O SENSOR
  // =================================

  if (topic === "estacao/temperatura") {
    leituraAtual.temperatura = Number(valor);
  }

  if (topic === "estacao/umidade") {
    leituraAtual.umidade = Number(valor);
  }

  if (topic === "estacao/mq135") {
    leituraAtual.mq135 = Number(valor);
  }

  // =================================
  // VERIFICAR SE TEMOS OS 3 DADOS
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
    temperatura: statusTemperatura(
      leituraAtual.temperatura
    ),

    umidade: statusUmidade(
      leituraAtual.umidade
    ),

    mq135: statusMQ135(
      leituraAtual.mq135
    ),
  };

  // =================================
  // CRIAR LEITURA
  // =================================

  const leitura = {
    id: numeroLeitura,

    temperatura: leituraAtual.temperatura,

    umidade: leituraAtual.umidade,

    mq135: leituraAtual.mq135,

    hora: agora.toLocaleTimeString("pt-BR"),

    timestamp: agora.getTime(),

    status: statusAtual,
  };

  // =================================
  // SALVAR NO HISTÓRICO
  // =================================

  historico.push(leitura);

  if (historico.length > LIMITE_HISTORICO) {
    historico.shift();
  }

  // =================================
  // DETECTAR EVENTOS
  // =================================

  const eventos = [];

  Object.keys(statusAtual).forEach((sensor) => {
    const atual = statusAtual[sensor];
    const anterior = statusAnterior[sensor];

    if (atual !== anterior) {
      eventos.push({
        sensor,
        anterior,
        atual,
        hora: leitura.hora,
        timestamp: leitura.timestamp,
        leituraId: leitura.id,
      });
    }
  });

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

  // =================================
  // MOSTRAR EVENTOS
  // =================================

  if (eventos.length > 0) {
    console.log();

    console.log("EVENTOS:");

    eventos.forEach((evento) => {
      console.log(
        `${evento.sensor}: ${evento.anterior} -> ${evento.atual}`
      );
    });
  }

  console.log(
    "----------------------------------------"
  );

  console.log();

  // =================================
  // ENVIAR LEITURA PARA O REACT
  // =================================

  io.emit("sensorData", leitura);

  // =================================
  // ENVIAR EVENTOS PARA O REACT
  // =================================

  eventos.forEach((evento) => {
    io.emit("sensorEvent", evento);
  });

  // =================================
  // RESETAR LEITURA ATUAL
  // =================================

  leituraAtual = {
    temperatura: null,
    umidade: null,
    mq135: null,
  };
});

// =================================
// SOCKET.IO
// =================================

io.on("connection", (socket) => {
  console.log("Frontend conectado!");

  // =================================
  // ENVIAR HISTÓRICO
  // =================================

  socket.emit(
    "historicoInicial",
    historico
  );

  // =================================
  // DESCONEXÃO
  // =================================

  socket.on("disconnect", () => {
    console.log("Frontend desconectado!");
  });
});

// =================================
// SERVIDOR
// =================================

console.log(
  "Servidor Node.js iniciado!"
);

console.log(
  "Socket.IO: porta 3001"
);