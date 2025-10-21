const tabuleiro = document.getElementById("tabuleiro");
const vidasTexto = document.getElementById("vidas");
const nivelTexto = document.getElementById("nivel");
const mensagem = document.getElementById("mensagem");

const imagens = [
  "img/abobora.jpeg",
  "img/aranha.jpeg",
  "img/chapeu.jpeg",
  "img/cogumelo.jpeg",
  "img/dente.jpeg",
  "img/fantasma.jpeg"
];
const verso = "img/carta_verso.png";

let nivel = 1;
let vidas = 5;
let primeiraCarta = null;
let bloqueio = false;

iniciarNivel();

function iniciarNivel() {
  tabuleiro.innerHTML = "";
  vidas = 5;
  vidasTexto.textContent = vidas;
  nivelTexto.textContent = nivel;

  const cartasNivel = imagens.slice(0, nivel);
  const cartasJogo = [...cartasNivel, ...cartasNivel].sort(() => 0.5 - Math.random());

  cartasJogo.forEach(imagem => {
    const carta = document.createElement("div");
    carta.classList.add("memory-card");
    carta.innerHTML = `
      <img src="${verso}" class="back-face">
      <img src="${imagem}" class="front-face">
    `;
    carta.addEventListener("click", () => virarCarta(carta, imagem));
    tabuleiro.appendChild(carta);
  });
}

function virarCarta(carta, imagem) {
  if (bloqueio || carta.classList.contains("virada")) return;

  const frente = carta.querySelector(".front-face");
  const versoImg = carta.querySelector(".back-face");

  versoImg.style.display = "none";
  frente.style.display = "block";

  carta.classList.add("virada");

  if (!primeiraCarta) {
    primeiraCarta = { carta, imagem };
    return;
  }

  if (primeiraCarta.imagem === imagem) {
    primeiraCarta = null;
    if (document.querySelectorAll(".memory-card:not(.virada)").length === 0) {
      setTimeout(avancarNivel, 1000);
    }
  } else {
    bloqueio = true;
    vidas--;
    vidasTexto.textContent = vidas;
    setTimeout(() => {
      versoImg.style.display = "block";
      frente.style.display = "none";

      const frentePrimeira = primeiraCarta.carta.querySelector(".front-face");
      const versoPrimeira = primeiraCarta.carta.querySelector(".back-face");
      frentePrimeira.style.display = "none";
      versoPrimeira.style.display = "block";

      carta.classList.remove("virada");
      primeiraCarta.carta.classList.remove("virada");
      primeiraCarta = null;
      bloqueio = false;

      if (vidas <= 0) gameOver();
    }, 1000);
  }
}

function avancarNivel() {
  if (nivel < imagens.length) {
    nivel++;
    mostrarMensagem(`🎉 Parabéns! Você passou para a fase ${nivel}!`);
    iniciarNivel();
  } else {
    mostrarMensagem("🏆 Parabéns! Você concluiu todos os níveis!");
    nivel = 1;
    iniciarNivel();
  }
}

function gameOver() {
  mostrarMensagem("💀 Suas vidas acabaram! Tente novamente!");
  iniciarNivel(); // mantém o nível atual
}


function mostrarMensagem(texto) {
  mensagem.textContent = texto;
  setTimeout(() => {
    mensagem.textContent = "";
  }, 3000);
}