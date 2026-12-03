// Aplica o tema salvo antes da tela aparecer (evita piscar).
// Carregue este arquivo no <head> de todas as telas.
(function () {
  const CHAVE_TEMA = "kn_tema";

  function lerTema() {
    try {
      return localStorage.getItem(CHAVE_TEMA) === "escuro" ? "escuro" : "claro";
    } catch {
      return "claro";
    }
  }

  window.definirTema = function (tema) {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem(CHAVE_TEMA, tema);
    } catch {
      // sem armazenamento, o tema vale só nesta visita
    }
  };

  document.documentElement.dataset.tema = lerTema();
})();