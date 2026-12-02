# VitalCode | Frontend

**Interface web para gestão de informações emergenciais e credenciais digitais de colaboradores em ambientes corporativos.**

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3068B7?style=flat-square&logo=zod&logoColor=white)

## Visão geral

A VitalCode é uma plataforma voltada à gestão de informações essenciais de colaboradores, especialmente em empresas que desenvolvem atividades com exposição a riscos ocupacionais.

A solução integra vínculos profissionais, fichas clínicas individuais e credenciais emergenciais com QR Code. O frontend oferece interfaces institucionais e autenticadas, consumindo a API REST responsável pelas regras de negócio, autorização e persistência.

A aplicação é organizada por responsabilidades e domínios, com componentes reutilizáveis, gerenciamento centralizado de sessão e navegação condicionada ao vínculo empresarial.

**Status:** MVP em desenvolvimento. A base institucional, a autenticação e as funcionalidades administrativas iniciais estão implementadas e validadas localmente. Os fluxos do colaborador e de consulta emergencial estão em evolução.

**API:** [VitalCode | Backend](https://github.com/Luiz-Mujalli/vitalcode-backend).

## Funcionalidades

| Módulo | Recursos | Estado |
| --- | --- | --- |
| Institucional | Landing page, apresentação da solução e navegação pública. | Implementado |
| Identidade | Cadastro empresarial, login, restauração de sessão e logout. | Implementado |
| Gestão multiempresa | Seleção de vínculo, redirecionamento por papel e proteção de rotas. | Implementado |
| Administração | Layout administrativo, visão geral, listagem e pesquisa de colaboradores. | Implementado |
| Convites empresariais | Emissão de convites, cópia do link e histórico administrativo. | Implementado |
| Cadastro por convite | Cadastro de usuários convidados. | Planejado |
| Convites recebidos | Listagem, aceitação, recusa e atualização da sessão. | Planejado |
| Área do colaborador | Dashboard, navegação e acompanhamento de informações individuais. | Em desenvolvimento |
| Ficha clínica | Preenchimento progressivo, edição e acompanhamento de completude. | Planejado |
| Credenciais emergenciais | Emissão, acompanhamento e revogação de até duas credenciais por vínculo. | Planejado |
| Consulta emergencial | Visualização pública das informações autorizadas por token. | Planejado |
| Gestão de vínculos | Integração do desligamento de colaboradores e seus efeitos. | Planejado |

Os estados acima referem-se exclusivamente ao frontend; funcionalidades disponíveis na API não implicam integração concluída na interface.

## Arquitetura

```mermaid
flowchart TD
    A[React / Vite] --> B[React Router]
    B --> C[Layouts e páginas]
    B --> D[ProtectedRoute]
    D --> E[AuthProvider / Context]
    C --> F[Componentes reutilizáveis]
    C --> G[Services por domínio]
    C -.-> V[Validators / Zod]
    E --> G
    G --> H[Cliente HTTP]
    H --> I[API REST VitalCode]
```

| Camada | Responsabilidade |
| --- | --- |
| Pages | Composição de telas e coordenação de interações. |
| Components | Elementos visuais reutilizáveis e componentes por domínio. |
| Layouts | Estrutura de navegação e apresentação compartilhada. |
| Routes | Definição de rotas, proteção de acesso e redirecionamentos. |
| Contexts e hooks | Estado de autenticação e acesso à sessão. |
| Services | Comunicação com a API e gerenciamento de dados de sessão. |
| Validators | Validação de formulários. |
| Utils | Funções auxiliares reutilizáveis. |
| Styles e assets | Identidade visual, estilos globais e recursos gráficos. |

## Decisões de engenharia

### Identidade global e contexto empresarial

A sessão mantém a identidade autenticada, os vínculos retornados pela API e o vínculo selecionado. Usuários com um único vínculo são direcionados automaticamente; múltiplos vínculos podem exigir seleção empresarial. A ausência de vínculo possui tratamento próprio.

A proteção de rotas verifica a sessão e o papel no vínculo ativo. Essas verificações organizam a navegação, mas não substituem a autorização realizada pela API.

### Centralização da comunicação HTTP

Os services encapsulam a comunicação com a API. A organização por domínio reduz o acoplamento entre páginas e contratos HTTP, enquanto o cliente compartilhado centraliza a infraestrutura de comunicação.

### Validação e consistência

A validação de formulários melhora a experiência do usuário, mas o backend permanece responsável pela validação definitiva, pelas regras de negócio e pela integridade dos dados.

### Identidade visual e reutilização

React e Tailwind CSS sustentam a composição de interfaces reutilizáveis. Os estilos globais concentram tokens de cores, tipografia e gradientes da marca. Componentes comuns evitam duplicação de padrões de interação.

## Stack tecnológica

| Tecnologia | Aplicação |
| --- | --- |
| React e JavaScript | Interface e lógica de apresentação |
| Vite | Desenvolvimento e build |
| Tailwind CSS | Estilização e responsividade |
| React Router | Navegação e proteção de rotas |
| React Context e hooks | Gerenciamento de sessão |
| Axios | Comunicação HTTP |
| Zod | Validação de formulários |
| Lucide React | Iconografia |
| ESLint | Análise estática |

## Rotas implementadas

| Rota | Acesso |
| --- | --- |
| `/` | Público |
| `/login` | Público |
| `/register/company` | Público |
| `/select-company` | Autenticado |
| `/no-membership` | Autenticado |
| `/access-denied` | Autenticado |
| `/admin/dashboard` | Administrador |
| `/admin/employees` | Administrador |
| `/admin/invitations` | Administrador |
| `/employee/dashboard` | Colaborador — estrutura inicial |

A rota `/register/invitation` é utilizada na geração de links administrativos, mas sua página ainda precisa ser implementada.

## Estrutura do projeto

```text
vitalcode-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── admin/
│   │   ├── common/
│   │   ├── landing/
│   │   └── ui/
│   ├── contexts/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── employee/
│   │   └── public/
│   ├── routes/
│   ├── services/
│   │   ├── auth/
│   │   ├── companies/
│   │   ├── employees/
│   │   ├── invitations/
│   │   └── api.js
│   ├── styles/
│   ├── utils/
│   ├── validators/
│   │   ├── auth/
│   │   └── companies/
│   ├── App.jsx
│   └── main.jsx
├── docs/
│   └── architecture.md
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## Executando localmente

### Pré-requisitos

- Node.js em versão compatível com o Vite instalado no projeto (recomenda-se uma versão LTS compatível).
- npm.
- API VitalCode em execução, conforme as instruções do [backend](https://github.com/Luiz-Mujalli/vitalcode-backend).

### Instalação

```bash
git clone https://github.com/Luiz-Mujalli/vitalcode-frontend.git
cd vitalcode-frontend
npm ci
```

Crie o arquivo `.env` utilizando `.env.example` como referência e configure a URL da API. A origem do frontend deve ser compatível com a configuração de CORS do backend.

```bash
npm run dev
```

Acesse a URL apresentada pelo Vite no terminal.

### Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Iniciar o ambiente de desenvolvimento. |
| `npm run lint` | Executar análise estática. |
| `npm run build` | Gerar a distribuição de produção em `dist/`. |

## Segurança e privacidade

- Rotas autenticadas e navegação condicionada ao papel e vínculo empresarial.
- Tratamento centralizado de sessão e respostas de autenticação inválida.
- Separação entre gestão administrativa e conteúdo clínico individual.
- Validação de entrada na interface, complementada pela validação obrigatória da API.

Variáveis expostas ao cliente pelo Vite não são secretas. Segredos JWT, credenciais de banco e chaves privadas pertencem exclusivamente ao backend. Tokens de convite e credenciais emergenciais devem ser tratados como informações sensíveis e não incluídos em logs ou exemplos públicos.

O MVP destina-se à demonstração com dados fictícios. O uso de informações clínicas reais ou a dependência do sistema em emergências exige validação técnica, jurídica e operacional adicional.

## Testes e validação

A validação atual combina ESLint, build de produção e testes funcionais manuais em ambiente local.

| Área | Cenários verificados |
| --- | --- |
| Institucional | Renderização e navegação. |
| Identidade | Login, cadastro empresarial e logout. |
| Multiempresa | Seleção empresarial e navegação autenticada. |
| Administração | Dashboard, listagem e pesquisa de colaboradores. |
| Convites | Geração de links de convite. |
| Refatoração | Resolução de imports e build após reorganização dos domínios. |

A suíte automatizada de testes de componentes e integração, os testes ponta a ponta e a integração contínua fazem parte da evolução do projeto. A validação local não equivale a uma auditoria de segurança.

## Roadmap

- [ ] Cadastro por convite e gerenciamento de convites recebidos.
- [ ] Layout e dashboard funcional do colaborador.
- [ ] Preenchimento progressivo e atualização da ficha clínica.
- [ ] Emissão, visualização e revogação de credenciais usuais e reservas.
- [ ] Consulta pública emergencial e integração do desligamento de colaboradores.
- [ ] Upload de fotos e evolução dos dados pessoais.
- [ ] Otimização de bundles, carregamento sob demanda e acessibilidade.
- [ ] Testes automatizados, integração contínua e deploy com HTTPS.
- [ ] Evolução dos controles de segurança e privacidade.

## Documentação técnica

- [Arquitetura da aplicação](docs/architecture.md)
- [Backend e contratos da API](https://github.com/Luiz-Mujalli/vitalcode-backend)

## Autor

Desenvolvido por [Luiz Mujalli](https://github.com/Luiz-Mujalli) — projeto autoral de portfólio, com foco em engenharia de software, desenvolvimento web e arquitetura de aplicações full stack.
