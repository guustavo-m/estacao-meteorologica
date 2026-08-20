const mqtt = require("mqtt");
const { Server } = require("socket.io");

// =================================
// CONFIGURAÇÕES
// =================================

const MQTT_SERVER = "mqtt://192.168.16.19:1883";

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

  // Envia os dados para o React
  io.emit("sensorData", {
    topic: topic,
    valor: valor,
  });

});

// =================================
// SOCKET.IO
// =================================

io.on("connection", (socket) => {

  console.log("Frontend conectado!");

  socket.on("disconnect", () => {

    console.log("Frontend desconectado!");

  });

});

// =================================
// SERVIDOR
// =================================

console.log("Servidor Node.js iniciado!");
console.log("Socket.IO: porta 3001");