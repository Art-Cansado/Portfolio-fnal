# Portfólio Art_ — Arthur Sarges

Portfólio profissional desenvolvido a partir do visual original do Figma Make, com identidade escura, tipografia Exo 2 e destaque vermelho. Reúne quatro projetos reais desenvolvidos em 2026: **Manual de Sobrevivência do Aluno da CEUMA**, **Aqualert**, **Adequa** e **PortOps**.

## Acesso

- Código: https://github.com/Art-Cansado/Portfolio-fnal
- Deploy: https://portfolio-fnal.vercel.app

## Tecnologias e recursos

- React 19, TypeScript, Vite 7 e Tailwind CSS 4
- React Router com Layout, Header, Footer e Outlet
- Context API para tema claro e escuro, salvo no `localStorage`
- Fetch API para carregar os repositórios públicos de `Art-Cansado`, com estados de carregamento, sucesso e erro
- Layout responsivo e fallback de rotas SPA para Vercel e Netlify

## Estrutura

O aplicativo fica em [`Interactive Professional Portfolio`](Interactive%20Professional%20Portfolio/):

```text
src/
  components/   Layout, navegação, cards e componentes visuais
  pages/        Início, Sobre, Skills, Projetos, Detalhes, GitHub e Contato
  services/     Requisição à API pública do GitHub
  contexts/     Estado global do tema
  hooks/        Acesso ao tema e estado de carregamento da API
```

O escopo da entrega é apresentar os projetos com páginas de detalhes, navegação funcional, contatos válidos e demonstração de consumo de API pública. Os assuntos de cada projeto foram descritos a partir dos materiais de apresentação; tecnologias específicas não foram atribuídas a projetos sem confirmação.

## Rodar localmente

Requer Node.js 20.19+ ou 22.12+ e npm. No terminal:

```bash
cd "Interactive Professional Portfolio"
npm ci
npm run dev
```

Verificações:

```bash
npm run check
npm run build
npm run preview
```

## Deploy

Configure a raiz do projeto na Vercel como `Interactive Professional Portfolio`, comando de build `npm run build` e saída `dist`. O `vercel.json` faz o fallback para `index.html` nas rotas do React Router. Para Netlify, a regra equivalente está em `public/_redirects`.

## Capturas

**Desktop — página inicial**

![Página inicial do portfólio no desktop](docs/desktop.png)

**Celular — detalhes do Aqualert**

![Detalhes do projeto Aqualert no celular](docs/mobile.png)

## Reflexões

**Por que separar páginas, componentes e serviços?** As páginas representam os caminhos e o conteúdo de cada tela; componentes concentram elementos reutilizáveis; serviços isolam as chamadas à API. Essa divisão reduz repetição e facilita alterar ou testar uma parte sem mexer no restante da aplicação.

**Qual o impacto de documentar e publicar o portfólio?** O deploy permite avaliar o resultado em uso, enquanto o código documentado mostra como foi construído. O README costuma ser a primeira leitura de quem avalia um repositório porque apresenta o objetivo, as tecnologias, como executar o projeto e onde vê-lo funcionando.

## Contato

- GitHub: https://github.com/Art-Cansado
- E-mail: [arthursarges5@gmail.com](mailto:arthursarges5@gmail.com)
