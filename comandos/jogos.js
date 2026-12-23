module.exports = {
    ppt: (escolha, prefixo) => {
        const opcoes = ['pedra', 'papel', 'tesoura'];
        if (!escolha || !opcoes.includes(escolha.toLowerCase())) {
            return `❌ Escolha inválida! Use: *${prefixo}ppt pedra*, *papel* ou *tesoura*.`;
        }
        const user = escolha.toLowerCase();
        const bot = opcoes[Math.floor(Math.random() * opcoes.length)];

        if (user === bot) return `🤝 *Empate!* Nós dois escolhemos *${bot}*.`;
        if (
            (user === 'pedra' && bot === 'tesoura') ||
            (user === 'papel' && bot === 'pedra') ||
            (user === 'tesoura' && bot === 'papel')
        ) {
            return `🎉 *Você venceu!* Você escolheu *${user}* e eu escolhi *${bot}*.`;
        }
        return `😈 *Eu venci!* Você escolheu *${user}* e eu escolhi *${bot}*.`;
    },

    caraOuCoroa: (escolha, prefixo) => {
        const opcoes = ['cara', 'coroa'];
        if (!escolha || !opcoes.includes(escolha.toLowerCase())) {
            return `❌ Use: *${prefixo}caraoucoroa cara* ou *coroa*.`;
        }
        const resultado = opcoes[Math.floor(Math.random() * opcoes.length)];
        const ganhou = escolha.toLowerCase() === resultado;
        return `🪙 Caiu *${resultado.toUpperCase()}*!\n${ganhou ? '🎉 Você acertou!' : '❌ Você errou!'}`;
    },

    dado: () => {
        const numero = Math.floor(Math.random() * 6) + 1;
        return `🎲 O dado rolou e caiu no número: *${numero}*!`;
    },

    chance: (pergunta, prefixo) => {
        if (!pergunta) return `❌ Escreva algo! Ex: *${prefixo}chance de eu ficar rico*`;
        const porcentagem = Math.floor(Math.random() * 101);
        return `📊 A chance de *${pergunta}* é de *${porcentagem}%*!`;
    },

    cassino: () => {
        const frutas = ['🍎', '🍋', '🍇', '🍒', '💎'];
        const r1 = frutas[Math.floor(Math.random() * frutas.length)];
        const r2 = frutas[Math.floor(Math.random() * frutas.length)];
        const r3 = frutas[Math.floor(Math.random() * frutas.length)];

        const vitoria = (r1 === r2 && r2 === r3);
        return `🎰 *CASSINO* 🎰\n\n[ ${r1} | ${r2} | ${r3} ]\n\n${vitoria ? '🎉 JACKPOT! Você ganhou!' : '💸 Não foi dessa vez, tente novamente!'}`;
    }
};
