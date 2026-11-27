# P.R.I.M.O.S — Cardápio Digital e Checkout

Aplicação web desenvolvida durante o curso Técnico em Desenvolvimento de Sistemas (**SENAI**) para uma pastelaria fictícia, com tela inicial, catálogo de produtos, busca em tempo real, carrossel de promoções e fluxo de checkout.

**Site publicado:** https://nocyambr.github.io/Maycon/

## Funcionalidades

- **Tela inicial e navegação entre seções** (`Início`, `Cardápio` e `Sobre Nós`) com destaque na aba ativa.
- **Carrossel de promoções** com `Swiper` (efeito fade, autoplay e clique direto para abrir o checkout do item).
- **Cardápio com busca instantânea** por nome do pastel (incluindo easter egg secreto na busca).
- **Checkout em modal** com seletor de quantidade, cálculo automático do valor total, formas de pagamento (Cartão, Pix e Dinheiro), atalho por `Escape` e confirmação animada.

## Tecnologias

- React 19
- Vite
- Swiper
- CSS3

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```
