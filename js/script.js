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

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", fecharMenu);
});

// Com login: botão "Minha conta" e convite para o atendimento; sem login: convite para entrar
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

// Botão de configurações (painel compartilhado, em js/config.js)
document.getElementById("abrirConfig").addEventListener("click", () => Configuracoes.abrir());

// Cabeçalho com sombra ao rolar
document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");

function atualizarCabecalho() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", atualizarCabecalho, { passive: true });
atualizarCabecalho();

// Animação de entrada: ao rolar, cada seção aparece em ordem, de cima para baixo.
// Cada elemento anima uma única vez; depois a classe é removida para não atrapalhar o hover.
const seletoresAnim = [
  "h1",
  "h2",
  "h3",
  ".eyebrow",
  ".lead",
  "p",
  ".btn",
  ".vagas",
  ".confianca li",
  ".selo",
  ".dor",
  ".card-metodo",
  ".lock-card",
  ".depoimento",
  ".faq-item",
  "address",
  ".mapa",
  ".foto-katia",
  ".cta-actions",
  ".contato-email",
].join(", ");

const main = document.querySelector("main");
const todos = Array.from(main.querySelectorAll(seletoresAnim));

// Ignora elementos que já estão dentro de outro item animado (ex.: o <p> dentro de um .dor)
const elementos = todos.filter((el) => !el.parentElement.closest(seletoresAnim));

// Ordem dentro de cada seção: atraso crescente, com teto para não demorar
const contadorPorSecao = new Map();

elementos.forEach((el) => {
  const secao = el.closest("section") || main;
  const n = contadorPorSecao.get(secao) || 0;
  contadorPorSecao.set(secao, n + 1);

  const atraso = Math.min(n * 0.12, 0.9);
  el.style.setProperty("--atraso", atraso + "s");
  el.classList.add("anim");
});

const observadorAnim = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;

      const el = entrada.target;
      const atraso = parseFloat(el.style.getPropertyValue("--atraso")) || 0;

      el.classList.add("anim-in");
      observadorAnim.unobserve(el);

      setTimeout(() => {
        el.classList.remove("anim", "anim-in");
        el.style.removeProperty("--atraso");
      }, (atraso + 0.8) * 1000);
    });
  },
  { threshold: 0, rootMargin: "0px 0px 15% 0px" }
);

elementos.forEach((el) => observadorAnim.observe(el));