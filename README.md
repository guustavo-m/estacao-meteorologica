# 🌤️ Estação Meteorológica

Este projeto é uma aplicação de monitoramento climático em tempo real, composta por um backend em Node.js e um frontend em React. O sistema recebe dados de sensores via MQTT, envia esses dados em tempo real para o cliente e exibe as informações em uma interface web moderna.

## 🔎 Visão geral

A solução foi pensada para acompanhar em tempo real:

- temperatura
- umidade
- qualidade do ar (sensor MQ135)

A arquitetura utiliza:

- backend com Socket.IO para comunicação em tempo real
- broker MQTT para receber dados dos sensores
- frontend React com Vite para exibir os dados em uma interface amigável

## 📁 Estrutura do projeto

```text
estacao-meteorologica/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── simulador.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── eslint.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── README.md
└── .gitignore
```

## 🛠️ Tecnologias utilizadas

### Backend
- Node.js
- MQTT.js
- Socket.IO

### Frontend
- React
- Vite
- Tailwind CSS
- Socket.IO Client

## ⚙️ Como funciona

1. O backend conecta-se a um broker MQTT.
2. Os sensores publicam dados nos tópicos:
   - `estacao/temperatura`
   - `estacao/umidade`
   - `estacao/mq135`
3. O servidor Node.js recebe estas mensagens e as envia para o frontend via Socket.IO.
4. A interface em React atualiza automaticamente os valores exibidos na tela.

## ✅ Requisitos

- Node.js 18 ou superior
- npm ou yarn
- broker MQTT disponível (ex.: Mosquitto)
- navegador moderno

## 📦 Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositório>
cd estacao-meteorologica
```

### 2. Instale as dependências do backend

```bash
cd backend
npm install
```

### 3. Instale as dependências do frontend

```bash
cd ../frontend
npm install
```

## ▶️ Execução

### Backend

No diretório `backend`, execute:

```bash
node server.js
```

Se o projeto estiver usando um simulador para testar os dados sem sensor real, também é possível rodar:

```bash
node simulador.js
```

### Frontend

No diretório `frontend`, execute:

```bash
npm run dev
```

A aplicação será iniciada em modo de desenvolvimento e geralmente estará disponível em:

```text
http://localhost:5173
```

## 📡 Configuração do MQTT

O backend está configurado para conectar a um broker em:

```text
mqtt://192.168.16.19:1883
```

Se o endereço do broker for diferente no seu ambiente, ajuste a variável `MQTT_SERVER` no arquivo `backend/server.js`.

## ✨ Funcionalidades

- conexão em tempo real com o backend
- visualização de temperatura, umidade e qualidade do ar
- indicador de status online/offline
- interface responsiva para monitoramento imediato

## 📝 Observações

Este projeto pode ser usado tanto com sensores físicos reais quanto com dados simulados, o que facilita testes em ambiente local.

## 📄 Licença

Este projeto está sob a licença ISC.

## 👨‍🎓 Autor e Professores - SENAI SP

<b>Feito por :</b> Gustavo Millamonte<br>
<b>Data :</b> 20/08/2026<br>
<b>Curso Técnico de Análise e Desenvolvimento de Sistemas - SENAI SP</b><br>
<b>Professores :</b> Tupinambá e Odair
