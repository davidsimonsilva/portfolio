# David Simon — Portfólio Profissional

Portfólio profissional de David Simon, Desenvolvedor Front-end e Analista de Sistemas, com foco em arquitetura de interfaces, React, TypeScript e práticas de engenharia de software.

## Sobre o projeto

Este projeto apresenta minha trajetória profissional, experiências, projetos, certificações, competências técnicas e formas de contato.

O objetivo é reunir essas informações em uma interface responsiva, moderna e organizada.

## Principais funcionalidades

### Apresentação e perfil

Resumo profissional, principais tecnologias e canais de contato.

### Navegação

Navegação entre seções com ScrollSpy e indicação da seção atualmente ativa.

Acesso direto ao currículo em PDF.

### Experiência e formação

Visualização organizada da experiência profissional, formação acadêmica e certificações.

### Projetos

Cards com pré-visualizações dos projetos, tecnologias utilizadas e links para aplicações em produção e repositórios no GitHub.

### Competências

Organização das tecnologias entre conhecimentos consolidados e tecnologias em processo de aprofundamento.

### Formulário de contato

Formulário com validação dos campos utilizando Formik e integração com serviço de e-mail.

### SEO e compartilhamento

Configuração de meta tags, Open Graph e Twitter Cards para melhorar a apresentação do portfólio em mecanismos de busca e redes sociais.

## Tecnologias

* React 19
* TypeScript
* Tailwind CSS
* Formik
* Lucide React
* Vite

## Estrutura do projeto

```text
├── public/              # Arquivos estáticos, como currículo em PDF
├── src/
│   ├── components/      # Componentes reutilizáveis
│   ├── data/            # Dados do portfólio
│   ├── hooks/           # Custom React Hooks
│   ├── sections/        # Seções principais da aplicação
│   ├── types/           # Tipos e interfaces TypeScript
│   ├── App.tsx          # Componente raiz
│   ├── index.css        # Estilos globais
│   └── main.tsx         # Ponto de entrada
├── index.html           # Documento HTML principal
├── package.json         # Dependências e scripts
└── vite.config.ts       # Configuração do Vite
```

## Como executar

### Pré-requisitos

* Node.js 18 ou superior
* npm ou yarn

### Instalação

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

### Build de produção

```bash
npm run build
```

## Projeto

O portfólio está disponível em:

https://davisimon.vercel.app/

## Licença

Este projeto está sob a licença MIT.
