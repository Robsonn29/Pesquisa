const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const textoResultado = document.querySelector(".texto-resultado");
const perguntas = [
  {
    enunciado: "Qual destes jogadores você escolheria para montar um time?",
    alternativas: [
      {
        texto: "Cristiano Ronaldo",
        afirmacao: "Você valoriza dedicação, força e finalização. "
      },
      {
        texto: "Lionel Messi",
        afirmacao: "Você prefere um jogador habilidoso e criativo. "
      }
    ]
  },
  {
    enunciado: "Qual posição você mais gosta de jogar futebol?",
    alternativas: [
      {
        texto: "Atacante",
        afirmacao: "Você gosta de marcar gols e decidir partidas. "
      },
      {
        texto: "Goleiro",
        afirmacao: "Você prefere defender seu time nos momentos decisivos. "
      }
    ]
  },
  {
    enunciado: "Em uma final de campeonato, seu time está empatando. O que você faria?",
    alternativas: [
      {
        texto: "Atacaria até conseguir o gol da vitória.",
        afirmacao: "Você tem um estilo ofensivo e corajoso. "
      },
      {
        texto: "Esperaria o momento certo para contra-atacar.",
        afirmacao: "Você prefere jogar com estratégia e inteligência. "
      }
    ]
  },
  {
    enunciado: "Qual título você gostaria mais de conquistar?",
    alternativas: [
      {
        texto: "Copa do Mundo",
        afirmacao: "Seu sonho é conquistar o maior torneio de seleções. "
      },
      {
        texto: "Liga dos Campeões",
        afirmacao: "Você sonha em vencer o maior campeonato de clubes da Europa. "
      }
    ]
  },
  {
    enunciado: "Qual qualidade é mais importante em um jogador?",
    alternativas: [
      {
        texto: "Velocidade",
        afirmacao: "Você acredita que rapidez faz toda a diferença em campo. "
      },
      {
        texto: "Inteligência tática",
        afirmacao: "Você acredita que saber ler o jogo é a chave da vitória. "
      }
    ]
  }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostraResultado();
    return;
  }

  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  caixaAlternativas.innerHTML = "";

  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;

    botaoAlternativas.addEventListener("click", function () {
      historiaFinal += alternativa.afirmacao;
      atual++;
      mostraPergunta();
    });

    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function mostraResultado() {
  caixaPerguntas.textContent = "Seu perfil no futebol:";
  caixaAlternativas.innerHTML = "";
  textoResultado.textContent = historiaFinal;
}

mostraPergunta();