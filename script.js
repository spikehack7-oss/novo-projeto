// Oráculo Visual: carrossel acessível e detalhes de interface.
// Conteúdos ilustrativos: substituir por imagens reais dos PDFs quando disponíveis.
const samples = [
  {mark:"☾",title:"A primeira pergunta",text:"Como formular uma pergunta objetiva para iniciar a leitura?",label:"Guia · Perguntas"},
  {mark:"♥",title:"Os quatro naipes",text:"Conheça as associações simbólicas de copas, ouros, paus e espadas.",label:"Guia · Fundamentos"},
  {mark:"♠",title:"A tiragem de três cartas",text:"Observe a relação entre três posições antes de construir uma síntese.",label:"Guia · Exercício"},
  {mark:"♦",title:"A carta no contexto",text:"O significado de cada carta se relaciona com a pergunta e com as demais cartas.",label:"Dicionário · Consulta"},
  {mark:"♣",title:"O significado dos símbolos",text:"Um material de referência para consultar enquanto você pratica.",label:"Dicionário · Significados"},
  {mark:"✧",title:"Conectando as ideias",text:"Aprenda a reunir os sinais numa interpretação coerente.",label:"Guia · Interpretação"},
  {mark:"✎",title:"Registro de tiragens",text:"Anote sua pergunta, suas observações e o resultado da interpretação.",label:"Caderno · Prática"},
  {mark:"☽",title:"Uma rotina de exercícios",text:"Reserve momentos para praticar e comparar suas anotações.",label:"Caderno · Evolução"},
  {mark:"✦",title:"Quando surgem dúvidas",text:"Conheça caminhos para lidar com cartas aparentemente contraditórias.",label:"Bônus · Dificuldades"},
  {mark:"✴",title:"A próxima etapa",text:"Ideias para organizar uma proposta de atendimento, conteúdo e divulgação.",label:"Bônus · Primeira consulta"}
];
const track = document.getElementById("carousel-track");
const prev = document.getElementById("carousel-prev");
const next = document.getElementById("carousel-next");
const status = document.getElementById("carousel-status");
if (track && prev && next && status) {
  samples.forEach(({mark,title,text,label}) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    const sheet = document.createElement("div");
    sheet.className = "gallery-sheet";
    const eyebrow = document.createElement("small");
    eyebrow.textContent = "ORÁCULO VISUAL";
    const symbol = document.createElement("span");
    symbol.className = "gallery-mark";
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = mark;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const description = document.createElement("p");
    description.textContent = text;
    const labelElement = document.createElement("p");
    labelElement.textContent = label;
    sheet.append(eyebrow, symbol, heading, description);
    card.append(sheet, labelElement);
    track.append(card);
  });
  let activeIndex = 0;
  let pauseUntil = Date.now() + 5000;
  const cards = [...track.children];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const currentCardIndex = () => {
    const scrollX = track.scrollLeft;
    let bestIndex = 0;
    let nearest = Infinity;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - cards[0].offsetLeft - scrollX);
      if (distance < nearest) { nearest = distance; bestIndex = index; }
    });
    return bestIndex;
  };
  const update = () => {
    activeIndex = currentCardIndex();
    status.textContent = (activeIndex + 1) + " de " + cards.length;
    prev.disabled = track.scrollLeft <= 3;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 3;
  };
  const goTo = (index, userInitiated = false) => {
    const targetIndex = clamp(index, 0, cards.length - 1);
    if (userInitiated) pauseUntil = Date.now() + 14000;
    track.scrollTo({
      left: cards[targetIndex].offsetLeft - cards[0].offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
    window.setTimeout(update, 400);
  };
  prev.addEventListener("click", () => goTo(currentCardIndex() - 1, true));
  next.addEventListener("click", () => goTo(currentCardIndex() + 1, true));
  track.addEventListener("scroll", update, {passive:true});
  track.addEventListener("pointerdown", () => {pauseUntil = Date.now() + 14000;}, {passive:true});
  track.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(currentCardIndex() + (event.key === "ArrowRight" ? 1 : -1), true);
    }
  });
  window.addEventListener("resize", update);
  // Sem movimento automático para quem prefere movimento reduzido.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const timer = window.setInterval(() => {
    if (reducedMotion.matches || Date.now() < pauseUntil ||
        document.hidden || track.matches(":hover") || track.contains(document.activeElement)) return;
    const index = currentCardIndex();
    if (index < cards.length - 1) goTo(index + 1);
    else goTo(0);
  }, 5000);
  window.addEventListener("pagehide", () => window.clearInterval(timer), {once:true});
  update();
}
document.getElementById("year").textContent = String(new Date().getFullYear());
