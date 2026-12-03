# Oficinas abertas

**Entregável 5 · Semana 12 · React Router e SPA**

Catálogo navegável de oficinas com página inicial, listagem e detalhes de cada atividade.

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS, React Router 7 e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `main.jsx` instala `BrowserRouter`. `App.jsx` declara rotas aninhadas com `Routes` e `Route`.
- `Layout.jsx` reúne o menu fixo e responsivo, os `NavLink` ativos, o `Outlet` e o rodapé.
- `/` mostra a página inicial, `/oficinas` abre a listagem e `/oficinas/:id` exibe detalhes. `Detalhes.jsx` lê e exibe o `id` com `useParams`.
- Existe uma tela para caminhos desconhecidos ou oficinas ausentes. `public/_redirects` prepara links diretos para a Netlify.

## Roteiro de verificação

No início, clique em Explorar oficinas e abra Fotografia de detalhes. Observe `fotografia` na URL e na tela. Use Voltar do navegador e abra outra oficina. Digite `/oficinas/inexistente` para conferir a página de recuperação.

## Reflexão

**Qual é a diferença entre o roteamento de páginas HTML tradicionais e o de uma SPA?**

Na navegação tradicional, cada link normalmente pede outro documento HTML ao servidor e o navegador o carrega por inteiro. Nesta SPA, o primeiro documento carrega a aplicação React. Nos links internos, o React Router atualiza o histórico, interpreta a URL e substitui os componentes da rota no `Outlet`. Cabeçalho e rodapé permanecem montados.

Uma visita direta a `/oficinas/fotografia`, inclusive ao pressionar F5, ainda começa no servidor. Por isso a hospedagem precisa entregar o `index.html` para rotas da aplicação. Depois disso, o Router interpreta o identificador.
