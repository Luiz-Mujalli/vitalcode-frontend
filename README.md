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

A solução integra vínculos profissionais, fichas clínicas individuais e credenciais emergenciais com QR Code. O frontend oferece interfaces institucionais, autenticadas e de consulta emergencial pública, consumindo a API REST responsável pelas regras de negócio, autorização e persistência.

A aplicação é organizada por responsabilidades e domínios, com componentes reutilizáveis, gerenciamento centralizado de sessão e navegação condicionada ao vínculo empresarial.

**Status:** fluxos centrais do MVP implementados, integrados à API e validados funcionalmente em ambiente local. A homologação geral, a impressão física, o deploy e a integração administrativa complementar de desligamento permanecem pendentes.

**API:** [VitalCode | Backend](https://github.com/Luiz-Mujalli/vitalcode-backend).

## Funcionalidades

| Módulo | Recursos | Estado |
| --- | --- | --- |
| Institucional | Landing page, apresentação da solução e navegação pública. | Implementado |
| Identidade | Cadastro empresarial, login, restauração de sessão e logout. | Implementado |
| Gestão multiempresa | Seleção de vínculo, redirecionamento por papel e proteção de rotas. | Implementado |
| Administração | Layout responsivo, visão geral, listagem e pesquisa de colaboradores. | Implementado |
| Convites empresariais | Emissão de convites, cópia do link e histórico administrativo. | Implementado |
| Cadastro por convite | Cadastro de usuários convidados, com validação do token e direcionamento para autenticação. | Implementado |
| Convites recebidos | Listagem, aceitação, recusa, confirmação de ações e atualização da sessão. | Implementado |
| Área do colaborador | Layout responsivo, dashboard personalizado, informações do vínculo e navegação individual. | Implementado |
| Ficha clínica | Cadastro progressivo, consulta, edição, validação e acompanhamento dinâmico de completude. | Implementado |
| Credenciais emergenciais | Emissão, acompanhamento e revogação de até duas credenciais por vínculo, download e impressão do crachá. | Implementado |
| Consulta emergencial | Visualização pública das informações autorizadas por token. | Implementado |
| Gestão de vínculos | Integração do desligamento de colaboradores e seus efeitos. | Planejado |

Os estados acima referem-se exclusivamente ao frontend; funcionalidades disponíveis na API não implicam integração concluída na interface.

A área do colaborador utiliza informações reais da sessão autenticada e consulta o status clínico diretamente na API. O colaborador pode cadastrar, consultar e atualizar sua ficha clínica. O dashboard também apresenta a quantidade de credenciais ativas do vínculo selecionado e permite acessar seu gerenciamento.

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
    G --> H[Cliente HTTP autenticado]
    G --> J[Cliente HTTP público emergencial]
    J --> I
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

A proteção de rotas verifica a sessão e, quando necessário, o papel no vínculo ativo. Essas verificações organizam a navegação, mas não substituem a autorização realizada pela API.

Funcionalidades associadas à identidade global, como o gerenciamento de convites recebidos, podem ser acessadas independentemente da existência de um vínculo empresarial ativo.

### Gerenciamento de convites

A emissão administrativa de convites permite o ingresso de novos usuários na plataforma ou a associação de usuários existentes a outros contextos empresariais.

O cadastro por convite não implica aceitação automática. Após a autenticação, o destinatário pode consultar seus convites e decidir explicitamente pela aceitação ou recusa.

A aceitação de um convite é seguida pela sincronização da sessão com a API, permitindo atualizar os vínculos disponíveis e os destinos de navegação.

```mermaid
flowchart TD
    A[Emissão administrativa] --> B[Link de convite]
    B --> C{Possui conta?}
    C -->|Não| D[Cadastro por convite]
    D --> E[Login]
    C -->|Sim| E
    E --> F[Convites recebidos]
    F --> G{Decisão do usuário}
    G -->|Aceitar| H[Atualização do vínculo pela API]
    H --> I[Sincronização da sessão]
    I --> J[Navegação autenticada]
    G -->|Recusar| K[Atualização da listagem]
```

### Separação dos ambientes autenticados

A aplicação possui layouts especializados para administradores e colaboradores, com componentes de navegação, cabeçalhos e dashboards adequados às responsabilidades de cada papel.

Ambos os ambientes compartilham a identidade visual, os componentes genéricos de interface e o contexto centralizado de autenticação.

O gerenciamento de convites pessoais permanece independente do contexto empresarial selecionado, permitindo acesso a partir dos diferentes ambientes autenticados.

### Gerenciamento da ficha clínica

A ficha clínica pertence à identidade global do usuário, independentemente do vínculo empresarial selecionado. O formulário permite preenchimento progressivo e distingue campos não respondidos de respostas explícitas de ausência ou desconhecimento.

Componentes especializados, React Hook Form e Zod organizam a apresentação, o gerenciamento do formulário e a validação e normalização dos dados. A completude e a elegibilidade clínica são determinadas pela API. O dashboard consulta um endpoint específico de status, sem carregar o conteúdo clínico.

Os dados clínicos não são armazenados no contexto global de autenticação nem no armazenamento local do navegador.

### Credenciais emergenciais e crachá digital

O colaborador gerencia até duas credenciais ativas por vínculo. A interface apresenta elegibilidade clínica, quantidade de credenciais, vagas disponíveis e histórico de revogações. A API determina as permissões e o limite de emissão.

Na emissão, o crachá apresenta nome, papel, cargo, empresa e QR Code, sem fotografia. O usuário pode baixar o crachá ou abrir a interface de impressão. O token original é disponibilizado somente na emissão; a listagem posterior retorna metadados. A perda do crachá exige revogação e nova emissão.

### Consulta pública emergencial

A página pública consome `GET /emergency/:token` sem autenticação JWT e sem depender do vínculo selecionado. Exibe identificação, tipo sanguíneo, alergias, medicamentos, condições de saúde, cirurgias e contato de emergência, sem exigir expansão de seções para leitura clínica. Os dados são autodeclarados, não verificados clinicamente.

O módulo utiliza cliente Axios independente, cancelamento de requisições e isolamento dos estados na troca de token. A interface trata carregamento, indisponibilidade, erros HTTP e falhas de conexão, permitindo nova tentativa quando apropriado.

### Centralização da comunicação HTTP

Os services encapsulam a comunicação com a API. A organização por domínio reduz o acoplamento entre páginas e contratos HTTP, enquanto o cliente compartilhado centraliza a infraestrutura de comunicação.

### Validação e consistência

A validação de formulários melhora a experiência do usuário, mas o backend permanece responsável pela validação definitiva, pelas regras de negócio e pela integridade dos dados.

Operações de escrita devem apresentar estados de processamento, tratar falhas e atualizar as informações da interface após confirmação da API.

### Identidade visual e reutilização

React e Tailwind CSS sustentam a composição de interfaces reutilizáveis. Os estilos globais concentram tokens de cores, tipografia e gradientes da marca. Componentes comuns evitam duplicação de padrões de interação.

Os ambientes administrativo e do colaborador utilizam navegação responsiva, com menus laterais adaptados a dispositivos móveis.

As logos utilizadas na navegação direcionam para a página institucional por meio do React Router, preservando a sessão autenticada e o contexto empresarial selecionado.

## Stack tecnológica

| Tecnologia | Aplicação |
| --- | --- |
| React e JavaScript | Interface e lógica de apresentação |
| Vite | Desenvolvimento e build |
| Tailwind CSS | Estilização e responsividade |
| React Router | Navegação e proteção de rotas |
| React Context e hooks | Gerenciamento de sessão |
| Axios | Comunicação HTTP |
| React Hook Form | Gerenciamento de formulários |
| Zod | Validação de formulários |
| Sonner | Notificações de interface |
| Lucide React | Iconografia |
| ESLint | Análise estática |

## Rotas implementadas

| Rota | Acesso |
| --- | --- |
| `/` | Público |
| `/login` | Público |
| `/register/company` | Público |
| `/register/invitation` | Público — cadastro condicionado à validação do convite |
| `/select-company` | Autenticado |
| `/no-membership` | Autenticado |
| `/access-denied` | Autenticado |
| `/my-invitations` | Autenticado — independente de vínculo empresarial |
| `/admin/dashboard` | Administrador |
| `/admin/employees` | Administrador |
| `/admin/invitations` | Administrador |
| `/employee/dashboard` | Colaborador |
| `/employee/clinical-profile` | Colaborador |
| Gerenciamento de credenciais do colaborador | Colaborador — vínculo ativo |
| Consulta emergencial por token | Público — condicionado à validação da API |

As rotas administrativas e do colaborador exigem um vínculo ativo com o papel correspondente.

O acesso aos convites recebidos está disponível para usuários sem vínculo, administradores, colaboradores e usuários com múltiplos vínculos empresariais.

## Estrutura do projeto

```text
vitalcode-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── admin/
│   │   ├── clinical/
│   │   │   ├── ClinicalFormSection.jsx
│   │   │   ├── ClinicalInformationField.jsx
│   │   │   └── ClinicalProfileStatus.jsx
│   │   ├── common/
│   │   ├── emergency/
│   │   ├── employee/
│   │   ├── landing/
│   │   └── ui/
│   ├── contexts/
│   ├── hooks/
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   ├── EmployeeLayout.jsx
│   │   └── PublicLayout.jsx
│   ├── pages/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── employee/
│   │   │   ├── EmployeeClinicalProfilePage.jsx
│   │   │   └── EmployeeDashboardPage.jsx
│   │   ├── emergency/
│   │   │   └── EmergencyPage.jsx
│   │   └── public/
│   ├── routes/
│   ├── services/
│   │   ├── auth/
│   │   ├── clinical/
│   │   │   └── clinicalProfileService.js
│   │   ├── companies/
│   │   ├── employees/
│   │   ├── emergency/
│   │   │   └── emergencyService.js
│   │   ├── invitations/
│   │   └── api.js
│   ├── styles/
│   ├── utils/
│   │   └── emergency/
│   │       └── emergencyFormatters.js
│   ├── validators/
│   │   ├── auth/
│   │   ├── clinical/
│   │   │   └── clinicalProfileSchema.js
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

A estrutura apresentada destaca os principais diretórios e pontos de organização da aplicação.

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
- Separação entre funcionalidades da identidade global e do contexto empresarial.
- Gerenciamento de convites pessoais condicionado à identidade autenticada.
- Validação de titularidade, expiração e estado dos convites realizada pela API.
- Aceitação e recusa de convites mediante decisão explícita do destinatário.
- Separação entre gestão administrativa e conteúdo clínico individual.
- Titularidade clínica determinada pela identidade autenticada na API.
- Ausência de persistência de conteúdo clínico no armazenamento local do navegador.
- Validação de entrada na interface, complementada pela validação obrigatória da API.
- Cliente HTTP público independente da sessão autenticada.
- Redução da exposição de tokens por política de referência; proteção de logs e URLs no deploy ainda necessária.
- Dados emergenciais não devem ser persistidos no armazenamento local.

Variáveis expostas ao cliente pelo Vite não são secretas. Segredos JWT, credenciais de banco e chaves privadas pertencem exclusivamente ao backend. Tokens de convite e credenciais emergenciais devem ser tratados como informações sensíveis e não incluídos em logs ou exemplos públicos.

A proteção de rotas no frontend não constitui uma barreira de autorização suficiente. A API permanece responsável pela verificação de identidade, permissões e acesso aos recursos.

O MVP destina-se à demonstração com dados fictícios. O uso de informações clínicas reais ou a dependência do sistema em emergências exige validação técnica, jurídica e operacional adicional.

## Testes e validação

A validação atual combina ESLint, build de produção e testes funcionais manuais em ambiente local.

| Área | Cenários verificados |
| --- | --- |
| Institucional | Renderização, navegação pelas logos e preservação da sessão. |
| Identidade | Login, cadastro empresarial e logout. |
| Multiempresa | Seleção empresarial, troca de contexto e navegação autenticada. |
| Administração | Dashboard, listagem e pesquisa de colaboradores. |
| Convites enviados | Emissão e geração de links de convite. |
| Cadastro por convite | Cadastro de usuários convidados e direcionamento para autenticação. |
| Convites recebidos | Listagem, aceitação, recusa e atualização da sessão. |
| Isolamento de convites | Verificação de acesso e tentativa de processamento de convites pertencentes a outros usuários. |
| Área do colaborador | Dashboard personalizado, informações do vínculo e navegação. |
| Ficha clínica | Cadastro parcial, consulta, edição, respostas explícitas, tipo sanguíneo desconhecido e validação do contato emergencial. |
| Completude clínica | Transições de status e integração com os dashboards. |
| Segurança clínica | Autenticação obrigatória, isolamento entre usuários e restrição de conteúdo no ambiente administrativo. |
| Recuperação clínica | Indisponibilidade da API, recuperação do carregamento e prevenção de submissões simultâneas pelo formulário. |
| Credenciais | Elegibilidade, emissão, limite, revogação, histórico, cargo e integração com dashboard. |
| Crachá | Download e prévia de impressão; impressão física pendente. |
| Consulta emergencial | Acesso público, atualização dos dados, integração com API e tratamento de erros, conforme testes manuais relatados. |
| Proteção de rotas | Restrições de acesso entre os ambientes administrativo e do colaborador. |
| Responsividade | Navegação e utilização dos ambientes autenticados em dispositivos móveis. |
| Refatoração | Resolução de imports e build após reorganização dos domínios. |
| Qualidade estática | Execução de ESLint e build de produção. |

A homologação de cenários adicionais de falha na comunicação HTTP e sincronização da sessão permanece prevista para a etapa final de testes.

A suíte automatizada de testes de componentes e integração, os testes ponta a ponta e a integração contínua fazem parte da evolução do projeto. A validação local não equivale a uma auditoria de segurança.

## Roadmap

### Implementado

- [x] Interface institucional e identidade visual.
- [x] Cadastro empresarial e autenticação.
- [x] Gerenciamento de sessão e proteção de rotas.
- [x] Seleção e troca de contexto empresarial.
- [x] Layout e dashboard administrativo.
- [x] Listagem e pesquisa de colaboradores.
- [x] Emissão e gerenciamento administrativo de convites.
- [x] Cadastro por convite.
- [x] Listagem, aceitação e recusa de convites recebidos.
- [x] Sincronização da sessão após atualização de vínculos.
- [x] Layout e dashboard funcional do colaborador.
- [x] Acesso aos convites pessoais nos ambientes autenticados.

- [x] Navegação para a página institucional pelas logos.
- [x] Cadastro progressivo, consulta e atualização da ficha clínica.
- [x] Integração dos indicadores de completude clínica ao dashboard.

- [x] Emissão, acompanhamento e revogação de credenciais por vínculo.
- [x] Geração, download e interface de impressão do crachá sem fotografia.
- [x] Consulta pública emergencial.

### Próximas etapas

- [ ] Integração do desligamento de colaboradores.
- [ ] Impressão física e leitura do QR Code impresso.
- [ ] Homologação geral e validação em ambiente publicado.
- [ ] Otimização de bundles, carregamento sob demanda e acessibilidade.
- [ ] Homologação de cenários adicionais de falha e recuperação.
- [ ] Proteção contra saída do formulário clínico com alterações não salvas.
- [ ] Testes automatizados, integração contínua e deploy com HTTPS.
- [ ] Evolução dos controles de segurança e privacidade.

## Documentação técnica

- [Arquitetura da aplicação](docs/architecture.md)
- [Backend e contratos da API](https://github.com/Luiz-Mujalli/vitalcode-backend)

## Autor

Desenvolvido por [Luiz Mujalli](https://github.com/Luiz-Mujalli) — projeto autoral de portfólio, com foco em engenharia de software, desenvolvimento web e arquitetura de aplicações full stack.
