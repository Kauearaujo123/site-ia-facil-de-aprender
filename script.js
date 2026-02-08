// ---------- Modo claro/escuro ----------
const btnModo = document.getElementById("btnModo");
let light = false;

btnModo?.addEventListener("click", () => {
  light = !light;
  if (light) {
    document.documentElement.style.setProperty("--bg", "#f7f8fb");
    document.documentElement.style.setProperty("--card", "#ffffff");
    document.documentElement.style.setProperty("--text", "#0b0f14");
    document.documentElement.style.setProperty("--muted", "#4a5568");
    document.documentElement.style.setProperty("--line", "rgba(0,0,0,.10)");
  } else {
    document.documentElement.style.setProperty("--bg", "#0b0f14");
    document.documentElement.style.setProperty("--card", "#111826");
    document.documentElement.style.setProperty("--text", "#e9eef7");
    document.documentElement.style.setProperty("--muted", "#a9b4c7");
    document.documentElement.style.setProperty("--line", "rgba(255,255,255,.10)");
  }
});

// ---------- Accordion ----------
document.querySelectorAll(".acc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.target;
    const panel = document.getElementById(id);
    const isOpen = panel.style.display === "block";
    panel.style.display = isOpen ? "none" : "block";
  });
});

// ---------- Exemplos ----------
const exampleBox = document.getElementById("exampleBox");

const examples = {
  texto: `Exemplo de pedido:\n"Escreva uma legenda curta para Instagram sobre promoção de tênis, tom divertido, com 3 hashtags."`,
  estudo: `Exemplo de pedido:\n"Explique fotossíntese como se eu tivesse 12 anos e depois faça 5 perguntas de revisão."`,
  imagem: `Exemplo de pedido:\n"Crie um prompt para imagem: um gato astronauta em estilo desenho animado, fundo espacial, cores vibrantes."`,
  planejar: `Exemplo de pedido:\n"Monte uma rotina de estudos de 30 minutos por dia para aprender inglês, com tarefas práticas."`,
  negocio: `Exemplo de pedido:\n"Me dê 10 ideias de negócio simples para começar com pouco dinheiro, focado em internet."`,
};

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.example;
    exampleBox.innerHTML = `<pre>${examples[key]}</pre>`;
  });
});

// ---------- Glossário ----------
const glossTerms = [
  { term: "IA (Inteligência Artificial)", desc: "Tecnologia que aprende padrões e ajuda a gerar respostas/decisões a partir de dados." },
  { term: "Chatbot", desc: "Um programa que conversa com você (por texto ou voz)." },
  { term: "Modelo", desc: "O “cérebro” treinado com muitos exemplos (textos/imagens) para gerar respostas." },
  { term: "Prompt", desc: "O que você escreve/pede para a IA. Quanto mais claro, melhor." },
  { term: "Alucinação", desc: "Quando a IA inventa algo com cara de verdade. Por isso, é bom conferir." },
  { term: "Dados pessoais", desc: "Informações como CPF, senhas e endereço — evite colocar em ferramentas de IA." },
];

const glossList = document.getElementById("glossList");
const glossSearch = document.getElementById("glossSearch");
const btnLimpar = document.getElementById("btnLimpar");

function renderGloss(filter = "") {
  const f = filter.trim().toLowerCase();
  const items = glossTerms.filter((g) => g.term.toLowerCase().includes(f) || g.desc.toLowerCase().includes(f));

  glossList.innerHTML = items.map((g) => `
    <div class="card" style="margin-top:10px;">
      <b>${g.term}</b>
      <p style="margin:6px 0 0; color: var(--muted);">${g.desc}</p>
    </div>
  `).join("");

  if (items.length === 0) glossList.innerHTML = `<p style="color:var(--muted)">Nada encontrado.</p>`;
}

renderGloss();

glossSearch?.addEventListener("input", (e) => renderGloss(e.target.value));
btnLimpar?.addEventListener("click", () => {
  glossSearch.value = "";
  renderGloss("");
});

// ---------- Gerador de Prompts ----------
const btnGerar = document.getElementById("btnGerar");
const promptOut = document.getElementById("promptOut");
const btnCopiar = document.getElementById("btnCopiar");
const copyOk = document.getElementById("copyOk");

function buildPrompt(tipo, tema, tom, tamanho) {
  const tamanhoMap = {
    curto: "bem curto (até 80 palavras)",
    medio: "médio (120 a 180 palavras)",
    longo: "mais completo (250+ palavras)",
  };

  const tomMap = {
    simples: "linguagem bem simples, como para iniciantes",
    divertido: "tom divertido e leve",
    profissional: "tom profissional e direto",
    motivacional: "tom motivacional e positivo",
  };

  const base = `Tema: ${tema || "NÃO INFORMADO"}\nTom: ${tomMap[tom]}\nTamanho: ${tamanhoMap[tamanho]}\n`;

  const templates = {
    post: `${base}\nCrie um post para Instagram com:\n- 1 frase de gancho\n- 3 pontos em lista\n- 1 chamada para ação\n- 3 hashtags no final\nEvite termos difíceis.`,
    curriculo: `${base}\nMelhore meu currículo.\nPeça as informações que faltarem em formato de perguntas curtas.\nDepois, gere uma versão final organizada com:\nResumo, Habilidades, Projetos, Formação.`,
    estudo: `${base}\nExplique o assunto passo a passo.\nDepois faça:\n- 5 perguntas de revisão\n- 1 exemplo do dia a dia\n- 1 resumo de 3 linhas.`,
    roteiro: `${base}\nCrie um roteiro de vídeo curto (30-45s) com:\n- gancho nos 3 primeiros segundos\n- linguagem simples\n- final com chamada para ação.\nInclua falas e cenas (bem rápidas).`,
    ideias: `${base}\nMe dê 10 ideias práticas.\nPara cada uma, diga:\n- como começar\n- custo baixo/alto\n- como divulgar na internet.`,
  };

  return templates[tipo] || templates.post;
}

btnGerar?.addEventListener("click", () => {
  const tipo = document.getElementById("tipo").value;
  const tema = document.getElementById("tema").value;
  const tom = document.getElementById("tom").value;
  const tamanho = document.getElementById("tamanho").value;

  if (!tema.trim()) {
    promptOut.textContent = "Escreva um tema/assunto ali em cima 👆 (ex: 'achados da Shopee').";
    return;
  }

  promptOut.textContent = buildPrompt(tipo, tema, tom, tamanho);
  copyOk.textContent = "";
});

btnCopiar?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptOut.textContent);
    copyOk.textContent = "Copiado ✅";
    setTimeout(() => (copyOk.textContent = ""), 1200);
  } catch {
    copyOk.textContent = "Não deu pra copiar 😕";
  }
});

// ---------- Quiz ----------
const quizBox = document.getElementById("quizBox");
const btnVerResultado = document.getElementById("btnVerResultado");
const quizResult = document.getElementById("quizResult");

const quiz = [
  {
    q: "IA sempre acerta?",
    options: ["Sim, sempre", "Não, pode errar"],
    correct: 1,
  },
  {
    q: "O que é um prompt?",
    options: ["A pergunta/pedido que você escreve", "Um tipo de computador"],
    correct: 0,
  },
  {
    q: "É uma boa ideia colocar senha/CPF na IA?",
    options: ["Sim", "Não"],
    correct: 1,
  },
];

function renderQuiz() {
  quizBox.innerHTML = quiz.map((item, idx) => `
    <div class="card" style="margin-top:12px;">
      <b>${idx + 1}) ${item.q}</b>
      <div style="margin-top:10px; display:flex; flex-direction:column; gap:8px;">
        ${item.options.map((opt, o) => `
          <label style="display:flex; gap:10px; align-items:center; color:var(--muted);">
            <input type="radio" name="q${idx}" value="${o}" />
            ${opt}
          </label>
        `).join("")}
      </div>
    </div>
  `).join("");
}
renderQuiz();

btnVerResultado?.addEventListener("click", () => {
  let score = 0;
  const total = quiz.length;

  quiz.forEach((item, idx) => {
    const marked = document.querySelector(`input[name="q${idx}"]:checked`);
    if (marked && Number(marked.value) === item.correct) score++;
  });

  quizResult.innerHTML = `<pre>Você acertou ${score} de ${total} ✅\n\nDica: se errou algo, volte no "Glossário" e nos "Exemplos" e tente de novo.</pre>`;
});
