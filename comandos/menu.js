module.exports = {
    menuPrincipal: (prefixo, nomeBot) => {
        return `╭━━〔 🐧 *${nomeBot}* 〕━━╮
┃ 👋 Olá! Bem-vindo ao sistema!
┃ 📌 Prefixo atual: *${prefixo}*
╰━━━━━━━━━━━━━━━━━━━━╯

╭━━〔 *CATEGORIAS* 〕━━╮
┃ 🎮 ${prefixo}menujogos
┃ ℹ️ ${prefixo}menu
╰━━━━━━━━━━━━━━━━━━╯`;
    },

    menuJogos: (prefixo, nomeBot) => {
        return `╭━━〔 🐧 *JOGOS - ${nomeBot}* 〕━━╮
┃ ✂️ ${prefixo}ppt [pedra/papel/tesoura]
┃ 🪙 ${prefixo}caraoucoroa [cara/coroa]
┃ 🎲 ${prefixo}dado
┃ 📊 ${prefixo}chance [pergunta]
┃ 🎰 ${prefixo}cassino
╰━━━━━━━━━━━━━━━━━━━━━━╯`;
    }
};
