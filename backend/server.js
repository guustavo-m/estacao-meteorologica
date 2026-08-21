const mqtt = require("mqtt");
const { Server } = require("socket.io");

// =================================
// CONFIGURAÇÕES
// =================================

const MQTT_SERVER = "mqtt://10.136.34.63:1883";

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
// HISTÓRICO
// =================================

let historico = [];

const LIMITE_HISTORICO = 100;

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

  // ===============================
  // IDENTIFICAR O SENSOR
  // ===============================

  if (topic === "estacao/temperatura") {
    leituraAtual.temperatura = Number(valor);
  }

  if (topic === "estacao/umidade") {
    leituraAtual.umidade = Number(valor);
  }

  if (topic === "estacao/mq135") {
    leituraAtual.mq135 = Number(valor);
  }

  // ===============================
  // VERIFICAR SE TEMOS OS 3 DADOS
  // ===============================

  const leituraCompleta =
    leituraAtual.temperatura !== null &&
    leituraAtual.umidade !== null &&
    leituraAtual.mq135 !== null;

  if (leituraCompleta) {

    numeroLeitura++;

    const agora = new Date();

    const leitura = {
      id: numeroLeitura,

      temperatura: leituraAtual.temperatura,

      umidade: leituraAtual.umidade,

      mq135: leituraAtual.mq135,

      hora: agora.toLocaleTimeString("pt-BR"),

      timestamp: agora.getTime(),
    };

    historico.push(leitura);

    if (historico.length > LIMITE_HISTORICO) {
      historico.shift();
    }

    // ===============================
    // MOSTRAR NO TERMINAL
    // ===============================

    console.log();
    console.log("----------- LEITURA COMPLETA -----------");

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

    console.log("----------------------------------------");
    console.log();

    // ===============================
    // ENVIAR PARA O REACT
    // ===============================

    io.emit("sensorData", leitura);

    // ===============================
    // RESETAR
    // ===============================

    leituraAtual = {
      temperatura: null,
      umidade: null,
      mq135: null,
    };
  }
});

// =================================
// SOCKET.IO
// =================================

io.on("connection", (socket) => {

  console.log("Frontend conectado!");

  // =================================
  // ENVIAR HISTÓRICO
  // =================================

  socket.emit("historicoInicial", historico);

  socket.on("disconnect", () => {

    console.log("Frontend desconectado!");

  });

});

// =================================
// SERVIDOR
// =================================

console.log("Servidor Node.js iniciado!");
console.log("Socket.IO: porta 3001");