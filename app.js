const pages = ["inicio", "verificar", "familia", "emergencia", "aprender"];
const toast = (message) => {
  const el = document.getElementById("toast");
  el.textContent = message; el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};
function showPage(name) {
  if (!pages.includes(name)) return;
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === `page-${name}`));
  document.querySelectorAll(".nav-item").forEach(b => {
    const active = b.dataset.page === name;
    b.classList.toggle("active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  document.getElementById(`heading-${name}`).focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
document.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", event => {
  event.preventDefault();
  showPage(b.dataset.page);
}));
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.go)));

const input = document.getElementById("contentInput");
const result = document.getElementById("analysisResult");
const count = document.getElementById("charCount");
input.addEventListener("input", () => { count.textContent = `${input.value.length} caracteres`; result.classList.add("hidden") });
document.getElementById("clearBtn").addEventListener("click", () => { input.value = ""; count.textContent = "0 caracteres"; result.classList.add("hidden"); input.focus() });

class AnaliseConteudo {
  constructor(textoAnalisado) {
    this.textoAnalisado = textoAnalisado;
    this.riscoDetectado = false;
  }

  analisar() {
    const text = this.textoAnalisado.toLowerCase();
    const patterns = [
      ["urgência ou pressão", /urgente|imediatamente|agora|última chance|bloquead[ao]|prazo de hoje|24 horas/],
      ["pedido de dinheiro ou Pix", /pix|transfer[êe]ncia|dep[oó]sito|pagamento|chave.{0,8}pix|envie.{0,12}dinheiro/],
      ["familiar com número novo", /troquei de n[uú]mero|n[uú]mero novo|sou eu.{0,20}(celular|telefone)|meu celular.{0,15}(quebrou|perdi)/],
      ["pedido de senha ou código", /senha|c[oó]digo de verifica[cç][ãa]o|token|c[oó]digo.{0,10}(sms|whatsapp)/],
      ["ameaça ou prêmio inesperado", /pr[eê]mio|ganhou|sorteio|multa|sua conta.{0,15}(bloqueada|suspensa)|clique aqui/],
      ["link ou endereço web", /https?:\/\/|www\./]
    ];
    const hits = patterns.filter(([, pattern]) => pattern.test(text)).map(([label]) => label);
    this.riscoDetectado = hits.length > 0;

    if (hits.length >= 3 || (hits.includes("pedido de dinheiro ou Pix") && hits.includes("familiar com número novo"))) {
      return {
        level: "danger",
        title: "Alto risco: possível tentativa de golpe",
        subtitle: "Vários sinais comuns em fraudes.",
        hits
      };
    }

    if (hits.length === 0) {
      return {
        level: "safe",
        title: "Nenhum sinal óbvio encontrado",
        subtitle: "Isso não confirma que o conteúdo seja seguro.",
        hits
      };
    }

    return {
      level: "attention",
      title: "Atenção: confira antes de agir",
      subtitle: "Há sinais que merecem verificação.",
      hits
    };
  }

  gerarChecklist() {
    return new ChecklistRecuperacao("Ações imediatas", [
      new EtapaChecklist("Não clique nem faça pagamentos."),
      new EtapaChecklist("Confirme por um canal oficial e independente."),
      new EtapaChecklist("Avise seu banco se já enviou dinheiro.")
    ]);
  }
}
document.getElementById("analyzeBtn").addEventListener("click", () => {
  const raw = input.value.trim();
  if (!raw) { toast("Cole uma mensagem ou link para analisar."); input.focus(); return }
  const analise = new AnaliseConteudo(raw);
  const a = analise.analisar();
  const checklistSugerido = analise.riscoDetectado ? analise.gerarChecklist() : null;
  result.className = `analysis-result ${a.level}`;
  const symbol = a.level === "danger" ? "!" : a.level === "safe" ? "✓" : "?";
  const details = a.hits.length ? `<p><b>Sinais:</b></p><ul>${a.hits.map(x => `<li>${x}</li>`).join("")}</ul>` : "<p>As regras locais não encontraram sinais comuns. Ainda pode ser golpe.</p>";
  const checklistDetails = checklistSugerido
    ? `<details class="result-checklist"><summary>${checklistSugerido.titulo}</summary><ul>${checklistSugerido.etapas.map(etapa => `<li>${etapa.descricao}</li>`).join("")}</ul></details>`
    : "";
  result.innerHTML = `<div class="result-head"><span class="result-symbol">${symbol}</span><div><b>${a.title}</b><small>${a.subtitle}</small></div></div>${details}${checklistDetails}<div class="demo-disclaimer">Análise demonstrativa por palavras-chave. Pode errar.</div>`;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("addContact").addEventListener("click", () => {
  const notice = document.getElementById("contactNotice");
  notice.textContent = "Simulação: nenhum contato foi salvo.";
  notice.classList.remove("hidden");
});
document.getElementById("sendAlert").addEventListener("click", () => {
  document.getElementById("alertStatus").textContent = "Prévia exibida. Nenhum aviso enviado.";
  toast("Simulação de alerta concluída.");
});

class EtapaChecklist {
  constructor(descricao, concluida = false) {
    this.descricao = descricao;
    this.concluida = concluida;
  }

  alterarStatus(concluida) {
    this.concluida = concluida;
  }

  estaConcluida() {
    return this.concluida;
  }
}

class ChecklistRecuperacao {
  constructor(titulo, etapas) {
    this.titulo = titulo;
    this.etapas = etapas;
  }

  marcarEtapa(indice, concluida) {
    const etapa = this.etapas[indice];
    if (!etapa) throw new RangeError(`Etapa de checklist inexistente: ${indice}`);
    etapa.alterarStatus(concluida);
  }

  contarConcluidas() {
    return this.etapas.filter(etapa => etapa.estaConcluida()).length;
  }

  obterTotalEtapas() {
    return this.etapas.length;
  }
}

const checks = [...document.querySelectorAll(".check-action input")];
const checklistTitle = document.querySelector("#checklistTitle");
const checklist = new ChecklistRecuperacao(checklistTitle.textContent, checks.map(input =>
  new EtapaChecklist(input.parentElement.querySelector("b").textContent, input.checked)
));

function updateProgress() {
  const completed = checklist.contarConcluidas();
  const total = checklist.obterTotalEtapas();
  document.getElementById("progressLabel").textContent = `${completed} de ${total} concluídas`;
  document.getElementById("progressBar").style.width = `${total ? completed / total * 100 : 0}%`;
}

checks.forEach((input, index) => input.addEventListener("change", () => {
  checklist.marcarEtapa(index, input.checked);
  updateProgress();
}));
