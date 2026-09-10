import { Project, Job, EducationItem, SkillItem, ContactInfoItem } from '../types/portfolio';

export const HOME_CORE_STACKS: string[] = [
  "React",
  "TypeScript",
  "React Native",
  "APIs RESTful",
  "Azure DevOps",
  "SonarCloud",
  "Metodologias Ágeis"
];

export const HOME_INFO = {
  name: "David Simon",
  role: "Desenvolvedor de Software",
  bioPart1: "Atuo há ",
  bioHighlight: "5+ anos no desenvolvimento de aplicações corporativas web e mobile com React, React Native e TypeScript",
  bioPart2: ", participando da construção de interfaces, integração com APIs e evolução contínua de produtos digitais. Minha experiência passa por sistemas utilizados por diferentes perfis de usuários, onde qualidade, manutenção e entendimento do negócio são tão importantes quanto o código. Expandindo minha atuação para o ecossistema Full-stack com Node.js, atualmente contribuo também para o planejamento de uma plataforma voltada à digitalização de operações rurais.",
  email: "dsimongomes@gmail.com",
  linkedin: "https://www.linkedin.com/in/david-simon-gomes/",
  github: "https://github.com/davidsimonsilva",
  cvUrl: "/David_Simon_CV.pdf",
  cvFileName: "David_Simon_CV_Software_Engineer.pdf"
};

export const JOBS_DATA: Job[] = [
  {
    id: "agricaph-apoio-tecnico",
    role: "Apoio Técnico (Transformação Digital)",
    company: "Agricaph Consultoria e Gestão",
    website: "https://www.agricaph.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=agricaph.com.br&sz=128",
    duration: "Setembro de 2025 – Atual",
    location: "Uberaba, MG",
    highlight: "Atuação no planejamento de requisitos, mapeamento de processos operacionais rurais e definição da arquitetura para a futura plataforma offline/web/mobile da empresa.",
    skills: ["React Native", "TypeScript", "Node.js", "Arquitetura Offline"]
  },
  {
    id: "pottencial-front-jr",
    role: "Desenvolvedor Front-end Junior",
    company: "Pottencial",
    website: "https://pottencial.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=pottencial.com.br&sz=128",
    location: "Uberaba, MG",
    duration: "Novembro de 2024 – Julho de 2025 (9 meses)",
    highlight: "Evolução e sustentação de múltiplos portais corporativos de alta demanda. Atuação em histórias de ponta a ponta no Azure DevOps, refinamentos técnicos e garantia de qualidade (SonarCloud Nota A).",
    skills: ["React", "TypeScript", "Material UI", "Axios", "Azure DevOps", "SonarCloud"]
  },
  {
    id: "pottencial-front-trainee",
    role: "Desenvolvedor Front-end Trainee",
    company: "Pottencial",
    website: "https://pottencial.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=pottencial.com.br&sz=128",
    location: "Uberaba, MG",
    duration: "Abril de 2022 – Outubro de 2024 (2 anos e 7 meses)",
    highlight: "Desenvolvimento e manutenção de portais, correção de bugs e liderança técnica na migração completa de uma funcionalidade crítica de JS para TS no novo ecossistema.",
    skills: ["React", "JavaScript", "Axios", "Azure DevOps", "SonarCloud", "Git"]
  },
  {
    id: "agricaph-dev-aprendiz",
    role: "Desenvolvedor de Software (Aprendiz)",
    company: "Agricaph Consultoria e Gestão",
    website: "https://www.agricaph.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=agricaph.com.br&sz=128",
    location: "Uberaba, MG",
    duration: "Dezembro de 2020 – Março de 2022 (1 ano e 4 meses)",
    highlight: "Digitalização de fluxos e processos manuais rurais da empresa desenvolvendo telas e módulos móveis funcionais em React Native.",
    skills: ["React Native", "JavaScript", "Mobile Flow"]
  },
  {
    id: "agricaph-aprendiz-dados",
    role: "Aprendiz com Gerenciamento de Dados",
    company: "Agricaph Consultoria e Gestão",
    website: "https://www.agricaph.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=agricaph.com.br&sz=128",
    location: "Uberaba, MG",
    duration: "Março de 2020 – Março de 2022 (2 anos)",
    highlight: "Consolidação e análise operacional/financeira de indicadores agrícolas em planilhas para tomada de decisão e suporte técnico administrativo a clientes.",
    skills: ["Microsoft Excel", "Análise de Dados"]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "bootcamp-luizalabs-python",
    course: "Bootcamp Luizalabs - Back-end com Python (2ª Edição)",
    institution: "DIO",
    website: "https://www.dio.me",
    logoUrl: "https://www.google.com/s2/favicons?domain=dio.me&sz=128",
    duration: "Janeiro de 2026 – Maio de 2026",
    location: "Online",
    highlight: "Formação intensiva em desenvolvimento back-end com Python do zero. Primeiro contato prático com arquitetura de APIs RESTful (FastAPI), modelagem de dados, orientação a objetos e aceleração de desenvolvimento com IA e LLMs.",
    skills: ["Python", "FastAPI", "API Rest", "Banco de Dados", "GitHub", "Engenharia de Prompt", "GitHub Copilot", "POO", "IA", "LLMs"],
    isCert: true
  },
  {
    id: "edu-anhanguera",
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "Anhanguera Educacional",
    website: "https://www.anhanguera.com",
    logoUrl: "https://www.google.com/s2/favicons?domain=anhanguera.com&sz=128",
    duration: "Setembro de 2021 – Dezembro de 2023",
    location: "Uberaba, MG",
    highlight: "Graduação focada em Engenharia de Software e Desenvolvimento de Sistemas, abrangendo análise e modelagem de dados, algoritmos e POO, arquitetura de software, desenvolvimento web e mobile, UI/UX, computação em nuvem, redes e segurança.",
    skills: ["Desenvolvimento de Software", "Banco de Dados", "Modelagem de Sistemas", "Redes de Computadores", "Metodologias Ágeis", "UI/UX & Produto"],
    isCert: false
  },
  {
    id: "cert-scrum",
    course: "Scrum Foundation Professional Certification - SFPC™",
    institution: "Certiprof",
    website: "https://certiprof.com",
    logoUrl: "https://www.google.com/s2/favicons?domain=certiprof.com&sz=128",
    duration: "Agosto de 2025 – Agosto de 2025",
    location: "Online",
    highlight: "Validação internacional de domínio do framework Scrum, abrangendo o desenvolvimento ágil, papéis de times de desenvolvimento e cerimônias ágeis.",
    skills: ["Scrum", "Metodologias Ágeis"],
    isCert: true
  },
  {
    id: "cert-cebrac",
    course: "Geração Web (Desenvolvimento Web)",
    institution: "CEBRAC Uberaba",
    website: "https://www.cebrac.com.br",
    logoUrl: "https://www.google.com/s2/favicons?domain=cebrac.com.br&sz=128",
    duration: "Janeiro de 2019 – Dezembro de 2020",
    location: "Uberaba, MG",
    highlight: "Aprendizado prático aprofundado dos fundamentos de desenvolvimento front-end, lógica de programação estruturada e modelagem de portais corporativos responsivos.",
    skills: ["HTML", "JavaScript", "CSS", "Lógica de Programação"],
    isCert: true
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "store-lab",
    title: "Store-lab",
    description: "Aplicação de e-commerce completa com catálogo por departamentos, busca em tempo real por palavras-chave, carrinho dinâmico e checkout estruturado. Desenvolvido com foco em componentização limpa, usabilidade e interface responsiva.",
    liveUrl: "https://store-lab-six.vercel.app/",
    sourceUrl: "https://github.com/davidsimonsilva/store-lab",
    imageUrl: "/store-lab.png",
    tags: ["React", "TypeScript", "Material UI"],
    mockupHeader: {
      icon: "🧪",
      title: "STORE-LAB",
      badge: "4 Departamentos"
    },
    mockupRows: [
      { label: "🔍 Busca Inteligente", value: "Ativa", color: "emerald" },
      { label: "Carrinho & Checkout", value: "Integrado", color: "blue" },
      { label: "Arquitetura Limpa", value: "Documentada", color: "purple" }
    ],
    mockupFooter: {
      left: "React + Material-UI",
      right: "E-Commerce"
    }
  },
  {
    id: "llm-case",
    title: "LLM Autonomy Case Study",
    description: "Estudo comparativo prático avaliando 10 modelos de IA no desenvolvimento autônomo de uma aplicação bancária completa. Analisa a capacidade de cada modelo para estruturar código, consumir APIs e corrigir falhas sem intervenção manual.",
    sourceUrl: "https://github.com/davidsimonsilva/llm-case-study",
    imageUrl: "/llm-case.png",
    tags: ["React", "Python", "Inteligência Artificial"],
    mockupHeader: {
      icon: "🤖",
      title: "LLM AUTONOMY",
      badge: "10 Modelos"
    },
    mockupRows: [
      { label: "Claude / Gemini / GLM", value: "Autônomos", color: "emerald" },
      { label: "Análise Comparativa", value: "Relatórios", color: "purple" }
    ],
    mockupFooter: {
      left: "IA no Desenvolvimento",
      right: "Sem Edição Manual"
    }
  },
  {
    id: "boot-camp-python-desafio",
    title: "Desafios Python — DIO & Back-end",
    description: "Conjunto de desafios e soluções em Python focados em orientação a objetos, lógica aplicada e criação de APIs REST com FastAPI. Inclui simulação de sistema bancário, autenticação e integração com assistentes de IA.",
    sourceUrl: "https://github.com/davidsimonsilva/boot-camp-python-desafio",
    imageUrl: "/python-desafio.png",
    tags: ["Python", "FastAPI", "APIs REST"],
    mockupHeader: {
      icon: "🐍",
      title: "boot-camp-python",
      badge: "Python 3.12"
    },
    mockupRows: [
      { label: "01. Sistema Bancário POO", value: "Terminal", color: "blue" },
      { label: "02. API FastAPI + JWT", value: "Async", color: "emerald" },
      { label: "03. NotebookLM + RAG", value: "IA", color: "purple" }
    ],
    mockupFooter: {
      left: "DIO Bootcamp",
      right: "FastAPI + POO + RAG"
    }
  }
];

export const CORE_SKILLS: SkillItem[] = [
  {
    name: "React",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    glowColor: "rgba(97, 218, 251, 0.25)",
    brandColor: "#61dafb",
    link: "https://react.dev/"
  },
  {
    name: "TypeScript",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    glowColor: "rgba(49, 120, 198, 0.25)",
    brandColor: "#3178c6",
    link: "https://www.typescriptlang.org/"
  },
  {
    name: "React Native",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    glowColor: "rgba(97, 218, 251, 0.25)",
    brandColor: "#61dafb",
    link: "https://reactnative.dev/"
  },
  {
    name: "Tailwind CSS",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    glowColor: "rgba(56, 189, 248, 0.25)",
    brandColor: "#38bdf8",
    link: "https://tailwindcss.com/"
  },
  {
    name: "Material UI",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg",
    glowColor: "rgba(0, 127, 255, 0.25)",
    brandColor: "#007fff",
    link: "https://mui.com/"
  },
  {
    name: "Axios & APIs",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg",
    glowColor: "rgba(90, 41, 228, 0.25)",
    brandColor: "#5a29e4",
    link: "https://axios-http.com/"
  },
  {
    name: "Git & GitHub",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    glowColor: "rgba(240, 80, 50, 0.25)",
    brandColor: "#f05032",
    link: "https://github.com/"
  },
  {
    name: "SonarCloud",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg",
    glowColor: "rgba(243, 112, 42, 0.25)",
    brandColor: "#f3702a",
    link: "https://www.sonarsource.com/products/sonarcloud/"
  }
];

export const RADAR_SKILLS: SkillItem[] = [
  {
    name: "Docker",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    glowColor: "rgba(36, 150, 237, 0.25)",
    brandColor: "#2496ed",
    link: "https://www.docker.com/"
  },
  {
    name: "Node.js",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    glowColor: "rgba(51, 153, 51, 0.25)",
    brandColor: "#339933",
    link: "https://nodejs.org/"
  },
  {
    name: "Express",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
    glowColor: "rgba(240, 240, 240, 0.25)",
    brandColor: "#ffffff",
    link: "https://expressjs.com/",
    invertOnDark: true
  },
  {
    name: "NestJS",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
    glowColor: "rgba(234, 40, 69, 0.25)",
    brandColor: "#ea2845",
    link: "https://nestjs.com/"
  },
  {
    name: "PostgreSQL",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    glowColor: "rgba(51, 103, 145, 0.25)",
    brandColor: "#336791",
    link: "https://www.postgresql.org/"
  },
  {
    name: "Cypress (QA)",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cypressio/cypressio-original.svg",
    glowColor: "rgba(105, 211, 167, 0.25)",
    brandColor: "#69d3a7",
    link: "https://www.cypress.io/",
    invertOnDark: true
  },
  {
    name: "GitHub Actions",
    logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
    glowColor: "rgba(32, 136, 255, 0.25)",
    brandColor: "#2088ff",
    link: "https://github.com/features/actions"
  },
  {
    name: "IA & Automações",
    glowColor: "rgba(168, 85, 247, 0.25)",
    brandColor: "#a855f7",
    link: "https://ollama.com/"
  }
];

export const CONTACT_INFO_DATA: ContactInfoItem[] = [
  {
    name: "E-mail Direto",
    value: "dsimongomes@gmail.com",
    url: "mailto:dsimongomes@gmail.com",
    iconName: "mail"
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/david-simon-gomes",
    url: "https://www.linkedin.com/in/david-simon-gomes/",
    iconName: "linkedin"
  },
  {
    name: "GitHub",
    value: "github.com/davidsimonsilva",
    url: "https://github.com/davidsimonsilva",
    iconName: "github"
  }
];

