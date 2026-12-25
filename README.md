# Roda · protótipo de psicoterapia social

Site em React (Vite) com página de apresentação e inscrição para quem busca atendimento e para psicólogos.
É um protótipo: os formulários não enviam nem salvam nada.

## Como rodar

Precisa do Node 20.19 ou mais novo.

```
npm install
npm run dev
```

Abra http://localhost:5173. Para gerar a versão final: `npm run build` (saída em `dist/`).
A cada push na `main`, `.github/workflows/deploy.yml` publica no GitHub Pages (Settings > Pages > Source: GitHub Actions).
O caminho do site fica em `vite.config.js` (`PAGES_BASE`).

## Onde trocar

| O quê | Arquivo |
| --- | --- |
| Nome do projeto, e-mail, valores de exemplo | `src/config.js` |
| Passos, "para quem é" e dúvidas | `src/data/home.js` |
| Textos das seções da página inicial | `src/pages/Home.jsx` |
| Campos dos formulários | `src/data/clientForm.js` e `src/data/professionalForm.js` |
| Cores e fontes | `src/styles/base.css` |

O título inicial e a descrição para buscadores ficam em `index.html`.

## Onde ligar a API

Em `src/services/inscricoes.js`, na função `enviarInscricao`. Os formulários coletam dados de saúde:
antes de publicar de verdade, cuide de HTTPS, validação no servidor, controle de acesso e política de privacidade (LGPD).
