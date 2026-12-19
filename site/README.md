# Site de vendas do Medfolha

Página única (`index.html`), sem build. Abra no navegador ou publique em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages).

## Onde mudar preços e checkout

No final do `index.html`, no objeto `CONFIG`:

- `price`: valor mensal de cada plano (ex.: `149.99`).
- `checkout`: link de assinatura do Mercado Pago de cada plano. Enquanto estiver vazio, o botão abre um aviso e leva para o contato.
- `email`: e-mail de contato.
