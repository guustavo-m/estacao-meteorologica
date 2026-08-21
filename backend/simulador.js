const mqtt = require("mqtt");

// =================================
// CONFIGURAÇÕES
// =================================

const MQTT_SERVER = "mqtt://192.168.1.44:1883";

const INTERVALO = 2000;

// =================================
// CONECTAR MQTT
// =================================

console.log("=================================");
console.log("        SIMULADOR MQTT");
console.log("=================================");
console.log("Iniciando...");
console.log("Servidor MQTT:", MQTT_SERVER);
console.log("Tentando conectar...");

const mqttClient = mqtt.connect(MQTT_SERVER);

// =================================
// GERAR NÚMERO ALEATÓRIO
// =================================

function aleatorio(min, max) {
    return Math.random() * (max - min) + min;
}

function aleatorioInteiro(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1) + min
    );
}

// =================================
// GERAR SIMULAÇÃO
// =================================

function gerarSimulacao() {

    // Escolhe aleatoriamente uma situação
    const numero = Math.random();

    let situacao;

    let temperatura;
    let umidade;
    let mq135;

    // =================================
    // 🟢 NORMAL
    // =================================

    if (numero < 0.60) {

        situacao = "NORMAL";

        temperatura = aleatorio(23, 29);
        umidade = aleatorio(40, 60);
        mq135 = aleatorioInteiro(150, 399);

    }

    // =================================
    // 🟡 ATENÇÃO
    // =================================

    else if (numero < 0.85) {

        situacao = "ATENÇÃO";

        temperatura = aleatorio(30, 34);
        umidade = aleatorio(25, 29);
        mq135 = aleatorioInteiro(400, 799);

    }

    // =================================
    // 🔴 ALERTA
    // =================================

    else {

        situacao = "ALERTA";

        temperatura = aleatorio(35, 40);
        umidade = aleatorio(20, 24);
        mq135 = aleatorioInteiro(800, 1200);

    }

    // =================================
    // FORMATAR
    // =================================

    temperatura = Number(
        temperatura.toFixed(2)
    );

    umidade = Number(
        umidade.toFixed(2)
    );

    // =================================
    // MOSTRAR NO TERMINAL
    // =================================

    console.log();
    console.log("=================================");
    console.log("        NOVA SIMULAÇÃO");
    console.log("=================================");

    if (situacao === "NORMAL") {
        console.log("🟢 Condição: NORMAL");
    }

    if (situacao === "ATENÇÃO") {
        console.log("🟡 Condição: ATENÇÃO");
    }

    if (situacao === "ALERTA") {
        console.log("🔴 Condição: ALERTA");
    }

    console.log();

    console.log(
        `Temperatura: ${temperatura} °C`
    );

    console.log(
        `Umidade: ${umidade} %`
    );

    console.log(
        `MQ135: ${mq135}`
    );

    console.log();
    console.log("Publicando MQTT...");

    // =================================
    // PUBLICAR TEMPERATURA
    // =================================

    mqttClient.publish(
        "estacao/temperatura",
        temperatura.toString()
    );

    console.log(
        "✓ estacao/temperatura"
    );

    // =================================
    // PUBLICAR UMIDADE
    // =================================

    mqttClient.publish(
        "estacao/umidade",
        umidade.toString()
    );

    console.log(
        "✓ estacao/umidade"
    );

    // =================================
    // PUBLICAR MQ135
    // =================================

    mqttClient.publish(
        "estacao/mq135",
        mq135.toString()
    );

    console.log(
        "✓ estacao/mq135"
    );
}

// =================================
// MQTT CONECTADO
// =================================

mqttClient.on("connect", () => {

    console.log();
    console.log("=================================");
    console.log("MQTT conectado!");
    console.log("=================================");

    console.log(
        `Simulação a cada ${INTERVALO / 1000} segundos.`
    );

    console.log();

    // Primeira leitura
    gerarSimulacao();

    // Continuar simulando
    setInterval(
        gerarSimulacao,
        INTERVALO
    );

});

// =================================
// ERRO MQTT
// =================================

mqttClient.on("error", (erro) => {

    console.error();
    console.error("❌ ERRO MQTT:");
    console.error(erro.message);

});