// Repassa apenas os campos de atribuição aceitos pela Cakto.
function aplicarOrigemCakto() {
  const entrada = new URLSearchParams(window.location.search);
  const campos = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck"];
  for (const link of document.querySelectorAll("a.checkout-button[href]")) {
    const destino = new URL(link.href);
    if (destino.origin !== "https://pay.cakto.com.br") continue;
    for (const campo of campos) {
      const valor = entrada.get(campo);
      if (valor && valor.trim()) destino.searchParams.set(campo, valor);
    }
    link.href = destino.href;
  }
}
aplicarOrigemCakto();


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
  // Duas margens idênticas permitem atravessar a emenda sem voltar na tela.
  const margin = 5;
  const count = samples.length;
  const wrap = n => ((n % count) + count) % count;
  for (let slot = -margin; slot < count + margin; slot++) {
    const index = wrap(slot);
    const label = samples[index];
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
    if (slot < 0 || slot >= count) {
      card.setAttribute("aria-hidden", "true");
      open.tabIndex = -1;
    }
    open.setAttribute("aria-label", "Ampliar " + label);
    open.addEventListener("click", () => {
      preview.querySelector("img").src = image.src;
      document.getElementById("preview-title").textContent = label;
      preview.showModal();
      sync();
      preview.scrollTop = 0;
    });
    open.append(image);
    card.append(open, caption);
    track.append(card);
  }
  const cards = [...track.children];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let step, frame, last, resting = 0, paused = false, visible = false;
  let pressed = false, keyboard = false, fraction = 0, shown = -1;
  const position = () => (track.scrollLeft + fraction) / step - margin;
  function report() {
    const index = wrap(Math.round(position()));
    if (shown === index) return;
    shown = index;
    status.textContent = (index + 1) + " de " + count;
  }
  function place(page) {
    const target = (margin + wrap(page)) * step;
    track.scrollLeft = target;
    fraction = target - track.scrollLeft;
    track.style.setProperty("--fraction", -fraction + "px");
    report();
  }
  function measure() {
    const page = step ? position() : 0;
    step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    place(page);
  }
  function tick(now) {
    // Limitar o avanço evita saltos ao voltar de uma aba inativa.
    const elapsed = Math.min(50, now - last);
    last = now;
    if (now >= resting) place(position() + elapsed / 9000);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    toggle.hidden = reduced.matches;
    if (!visible || document.hidden || reduced.matches || paused || pressed || keyboard || preview.open) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function move(delta) {
    resting = performance.now() + 4500;
    const current = position();
    if (current < 0 || current >= count) place(current);
    const target = Math.round(wrap(current)) + delta;
    if (reduced.matches) place(target);
    else track.scrollTo({left:(margin + target) * step, behavior:"smooth"});
  }
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("scroll", report, {passive:true});
  track.addEventListener("wheel", e => {
    if (e.deltaX) resting = performance.now() + 4500;
  }, {passive:true});
  track.addEventListener("pointerdown", () => { pressed = true; keyboard = false; sync(); });
  function release() {
    if (!pressed) return;
    pressed = false;
    resting = performance.now() + 3500;
    sync();
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  track.addEventListener("focusin", e => { keyboard = e.target.matches(":focus-visible"); sync(); });
  track.addEventListener("focusout", () => { keyboard = false; sync(); });
  track.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  });
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "Retomar" : "Pausar";
    resting = 0;
    sync();
  });
  preview.addEventListener("close", sync);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  window.addEventListener("resize", measure);
  measure();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(track);
}
document.getElementById("year").textContent = String(new Date().getFullYear());

// Pixel da Meta apenas após autorização nesta página. O checkout é medido pela Cakto.
(() => {
  const id = "2659990764463088";
  const key = "ov-meta-consent-v1";
  const panel = document.getElementById("meta-choice");
  const settings = document.getElementById("meta-settings");
  const accept = document.getElementById("meta-yes");
  const decline = document.getElementById("meta-no");
  let initialized = false;
  let preference;
  let viewed = false;
  let observer;
  function watchPlans() {
    if (viewed || observer || !window.IntersectionObserver) return;
    const plans = document.querySelectorAll("#planos .plan h3");
    if (!plans.length) return;
    observer = new IntersectionObserver((entries, current) => {
      if (current !== observer || viewed || preference !== "yes") return;
      if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.5)) return;
      viewed = true;
      current.disconnect();
      observer = null;
      window.fbq("track", "ViewContent", { content_name: "Pacotes do Oráculo Visual" });
    }, { threshold: 0.5 });
    plans.forEach(plan => observer.observe(plan));
  }
  try { preference = localStorage.getItem(key); } catch {}
  function activate() {
    if (initialized) {
      window.fbq("consent", "grant");
      watchPlans();
      return;
    }
    const queue = function() {
      if (queue.callMethod) queue.callMethod.apply(queue, arguments);
      else queue.queue.push(arguments);
    };
    queue.push = queue;
    queue.loaded = true;
    queue.version = "2.0";
    queue.queue = [];
    window.fbq = window._fbq = queue;
    initialized = true;
    queue("set", "autoConfig", false, id);
    queue("init", id);
    queue("track", "PageView");
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.append(script);
    watchPlans();
  }
  function choose(value) {
    preference = value;
    try { localStorage.setItem(key, value); } catch {}
    if (value === "yes") activate();
    else if (initialized) {
      if (observer) observer.disconnect();
      observer = null;
      window.fbq("consent", "revoke");
    }
    panel.hidden = true;
    if (settings.getAttribute("aria-expanded") === "true") settings.focus();
    settings.setAttribute("aria-expanded", "false");
  }
  settings.addEventListener("click", () => {
    panel.hidden = false;
    settings.setAttribute("aria-expanded", "true");
    (preference === "yes" ? decline : accept).focus({preventScroll:true});
  });
  accept.addEventListener("click", () => choose("yes"));
  decline.addEventListener("click", () => choose("no"));
  if (preference === "yes") activate();
  else if (preference !== "no") panel.hidden = false;
})();
