/*
  FERRUGEM BARBER — comportamento do site
  Tudo que muda fica no CONFIG abaixo. Trocou o número? Muda aqui e todos os botões acompanham.
*/
const CONFIG = {
  // Só dígitos: 55 + DDD + número
  whatsapp: "5541997870076",
  mensagemPadrao: "Olá! Vim pelo site da Ferrugem Barber.",
  // Sistema de agendamento (InBarber): todos os botões "Agendar" abrem este link
  agendamento: "https://chat.inbarberapp.com/?id=c1a6c1a0-3f1a-45c0-b285-69c393c217dc",
  // As duas unidades, como estão na bio do Instagram
  unidades: [
    { nome: "1ª unidade", endereco: "Rua Desembargador Ernani Guarita Cartaxo, 585", cidade: "Curitiba – PR" },
    { nome: "2ª unidade · CIC Sabará", endereco: "Rua Jair Silveira, 135", cidade: "Curitiba – PR" }
  ],
  horario: "[HORÁRIO]",
  instagram: "https://instagram.com/ferrugem_barbershop_",
  // Google Maps > Compartilhar > Incorporar um mapa > copie só o link que está em src="..."
  mapaEmbed: "[LINK_EMBED_MAPS]"
};

(function () {
  const preenchido = (v) => v && !/^\[.*\]$/.test(v);

  /* ---------- WhatsApp: todo link com data-wa vira wa.me com a mensagem dele ---------- */
  const linkWhats = (msg) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg || CONFIG.mensagemPadrao);
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = linkWhats(a.dataset.wa); });

  /* ---------- Agendamento online: botões com data-agendar ---------- */
  document.querySelectorAll("[data-agendar]").forEach((a) => { a.href = CONFIG.agendamento; });

  /* ---------- Textos vindos do CONFIG ---------- */
  const numeroBonito = (n) => {
    const m = String(n).match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? "(" + m[1] + ") " + m[2] + "-" + m[3] : n;
  };
  const textos = { horario: CONFIG.horario, whatsappTexto: numeroBonito(CONFIG.whatsapp) };
  document.querySelectorAll("[data-config]").forEach((el) => { el.textContent = textos[el.dataset.config]; });
  // Unidades: texto do endereço e botão "Como chegar" de cada uma (data-unidade="0", "1"...)
  document.querySelectorAll("[data-unidade]").forEach((el) => {
    const u = CONFIG.unidades[el.dataset.unidade];
    if (!u) return;
    if (el.matches("[data-como-chegar]")) {
      el.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(u.endereco + ", " + u.cidade);
    } else {
      el.querySelector("[data-u-nome]").textContent = u.nome;
      el.querySelector("[data-u-end]").textContent = u.endereco + ", " + u.cidade;
    }
  });
  document.querySelectorAll("[data-ano]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Mapa: troca a foto da fachada pelo iframe quando o link existir ---------- */
  const mapa = document.querySelector(".mapa");
  if (mapa && preenchido(CONFIG.mapaEmbed)) {
    mapa.innerHTML = "";
    const f = document.createElement("iframe");
    f.src = CONFIG.mapaEmbed;
    f.title = "Mapa da Ferrugem Barber no Google Maps";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allowFullscreen = true;
    mapa.appendChild(f);
    mapa.classList.add("com-mapa");
  }

  /* ---------- Menu do celular ---------- */
  const topo = document.getElementById("topo");
  const botao = topo.querySelector(".menu-botao");
  const fechar = () => { topo.classList.remove("menu-aberto"); botao.setAttribute("aria-expanded", "false"); botao.setAttribute("aria-label", "Abrir menu"); };
  botao.addEventListener("click", () => {
    const abrir = !topo.classList.contains("menu-aberto");
    topo.classList.toggle("menu-aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  });
  topo.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", fechar));

  /* ---------- Topo com sombra ao rolar ---------- */
  const rolar = () => topo.classList.toggle("rolou", window.scrollY > 8);
  rolar();
  window.addEventListener("scroll", rolar, { passive: true });

  /* ---------- Seções aparecendo ao rolar ---------- */
  const revelar = document.querySelectorAll("[data-revela]");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js");
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revelar.forEach((el) => obs.observe(el));
  }

  /* ---------- Lightbox: clique abre, setas/deslizar trocam, Esc e clique fora fecham ---------- */
  const itens = [...document.querySelectorAll(".g-item")];
  const lb = document.getElementById("lb");
  const lbImg = lb.querySelector("img");
  let atual = 0, voltarPara = null;
  const mostrar = (n) => {
    atual = (n + itens.length) % itens.length;
    const img = itens[atual].querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
  };
  const abrir = (n) => { voltarPara = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; mostrar(n); lb.querySelector(".lb-x").focus(); };
  const fecharLb = () => { lb.hidden = true; document.body.style.overflow = ""; if (voltarPara) voltarPara.focus(); };
  itens.forEach((b, n) => b.addEventListener("click", () => abrir(n)));
  lb.querySelector(".lb-x").addEventListener("click", fecharLb);
  lb.querySelector(".lb-ant").addEventListener("click", () => mostrar(atual - 1));
  lb.querySelector(".lb-prox").addEventListener("click", () => mostrar(atual + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) fecharLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!lb.hidden) fecharLb(); else fechar(); return; }
    if (lb.hidden) return;
    if (e.key === "ArrowLeft") mostrar(atual - 1);
    if (e.key === "ArrowRight") mostrar(atual + 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
