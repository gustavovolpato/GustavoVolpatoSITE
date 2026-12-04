# Gustavo Volpato – Sites para pequenos negócios

Site de vendas de landing pages para pequenos negócios de Curitiba, com 3 sites de demonstração.
HTML, CSS e JavaScript puro, sem framework. Funciona abrindo o `index.html` direto no navegador.

## Estrutura

```
index.html              site principal (hero, por que ter site, como funciona, exemplos, Emobras, planos, dúvidas, sobre)
privacidade.html        aviso de privacidade (LGPD)
404.html                página de endereço que não existe
robots.txt, sitemap.xml para o Google
assets/css/base.css     cores, fonte, botões, topo, rodapé (compartilhado)
assets/css/site.css     seções do site principal
assets/js/config.js     número do WhatsApp, LinkedIn, GitHub e ID do Analytics (UM lugar só)
assets/js/main.js       botões de WhatsApp, menu do celular, animações, cookies + Analytics
assets/img/             favicon, imagem de compartilhamento, print da Emobras
demos/demo-base.css     o que as 3 demos têm em comum
demos/psicologia/       demo de consultório de psicologia
demos/empreiteira/      demo de empreiteira (estrutura baseada na Emobras)
demos/barbearia/        demo de barbearia
```

## Antes de publicar (o que falta preencher)

- [ ] **Domínio**: troque `SEU-DOMINIO.com.br` no `index.html` (4 lugares no `<head>`), no `robots.txt` e no `sitemap.xml`.
- [ ] **Prazo**: confirme o "até 7 dias úteis" (aparece no hero, em "Como funciona" e nas dúvidas).
- [ ] **Sua foto**: em "Sobre mim", troque o bloco `GV` por `<img src="assets/img/gustavo.webp" alt="Gustavo Volpato">`.
- [ ] **Analytics (opcional)**: cole o ID `G-...` em `ANALYTICS_ID`, no `assets/js/config.js`. O aviso de cookies aparece sozinho.

## Publicar no GitHub Pages (igual a Emobras)

1. Crie um repositório novo e suba todos os arquivos desta pasta (o `index.html` fica na raiz).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Domínio próprio: em **Settings → Pages → Custom domain**, digite o domínio (isso cria o arquivo `CNAME`).
   No Registro.br, aponte o domínio para o GitHub Pages (registros A: `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`) e marque **Enforce HTTPS** quando liberar.
4. Cadastre o site no Google Search Console e envie o `sitemap.xml`.

## Como mudar as coisas

- **Número do WhatsApp**: `assets/js/config.js`. Todos os botões, do site e das demos, usam esse número.
- **Mensagem pronta de cada botão**: atributo `data-zap="..."` no próprio botão, no HTML.
- **Preços dos planos e da manutenção**: seção `PLANOS` do `index.html` (e a pergunta "Como funciona a manutenção?").
- **Demos**: cada pasta tem o seu `index.html` e `estilo.css`. Os blocos `.foto` e `.mapa` são de exemplo:
  troque por `<img>` e pelo `<iframe>` do Google Maps (Compartilhar → Incorporar um mapa).

## Observações

- As demos têm `<meta name="robots" content="noindex">`: como os nomes são fictícios, elas não aparecem no Google.
- Os botões das demos abrem o WhatsApp do Gustavo dizendo de qual demo a pessoa veio.
- Para testar no celular sem publicar: no Chrome do PC, aperte F12 e ative o modo de dispositivo (Ctrl+Shift+M).
  A aba Lighthouse, no mesmo painel, mede velocidade, acessibilidade e SEO.

Desenvolvido por Gustavo Volpato.
