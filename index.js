const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const pino = require('pino');
const express = require('express');
const menus = require('./comandos/menus');
const jogos = require('./comandos/jogos');

// CONFIGURAÇÕES PRINCIPAIS
const prefixo = '#';
const numeroBot = '5511999999999'; // <-- COLOQUE O NÚMERO DO BOT AQUI (Ex: 5511988887777)
const nomeBot = 'Penguin 2.1';

// SERVIDOR EXPRESS PARA MANTER ONLINE NO RENDER/KOYEB
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send(`🐧 ${nomeBot} está online e rodando!`));
app.listen(PORT, () => console.log(`Servidor web rodando na porta ${PORT}`));

async function iniciarBot() {
    const { state, saveCreds } = await useMultiFileAuthState('./sessao');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        auth: state,
        browser: ['Ubuntu', 'Chrome', '20.0.04']
    });

    // GERA O CÓDIGO DE 8 DÍGITOS SE NÃO ESTIVER CONECTADO
    if (!sock.authState.creds.registered) {
        setTimeout(async () => {
            try {
                let code = await sock.requestPairingCode(numeroBot);
                code = code?.match(/.{1,4}/g)?.join('-') || code;
                console.log('\n====================================');
                console.log(`CÓDIGO DE PAREAMENTO (${nomeBot}): ${code}`);
                console.log('====================================\n');
            } catch (erro) {
                console.log('Erro ao gerar código:', erro);
            }
        }, 3000);
    }

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const deveReconectar = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('Conexão fechada. Reconectando:', deveReconectar);
            if (deveReconectar) iniciarBot();
        } else if (connection === 'open') {
            console.log(`🐧✅ ${nomeBot} conectado com sucesso ao WhatsApp!`);
        }
    });

    // LEITURA DE MENSAGENS E COMANDOS
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const from = msg.key.remoteJid;
        const texto = msg.message.conversation || msg.message.extendedTextMessage?.text || '';

        if (!texto.startsWith(prefixo)) return;

        const args = texto.slice(prefixo.length).trim().split(/ +/);
        const comando = args.shift().toLowerCase();

        const responder = async (conteudo) => {
            await sock.sendMessage(from, { text: conteudo }, { quoted: msg });
        };

        // ROTEAMENTO DE MENUS
        if (comando === 'menu') return responder(menus.menuPrincipal(prefixo, nomeBot));
        if (comando === 'menujogos') return responder(menus.menuJogos(prefixo, nomeBot));

        // ROTEAMENTO DE JOGOS
        if (comando === 'ppt') return responder(jogos.ppt(args[0], prefixo));
        if (comando === 'caraoucoroa') return responder(jogos.caraOuCoroa(args[0], prefixo));
        if (comando === 'dado') return responder(jogos.dado());
        if (comando === 'chance') return responder(jogos.chance(args.join(' '), prefixo));
        if (comando === 'cassino') return responder(jogos.cassino());
    });
}

iniciarBot();
