// Painel de configurações compartilhado: página inicial (index) e tela da IA.
// Os textos de segurança e políticas vêm do js/conteudo.js.
// Na tela da IA o <body> tem data-perfil="sim", e então aparece a parte "Conta".

(function () {
  const $ = (id) => document.getElementById(id);
  // CONTEUDO é declarado com const no conteudo.js (carregado antes deste arquivo)
  const C = typeof CONTEUDO !== "undefined" ? CONTEUDO : {};
  const comPerfil = document.body.dataset.perfil === "sim";
  const seguranca = C.seguranca || [];
  const politicas = C.politicas || {};

  const esc = (texto) =>
    String(texto ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONE = {
    perfil: '<svg class="config-icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    tema: '<svg class="config-icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    seguranca: '<svg class="config-icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    documento: '<svg class="config-icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
  };

  const blocoConta = comPerfil
    ? `
        <h3 class="config-titulo">Conta</h3>
        <button class="config-card" id="abrirPerfil" type="button">
          ${ICONE.perfil}
          <span>
            <strong>Meu perfil</strong>
            <small>Edite suas informações pessoais</small>
          </span>
        </button>`
    : "";

  const blocoPerfil = comPerfil
    ? `
      <form id="configPerfil" class="form-consulta" hidden>
        <label class="campo">Nome
          <input id="perfilNome" type="text" maxlength="80" required autocomplete="name">
        </label>
        <label class="campo">E-mail
          <input id="perfilEmail" type="email" disabled>
        </label>
        <label class="campo">Idade da criança (padrão)
          <select id="perfilFaixa">
            <option value="4-6">4 a 6 anos</option>
            <option value="7-9">7 a 9 anos</option>
            <option value="10-12">10 a 12 anos</option>
          </select>
        </label>
        <p class="status" id="perfilStatus" role="status"></p>
        <button class="btn-primary" id="salvarPerfil" type="submit">Salvar alterações</button>
      </form>`
    : "";

  const itensSeguranca = seguranca
    .map(
      (item) => `
        <div class="config-card config-info">
          ${ICONE.seguranca}
          <span>
            <strong>${esc(item.titulo)}</strong>
            <small>${esc(item.texto)}</small>
          </span>
        </div>`
    )
    .join("");

  const botoesPoliticas = ["privacidade", "termos"]
    .map(
      (chave) => `
        <button class="config-card" type="button" data-politica="${chave}">
          ${ICONE.documento}
          <span>
            <strong>${esc(politicas[chave]?.titulo)}</strong>
            <small>Leia o texto completo</small>
          </span>
        </button>`
    )
    .join("");

  const painel = document.createElement("div");
  painel.className = "config";
  painel.id = "painelConfig";
  painel.setAttribute("role", "dialog");
  painel.setAttribute("aria-modal", "true");
  painel.setAttribute("aria-labelledby", "tituloConfig");
  painel.hidden = true;
  painel.innerHTML = `
    <div class="config-topo">
      <button class="config-voltar" id="voltarConfig" type="button" aria-label="Voltar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
      </button>
      <h2 id="tituloConfig">Configurações</h2>
      <p id="subtituloConfig">Personalize sua experiência</p>
    </div>

    <div class="config-corpo">
      <div id="configPrincipal">${blocoConta}

        <h3 class="config-titulo">Preferências</h3>
        <div class="config-card">
          ${ICONE.tema}
          <span>
            <strong>Tema do aplicativo</strong>
            <small id="temaTexto">Tema claro ativado</small>
          </span>
          <button class="tema-switch" id="temaSwitch" type="button" role="switch" aria-checked="false" aria-label="Ativar tema escuro">
            <span class="tema-polegar"></span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          </button>
        </div>

        <h3 class="config-titulo">Segurança e privacidade</h3>
        ${itensSeguranca}
        ${botoesPoliticas}
      </div>

      <div id="configTexto" hidden>
        <p class="config-texto" id="textoPolitica"></p>
      </div>
      ${blocoPerfil}
    </div>`;

  let overlay = $("overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "overlay";
    overlay.hidden = true;
    document.body.append(overlay);
  }
  document.body.append(painel);

  const TITULOS = {
    principal: ["Configurações", "Personalize sua experiência"],
    perfil: ["Meu perfil", "Edite suas informações pessoais"],
  };

  let tela = "principal";
  let politicaAberta = { titulo: "", texto: "" };

  function mostrarTela(nova) {
    tela = nova;
    $("configPrincipal").hidden = nova !== "principal";
    $("configTexto").hidden = nova !== "texto";
    if ($("configPerfil")) $("configPerfil").hidden = nova !== "perfil";
    if ($("perfilStatus")) $("perfilStatus").textContent = "";

    if (nova === "texto") {
      $("tituloConfig").textContent = politicaAberta.titulo;
      $("subtituloConfig").textContent = "Leia o texto completo";
    } else {
      $("tituloConfig").textContent = TITULOS[nova][0];
      $("subtituloConfig").textContent = TITULOS[nova][1];
    }
  }

  function atualizarTema() {
    const escuro = document.documentElement.dataset.tema === "escuro";
    $("temaSwitch").setAttribute("aria-checked", String(escuro));
    $("temaTexto").textContent = escuro ? "Tema escuro ativado" : "Tema claro ativado";
  }

  function atualizarOverlay() {
    const outroAberto = document.querySelector("#sidebar.aberta, .modal:not([hidden])");
    overlay.hidden = painel.hidden && !outroAberto;
  }

  function abrir() {
    mostrarTela("principal");
    atualizarTema();
    painel.hidden = false;
    atualizarOverlay();
  }

  function fechar() {
    painel.hidden = true;
    atualizarOverlay();
  }

  $("voltarConfig").addEventListener("click", () => (tela === "principal" ? fechar() : mostrarTela("principal")));

  $("temaSwitch").addEventListener("click", () => {
    definirTema(document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro");
    atualizarTema();
  });

  painel.querySelectorAll("[data-politica]").forEach((botao) => {
    botao.addEventListener("click", () => {
      politicaAberta = politicas[botao.dataset.politica] || { titulo: "", texto: "" };
      $("textoPolitica").textContent = politicaAberta.texto || "";
      mostrarTela("texto");
    });
  });

  if (comPerfil) {
    $("abrirPerfil").addEventListener("click", () => mostrarTela("perfil"));
  }

  overlay.addEventListener("click", fechar);

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !painel.hidden) fechar();
  });

  window.Configuracoes = { abrir, fechar };
})();