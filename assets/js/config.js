/*
  CONFIGURAÇÃO DO SITE — Gustavo Volpato
  Tudo que muda com frequência fica aqui, num lugar só (igual ao dados.js da Emobras).
  Trocou o número? Muda aqui e todos os botões de WhatsApp do site e das demos acompanham.
*/

const CONTATO = {
  // Número no formato internacional, só dígitos: 55 + DDD + número
  whatsapp: "5541995870516",
  // Como o número aparece escrito na tela
  whatsappTexto: "(41) 99587-0516",
  linkedin: "https://www.linkedin.com/in/gustavovolpato",
  github: "https://github.com/gustavovolpato"
};

/*
  Google Analytics 4: cole aqui o ID de medição (formato G-XXXXXXXXXX).
  Vazio = nada é medido e o aviso de cookies não aparece.
  Preenchido = o site pede permissão antes de carregar o Analytics (LGPD)
  e registra o evento "clique_whatsapp" em cada botão de WhatsApp.
*/
const ANALYTICS_ID = "";
