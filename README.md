# David Simon — Portfólio Profissional

Portfólio interativo e responsivo de **David Simon**, Desenvolvedor Front-end e Analista de Sistemas focado em arquitetura de interfaces, ecossistema React, TypeScript e padrões de engenharia de software corporativo.

---

## 💻 Visão Geral do Projeto

Este projeto foi construído para apresentar de forma clara, moderna e organizada a trajetória técnica, projetos de destaque, certificações e competências profissionais.

### Principais Funcionalidades

- **Apresentação & Perfil (Hero)**: Destaque de resumo profissional, stacks principais e canais de contato rápido.
- **Header Inteligente**: Navegação suave com detecção de seção ativa via ScrollSpy (`useActiveSection`) e acesso direto ao Currículo em PDF.
- **Jornada Técnica com Abas**: Visualização alternada entre Experiência Profissional e Formação / Certificados.
- **Cards de Projetos com Mockups Interativos**: Exibição dos projetos com pré-visualizações em perspectiva 3D (CSS puro), tags de stacks, links diretos para a aplicação em produção e repositórios no GitHub.
- **Painel de Competências**: Classificação visual de tecnologias entre stacks consolidadas (*Core*) e tecnologias em aprofundamento contínuo (*No Radar*).
- **Formulário de Contato**: Validação robusta de campos com Formik e integração amigável com cliente de e-mail.
- **SEO & Social Sharing**: Configuração de meta tags Open Graph e Twitter Cards para pré-visualização ao compartilhar links nas redes sociais.

---

## 🛠️ Tecnologias & Ferramentas

- **Linguagem & Framework**: React 19, TypeScript
- **Estilização**: Tailwind CSS
- **Gerenciamento de Formulários**: Formik
- **Ícones**: Lucide React
- **Build & Bundler**: Vite

---

## 📁 Estrutura de Pastas

```text
├── public/              # Arquivos estáticos (ex: CV em PDF)
├── src/
│   ├── components/      # Componentes reutilizáveis (Header, ProjectCard, SkillCard, etc.)
│   ├── data/            # Fonte única de dados do portfólio (portfolioData.ts)
│   ├── hooks/           # Custom React Hooks (useActiveSection, useProjectFilter)
│   ├── sections/        # Seções principais da página (Home, Journey, Projects, Skills, Contact)
│   ├── types/           # Tipagem estrita TypeScript (portfolio.ts)
│   ├── App.tsx          # Componente raiz da aplicação
│   ├── index.css        # Estilos globais e diretivas do Tailwind
│   └── main.tsx         # Ponto de entrada React
├── index.html           # Documento HTML principal com meta tags SEO/OpenGraph
├── package.json         # Dependências e scripts do projeto
└── vite.config.ts       # Configuração do Vite
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Passo a Passo

```bash
# 1. Instalar as dependências do projeto
npm install

# 2. Executar o servidor de desenvolvimento
npm run dev

# 3. Compilar para produção
npm run build
```

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para utilizar como referência técnica.
