const mqtt = require("mqtt");

console.log("=================================");
console.log("SIMULADOR MQTT");
console.log("=================================");
console.log("Iniciando...");

const MQTT_SERVER = "mqtt://192.168.16.19:1883";

console.log("Servidor MQTT:", MQTT_SERVER);
console.log("Tentando conectar...");

const mqttClient = mqtt.connect(MQTT_SERVER);

mqttClient.on("connect", () => {

    console.log("MQTT conectado!");

    console.log("Iniciando simulacao...");

    setInterval(() => {

        const temperatura = (25 + Math.random() * 2).toFixed(2);
        const umidade = (40 + Math.random() * 5).toFixed(2);
        const mq135 = Math.floor(150 + Math.random() * 40);

        mqttClient.publish(
            "estacao/temperatura",
            temperatura
        );

        mqttClient.publish(
            "estacao/umidade",
            umidade
        );

        mqttClient.publish(
            "estacao/mq135",
            mq135.toString()
        );

        console.log(
            `Temperatura: ${temperatura} °C | Umidade: ${umidade}% | MQ135: ${mq135}`
        );

    }, 2000);
});

mqttClient.on("error", (erro) => {

    console.error("ERRO MQTT:");
    console.error(erro);

});