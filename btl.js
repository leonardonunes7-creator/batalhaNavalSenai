

const TAMANHO = 5;
const NAVIOS = 3;
let tirosRestantes = 10;


function criarTabuleiro() {
    const tabuleiro = [];
    for (let i = 0; i < TAMANHO; i++) {
        tabuleiro[i] = [];
        for (let j = 0; j < TAMANHO; j++) {
            tabuleiro[i][j] = false; 
        }
    }
    return tabuleiro;
}


function posicionarNavios(tabuleiro) {
    let naviosColocados = 0;
    while (naviosColocados < NAVIOS) {
        const linha = Math.floor(Math.random() * TAMANHO);
        const coluna = Math.floor(Math.random() * TAMANHO);
        if (!tabuleiro[linha][coluna]) {
            tabuleiro[linha][coluna] = true; 
            naviosColocados++;
        }
    }
}


function verificarDerrota(tabuleiro) {
    for (let i = 0; i < TAMANHO; i++) {
        for (let j = 0; j < TAMANHO; j++) {
            if (tabuleiro[i][j] === true) {
                return false; 
            }
        }
    }
    return true; 
}


function jogadaJogador(tabuleiroMaquina) {
    let linha = parseInt(prompt("Digite a linha (0 a 4):"));
    let coluna = parseInt(prompt("Digite a coluna (0 a 4):"));

    if (isNaN(linha) || isNaN(coluna) || linha < 0 || linha >= TAMANHO || coluna < 0 || coluna >= TAMANHO) {
        console.log("Coordenadas inválidas. Perdeu a vez!");
        return;
    }

    if (tabuleiroMaquina[linha][coluna] === true) {
        console.log("🎯 Você acertou um navio!");
        tabuleiroMaquina[linha][coluna] = null; 
    } else {
        console.log("💦 Tiro na água!");
    }
}


function jogadaMaquina(tabuleiroJogador) {
    let linha, coluna;
    do {
        linha = Math.floor(Math.random() * TAMANHO);
        coluna = Math.floor(Math.random() * TAMANHO);
    } while (tabuleiroJogador[linha][coluna] === null); 

    console.log(`🤖 Máquina atirou em [${linha}, ${coluna}]`);

    if (tabuleiroJogador[linha][coluna] === true) {
        console.log("🔥 A máquina acertou seu navio!");
        tabuleiroJogador[linha][coluna] = null;
    } else {
        console.log("💧 A máquina errou!");
    }
}


let tabuleiroJogador = criarTabuleiro();
let tabuleiroMaquina = criarTabuleiro();

posicionarNavios(tabuleiroJogador);
posicionarNavios(tabuleiroMaquina);

console.log("=== BATALHA NAVAL INICIADA ===");
console.log("Você tem 10 tiros. Boa sorte!");


while (tirosRestantes > 0) {
    console.log(`\nTiros restantes: ${tirosRestantes}`);
    
    jogadaJogador(tabuleiroMaquina);
    if (verificarDerrota(tabuleiroMaquina)) {
        console.log("🏆 Parabéns! Você venceu! Todos os navios inimigos foram afundados.");
        break;
    }

    jogadaMaquina(tabuleiroJogador);
    if (verificarDerrota(tabuleiroJogador)) {
        console.log("Você perdeu! A máquina afundou todos os seus navios.");
        break;
    }

    tirosRestantes--;
}

if (!verificarDerrota(tabuleiroMaquina) && !verificarDerrota(tabuleiroJogador)) {
    console.log("Fim do jogo! Você ficou sem tiros. A máquina venceu.");
}
