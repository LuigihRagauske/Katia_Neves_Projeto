// ===== Conteúdo do site: edite apenas este arquivo =====
// Troque os textos entre aspas. Campos vazios ("") ou listas vazias ([])
// deixam o item oculto, então nada aparece com texto de exemplo.

const CONTEUDO = {
  // Número do WhatsApp com DDI e DDD, só números. Ex.: "5511999999999"
  whatsapp: "5511991425558",
  whatsappMensagem: "Olá, Kátia! Vim pelo site e gostaria de conversar.",

  email: "ka.psico96@gmail.com",

  // Ex.: 3. Use null para não mostrar a faixa de vagas.
  vagasRestantes: null,

  // Depoimentos com autorização de quem escreveu.
  // Ex.: { texto: "Minha filha voltou a gostar de ler.", autor: "Mãe da Helena, 9 anos" }
  depoimentos: [],

  // Segurança e privacidade (aparecem no painel de configurações, no index e na IA)
  seguranca: [
    { titulo: "Sem gravação da sessão", texto: "As conversas acontecem ao vivo e não são gravadas." },
    { titulo: "Proteção dos dados", texto: "Informações tratadas com padrões rigorosos de segurança." },
    { titulo: "Conformidade com a LGPD", texto: "Inclui o cuidado específico com dados de crianças e adolescentes." },
    { titulo: "Privacidade", texto: "Ambiente reservado entre a família e a profissional." }
  ],

  // Políticas: o texto completo aparece dentro do painel. Troque pelo texto oficial.
  politicas: {
    privacidade: { titulo: "Política de Privacidade", texto: "Texto em elaboração. Em breve esta política estará disponível aqui." },
    termos: { titulo: "Termos de Uso", texto: "Texto em elaboração. Em breve os termos estarão disponíveis aqui." }
  },

  faq: [
    {
      pergunta: "Como funciona o atendimento?",
      resposta: "Você conversa com a assistente virtual da Kátia, que oferece orientações educativas gerais com o método ACOA. Para uma avaliação individual, é possível marcar uma consulta."
    },
    {
      pergunta: "Para quais idades é indicado?",
      resposta: "O trabalho é voltado para crianças de 4 a 12 anos, com orientação também para famílias e professores."
    },
    {
      pergunta: "As orientações substituem uma avaliação?",
      resposta: "Não. O conteúdo é educativo e não substitui avaliação profissional. Quando for necessário, a Kátia indica o apoio mais adequado."
    },
    {
      pergunta: "Preciso criar conta para usar?",
      resposta: "Sim. O acesso ao atendimento é feito com uma conta pessoal, para proteger as informações da família."
    },
    {
      pergunta: "Meus dados estão seguros?",
      resposta: "As informações são tratadas com sigilo e cuidado, em respeito à LGPD."
    }
  ]
};

(function renderizarConteudo() {
  // Só roda na página inicial (a tela da IA usa apenas seguranca e politicas)
  if (!document.getElementById("listaFaq")) return;

  const $ = (id) => document.getElementById(id);

  // WhatsApp (botão flutuante e botão da seção final)
  if (CONTEUDO.whatsapp) {
    const link = `https://wa.me/${CONTEUDO.whatsapp}?text=${encodeURIComponent(CONTEUDO.whatsappMensagem)}`;

    ["whatsappFlutuante", "linkWhatsapp"].forEach((id) => {
      $(id).href = link;
      $(id).hidden = false;
    });
  }

  // E-mail de contato
  $("emailContato").href = `mailto:${CONTEUDO.email}`;
  $("emailContato").textContent = CONTEUDO.email;

  // Faixa de vagas (gatilho de escassez, use só se for verdade)
  if (Number.isInteger(CONTEUDO.vagasRestantes)) {
    const faixa = $("faixaVagas");
    faixa.textContent = `Restam ${CONTEUDO.vagasRestantes} vagas na agenda`;
    faixa.hidden = false;
  }

  // Depoimentos
  if (CONTEUDO.depoimentos.length) {
    const lista = $("listaDepoimentos");

    CONTEUDO.depoimentos.forEach((d) => {
      const figura = document.createElement("figure");
      figura.className = "depoimento";

      const texto = document.createElement("blockquote");
      texto.textContent = `“${d.texto}”`;

      const autor = document.createElement("figcaption");
      autor.textContent = d.autor;

      figura.append(texto, autor);
      lista.append(figura);
    });

    $("depoimentos").hidden = false;
  }

  // Perguntas frequentes (acordeão: só um aberto por vez)
  const faq = $("listaFaq");

  CONTEUDO.faq.forEach((item) => {
    const card = document.createElement("div");
    card.className = "faq-item";

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "faq-pergunta";
    botao.textContent = item.pergunta;
    botao.setAttribute("aria-expanded", "false");

    const corpo = document.createElement("div");
    corpo.className = "faq-corpo";

    const texto = document.createElement("div");
    texto.className = "faq-texto";

    const resposta = document.createElement("p");
    resposta.textContent = item.resposta;

    texto.append(resposta);
    corpo.append(texto);
    card.append(botao, corpo);
    faq.append(card);

    botao.addEventListener("click", () => {
      const abrir = !card.classList.contains("aberto");

      faq.querySelectorAll(".faq-item.aberto").forEach((outro) => {
        outro.classList.remove("aberto");
        outro.querySelector(".faq-pergunta").setAttribute("aria-expanded", "false");
      });

      if (abrir) {
        card.classList.add("aberto");
        botao.setAttribute("aria-expanded", "true");
      }
    });
  });
})();