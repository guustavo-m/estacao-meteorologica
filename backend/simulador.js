const mqtt = require("mqtt");

// =================================
// CONFIGURAÇÕES
// =================================

const MQTT_SERVER = "mqtt://192.168.1.44:1883";

const INTERVALO = 2000;

// =================================
// CENÁRIOS
// =================================

const cenarios = [
  {
    nome: "NORMAL",
    temperatura: () => 25 + Math.random() * 2,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 150 + Math.floor(Math.random() * 40),
  },

  {
    nome: "ATENÇÃO - TEMPERATURA",
    temperatura: () => 30 + Math.random() * 4,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 150 + Math.floor(Math.random() * 40),
  },

  {
    nome: "ALERTA - TEMPERATURA",
    temperatura: () => 35 + Math.random() * 4,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 150 + Math.floor(Math.random() * 40),
  },

  {
    nome: "ATENÇÃO - UMIDADE",
    temperatura: () => 25 + Math.random() * 2,
    umidade: () => 20 + Math.random() * 8,
    mq135: () => 150 + Math.floor(Math.random() * 40),
  },

  {
    nome: "ATENÇÃO - MQ135",
    temperatura: () => 25 + Math.random() * 2,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 2500 + Math.floor(Math.random() * 500),
  },

  {
    nome: "ALERTA - MQ135",
    temperatura: () => 25 + Math.random() * 2,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 3500 + Math.floor(Math.random() * 500),
  },

  {
    nome: "NORMALIZAÇÃO",
    temperatura: () => 25 + Math.random() * 2,
    umidade: () => 40 + Math.random() * 5,
    mq135: () => 150 + Math.floor(Math.random() * 40),
  },
];

// =================================
// CONFIGURAÇÃO DO CICLO
// =================================

// Quantas leituras cada cenário terá

const LEITURAS_POR_CENARIO = 5;

let indiceCenario = 0;
let leituraCenario = 0;

// =================================
// MQTT
// =================================

console.log("=================================");
console.log("       SIMULADOR MQTT");
console.log("=================================");
console.log();

console.log("Servidor MQTT:", MQTT_SERVER);
console.log("Intervalo:", INTERVALO, "ms");
console.log();

console.log("Tentando conectar...");

const mqttClient = mqtt.connect(MQTT_SERVER);

// =================================
// CONEXÃO MQTT
// =================================

mqttClient.on("connect", () => {
  console.log();
  console.log("MQTT conectado!");
  console.log();
  console.log("Iniciando simulacao...");
  console.log();

  console.log(
    "Cenario atual:",
    cenarios[indiceCenario].nome
  );

  console.log();

  iniciarSimulacao();
});

// =================================
// SIMULAÇÃO
// =================================

function iniciarSimulacao() {
  setInterval(() => {
    const cenario = cenarios[indiceCenario];

    // ===============================
    // GERAR DADOS
    // ===============================

    const temperatura =
      cenario.temperatura().toFixed(2);

    const umidade =
      cenario.umidade().toFixed(2);

    const mq135 =
      Math.floor(cenario.mq135());

    // ===============================
    // PUBLICAR TEMPERATURA
    // ===============================

    mqttClient.publish(
      "estacao/temperatura",
      temperatura
    );

    // ===============================
    // PUBLICAR UMIDADE
    // ===============================

    mqttClient.publish(
      "estacao/umidade",
      umidade
    );

    // ===============================
    // PUBLICAR MQ135
    // ===============================

    mqttClient.publish(
      "estacao/mq135",
      mq135.toString()
    );

    // ===============================
    // TERMINAL
    // ===============================

    console.log(
      `🌡️ Temperatura: ${temperatura} °C`
    );

    console.log(
      `💧 Umidade: ${umidade} %`
    );

    console.log(
      `🧪 MQ135: ${mq135}`
    );

    console.log(
      `📊 Cenário: ${cenario.nome}`
    );

    console.log(
      `Leitura ${leituraCenario + 1}/${LEITURAS_POR_CENARIO}`
    );

    console.log("---------------------------------");

    // ===============================
    // CONTADOR DO CENÁRIO
    // ===============================

    leituraCenario++;

    // ===============================
    // MUDAR CENÁRIO
    // ===============================

    if (leituraCenario >= LEITURAS_POR_CENARIO) {
      leituraCenario = 0;

      indiceCenario++;

      // Voltar para o começo
      // quando chegar ao final

      if (indiceCenario >= cenarios.length) {
        indiceCenario = 0;
      }

      console.log();
      console.log(
        "================================="
      );

      console.log(
        "MUDANDO CENÁRIO"
      );

      console.log(
        cenarios[indiceCenario].nome
      );

      console.log(
        "================================="
      );

      console.log();
    }

  }, INTERVALO);
};

// =================================
// ERRO MQTT
// =================================

mqttClient.on("error", (erro) => {
  console.error();
  console.error("ERRO MQTT:");
  console.error(erro.message);
});