console.log('1 - Iniciando o servidor...');

import e from "express";
import Controller from "./controllers/controller";
console.log('2 - Importações concluídas. Configurando o servidor...');

const port = 3000;

const app = e();
app.use(e.json());


console.log('3 - Iniciando rotas...')
app.get('/', Controller.get_pegarTodosShortCodes)
app.get('/:code', Controller.get_pegarEredirecionar)
app.post('/shorten', Controller.post_criarShortCode )


const server = app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`);
});

server.on('error', (err) => {
    console.error("💥 EXPLOSÃO NO SERVIDOR:", err);
});

server.on('close', () => {
    console.log("🏳️ O SERVIDOR BATEU EM RETIRADA (FECHOU)!");
});

// Esse comando impede o Node de fechar o processo se houver algo pendente
process.on('uncaughtException', (err) => {
    console.error('❌ SOLDADO FERIDO (Erro não capturado):', err);
});