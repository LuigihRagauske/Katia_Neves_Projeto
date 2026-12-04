// Menu recolhido no celular
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function fecharMenu() {
  menu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const aberto = menuToggle.getAttribute("aria-expanded") === "true";

  if (aberto) {
    fecharMenu();
  } else {
    menu.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");
  }
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));

// Com login: "Minha conta" e convite para o atendimento; sem login: convite para entrar
const lockCard = document.getElementById("lockCard");
const ctaCard = document.getElementById("ctaCard");

function atualizarAcesso(sessao) {
  const logado = Boolean(sessao);

  document.getElementById("linkEntrar").hidden = logado;
  document.getElementById("linkCriar").hidden = logado;
  document.getElementById("linkMinhaConta").hidden = !logado;
  lockCard.hidden = logado;
  ctaCard.hidden = !logado;
  document.getElementById("linkConversar").href = logado ? "atendimento.html" : "login.html";
}

sb.auth.getSession().then(({ data }) => atualizarAcesso(data.session));
sb.auth.onAuthStateChange((_evento, sessao) => atualizarAcesso(sessao));

document.getElementById("abrirConfig").addEventListener("click", () => Configuracoes.abrir());

// Revelação suave: cada bloco anima uma única vez, ao entrar na tela
const observadorReveal = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("in");
      observadorReveal.unobserve(entrada.target);
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observadorReveal.observe(el));

// Cabeçalho com sombra ao rolar
const header = document.querySelector(".site-header");

function atualizarCabecalho() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", atualizarCabecalho, { passive: true });
atualizarCabecalho();