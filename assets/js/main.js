/*
  COMPORTAMENTO DO SITE — usado no site principal, nas demos e nas páginas de apoio
  - links de WhatsApp com mensagem pronta (atributo data-zap)
  - número, LinkedIn e GitHub vindos do config.js (atributo data-contato)
  - menu do celular (abre e fecha)
  - topo com sombra depois que a página rola
  - seções aparecendo com suavidade ao rolar (atributo data-revela)
  - ano atual no rodapé (atributo data-ano)
  - aviso de cookies e Google Analytics (só se ANALYTICS_ID estiver preenchido no config.js)

  As páginas carregam primeiro o config.js e depois este arquivo, os dois com "defer".
  <body data-raiz="../../"> diz onde fica a raiz do site (usado no link da privacidade).
*/
{
  const raiz = document.body.dataset.raiz || "";

  /* ---------- WhatsApp ---------- */
  function linkZap(mensagem) {
    return "https://wa.me/" + CONTATO.whatsapp + "?text=" + encodeURIComponent(mensagem);
  }

  document.querySelectorAll("[data-zap]").forEach((a) => {
    a.href = linkZap(a.dataset.zap || "Olá, Gustavo! Vi seu site e quero saber mais.");
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", () => {
      if (typeof window.gtag !== "function") return;
      // conta de qual parte da página veio o clique (hero, planos, botão flutuante...)
      const lugar = a.closest("section[id], header, footer");
      window.gtag("event", "clique_whatsapp", {
        pagina: location.pathname,
        local: a.classList.contains("zap-flutuante") ? "botao-flutuante" : lugar ? lugar.id || lugar.tagName.toLowerCase() : "pagina"
      });
    });
  });

  /* ---------- Contato vindo do config.js ---------- */
  document.querySelectorAll("[data-contato]").forEach((el) => {
    const tipo = el.dataset.contato;
    if (tipo === "whatsapp-texto") el.textContent = CONTATO.whatsappTexto;
    else if (CONTATO[tipo]) el.href = CONTATO[tipo];
  });

  document.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Menu do celular ---------- */
  const topo = document.querySelector(".topo");
  const botaoMenu = document.querySelector("[data-menu-botao]");
  if (topo && botaoMenu) {
    const fechar = () => {
      topo.classList.remove("menu-aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    };
    botaoMenu.addEventListener("click", () => {
      const abrir = !topo.classList.contains("menu-aberto");
      topo.classList.toggle("menu-aberto", abrir);
      botaoMenu.setAttribute("aria-expanded", String(abrir));
    });
    // fecha ao escolher um link ou apertar Esc
    topo.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", fechar));
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") fechar(); });
  }

  /* ---------- Topo com sombra ao rolar ---------- */
  if (topo) {
    const atualizar = () => topo.classList.toggle("rolou", window.scrollY > 8);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
  }

  /* ---------- Seções aparecendo com suavidade ao rolar ---------- */
  const revelar = document.querySelectorAll("[data-revela]");
  if (revelar.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // o que já está na tela aparece direto, sem esperar
    revelar.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("visivel"); });
    document.documentElement.classList.add("js");
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revelar.forEach((el) => { if (!el.classList.contains("visivel")) observador.observe(el); });
  }

  /* ---------- Aviso de cookies + Google Analytics 4 ---------- */
  (function medicao() {
    if (typeof ANALYTICS_ID === "undefined" || !ANALYTICS_ID) return;
    const CHAVE = "gv-cookies";
    const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
    const gravar = (v) => { try { localStorage.setItem(CHAVE, v); } catch (e) { /* navegação privada */ } };

    function carregar() {
      if (typeof window.gtag === "function") return;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ANALYTICS_ID);
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ANALYTICS_ID);
      document.head.appendChild(s);
    }

    function aviso() {
      if (document.querySelector(".aviso-cookies")) return;
      const el = document.createElement("div");
      el.className = "aviso-cookies";
      el.setAttribute("role", "region");
      el.setAttribute("aria-label", "Aviso de cookies");
      el.innerHTML = `
        <p>Uso cookies do Google Analytics só para contar visitas e cliques no WhatsApp, se você deixar. <a href="${raiz}privacidade.html">Saiba mais</a></p>
        <div class="aviso-botoes">
          <button type="button" data-escolha="nao">Recusar</button>
          <button type="button" data-escolha="sim" class="aceitar">Aceitar</button>
        </div>`;
      el.addEventListener("click", (ev) => {
        const b = ev.target.closest("[data-escolha]");
        if (!b) return;
        gravar(b.dataset.escolha);
        if (b.dataset.escolha === "sim") carregar();
        else if (typeof window.gtag === "function") location.reload(); // recusou depois de aceitar
        el.remove();
      });
      document.body.appendChild(el);
    }

    const escolha = ler();
    if (escolha === "sim") carregar();
    else if (escolha !== "nao") aviso();
    // botão "Cookies" no rodapé: só aparece quando o Analytics está ligado
    document.querySelectorAll("[data-cookies]").forEach((b) => {
      b.hidden = false;
      b.addEventListener("click", aviso);
    });
  })();
}
