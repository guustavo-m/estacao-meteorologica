# Frontend da Estação Meteorológica

Este diretório contém a interface web do projeto, responsável por exibir os dados recebidos em tempo real do backend.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Socket.IO Client

## Como executar

```bash
npm install
npm run dev
```

A aplicação será aberta em modo de desenvolvimento no navegador.

## Funcionalidade

A interface acompanha os sensores de:

- temperatura
- umidade
- qualidade do ar (MQ135)

Os dados chegam via Socket.IO a partir do backend e são atualizados automaticamente na tela.

## Observação

O backend precisa estar em execução para que a aplicação receba os dados em tempo real.
