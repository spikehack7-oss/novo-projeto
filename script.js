// Posição do arquivo, contando a capa como página 1.
const samples = [
  "Guia · Primeiros passos",
  "Guia · Os quatro naipes",
  "Guia · O método V.I.S.A.",
  "Guia · As três posições da resposta",
  "Guia · Sua primeira tiragem",
  "Dicionário · Índice das cartas",
  "Dicionário · Ás de Copas",
  "Diário · Desafio de 30 dias",
  "Quando a Leitura Trava · Sete dificuldades",
  "Primeira Consulta · Do vídeo à consulta"
];
const preview = document.getElementById("preview");
const toggle = document.getElementById("play-toggle");
const track = document.getElementById("carousel-track");
const prev = document.getElementById("carousel-prev");
const next = document.getElementById("carousel-next");
const status = document.getElementById("carousel-status");
if (track && prev && next && status) {
  samples.forEach((label, index) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    const image = document.createElement("img");
    image.src = "assets/previas/" + String(index + 1).padStart(2, "0") + ".webp";
    image.loading = "lazy";
    image.alt = "";
    const caption = document.createElement("p");
    caption.textContent = label;
    const open = document.createElement("button");
    open.type = "button";
    open.setAttribute("aria-label", "Ampliar " + label);
    open.addEventListener("click", () => {
      preview.querySelector("img").src = image.src;
      document.getElementById("preview-title").textContent = label;
      preview.showModal();
      preview.scrollTop = 0;
    });
    open.append(image);
    card.append(open, caption);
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
  let paused = false;
  const syncMotion = () => { toggle.hidden = reducedMotion.matches; };
  syncMotion();
  reducedMotion.addEventListener("change", syncMotion);
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "Retomar" : "Pausar";
  });
  const timer = window.setInterval(() => {
    if (paused || preview.open || reducedMotion.matches || Date.now() < pauseUntil ||
        document.hidden || track.matches(":hover") || track.contains(document.activeElement)) return;
    const index = currentCardIndex();
    if (index < cards.length - 1) goTo(index + 1);
    else goTo(0);
  }, 5000);
  window.addEventListener("pagehide", () => window.clearInterval(timer), {once:true});
  update();
}
document.getElementById("year").textContent = String(new Date().getFullYear());
