# VitalCode | Arquitetura do frontend

## 1. Escopo

A aplicação React é a camada de apresentação da VitalCode. Consome a API REST e não acessa diretamente o banco de dados. Este documento descreve a arquitetura do escopo final implementado.

A arquitetura atual contempla interfaces institucionais, autenticação, gerenciamento de sessão, seleção empresarial, ambientes administrativos e do colaborador, além dos fluxos de emissão, cadastro e gerenciamento de convites empresariais e gerenciamento da ficha clínica, credenciais emergenciais e consulta pública.

## 2. Organização e dependências

A estrutura combina separação por responsabilidade com subdivisões por domínio em services, validators e componentes especializados. Páginas compõem componentes, coordenam interações e utilizam services. Services autenticados utilizam o cliente HTTP compartilhado; o módulo emergencial utiliza cliente público independente. Componentes genéricos de UI não devem depender de regras de negócio específicas.

```mermaid
flowchart LR
    P[Pages] --> C[Components]
    P --> S[Services]
    P --> V[Validators]
    P --> H[Hooks / Context]
    H --> S
    S --> A[Cliente HTTP]
    A --> B[Backend]
```

Novas subdivisões devem ser introduzidas quando houver responsabilidades concretas, evitando diretórios vazios e abstrações prematuras.

## 3. Sessão e autorização

O AuthProvider mantém usuário, vínculos, identificador do vínculo ativo, estado de carregamento e erro de sessão. O vínculo ativo é derivado dos vínculos disponíveis.

A restauração consulta a identidade autenticada na API e resolve o vínculo selecionado. O logout remove os dados locais de sessão; respostas de autenticação inválida podem acionar o evento `vitalcode:unauthorized`.

A operação `refreshSession` permite consultar novamente a identidade e os vínculos autenticados, sincronizando o contexto após alterações confirmadas pela API.

### 3.1. Resolução do contexto empresarial

```mermaid
flowchart TD
    A[Login ou restauração] --> B[Identidade e vínculos da API]
    B --> C{Quantidade de vínculos}
    C -->|Zero| D[Sem vínculo]
    C -->|Um| E[Vínculo ativo]
    C -->|Mais de um| F{Vínculo válido selecionado?}
    F -->|Não| G[Seleção empresarial]
    F -->|Sim| E
    G --> E
    E --> H{Papel}
    H -->|admin| I[Área administrativa]
    H -->|employee| J[Área do colaborador]
    H -->|Outro| K[Acesso negado]
```

`ProtectedRoute` controla a navegação conforme autenticação, vínculo e papel. `getAuthenticatedRoute` centraliza a escolha do destino autenticado padrão.

Fluxos específicos, como o login originado de um convite, podem direcionar o usuário para o gerenciamento de convites recebidos, independentemente da quantidade de vínculos existentes.

### 3.2. Identidade global e contexto empresarial

A arquitetura distingue funcionalidades pertencentes à identidade autenticada de funcionalidades condicionadas ao vínculo empresarial ativo.

| Contexto | Responsabilidades |
| --- | --- |
| Identidade global | Sessão, dados do usuário, convites pessoais recebidos e ficha clínica. |
| Contexto empresarial | Empresa selecionada, papel, permissões e funcionalidades associadas ao vínculo. |

A rota `/my-invitations` exige autenticação, mas não exige vínculo empresarial ativo nem papel específico.

As rotas administrativas e do colaborador exigem um vínculo ativo com o papel correspondente.

Nenhum controle no navegador substitui a autorização da API. O armazenamento local de sessão está sujeito à exposição a scripts maliciosos.

## 4. Integração HTTP e estados de interface

Os services encapsulam os endpoints por domínio. As páginas devem tratar carregamento, sucesso, ausência de dados e erros.

Consultas que acompanham o ciclo de vida da página podem utilizar `AbortController`, como ocorre na listagem administrativa de convites e no carregamento da ficha clínica.

Operações de escrita devem evitar submissões duplicadas e atualizar os dados exibidos após confirmação da API.

Os fluxos de gerenciamento de convites utilizam estados de processamento e notificações para comunicar o resultado das operações ao usuário.

A aceitação de um convite exige atenção à sincronização da sessão, pois a confirmação da operação de escrita e a atualização dos dados autenticados são etapas distintas.

Uma falha na atualização da sessão não implica necessariamente falha na operação de negócio anteriormente confirmada pela API.

Os validadores locais melhoram a experiência, sem substituir os schemas do backend. Os contratos devem ser conferidos antes de implementar novos fluxos.

## 5. Convites empresariais

A emissão administrativa, a geração do link, o cadastro por convite e o gerenciamento dos convites recebidos estão integrados à interface.

### 5.1. Fluxo de ingresso empresarial

```mermaid
flowchart TD
    A[Link de convite] --> B{Possui conta?}
    B -->|Não| C[Cadastro por convite]
    C --> D[Login]
    B -->|Sim| D
    D --> E[Convites recebidos]
    E --> F{Decisão}
    F -->|Aceitar| G[API cria ou reativa vínculo]
    G --> H[refreshSession]
    H --> I[Redirecionamento conforme vínculos]
    F -->|Recusar| J[Atualizar lista]
```

O cadastro não equivale à aceitação. A criação da identidade e a associação empresarial constituem operações distintas.

O destinatário deve estar autenticado para consultar e processar seus convites. A aceitação e a recusa dependem de uma decisão explícita do usuário.

Expiração, titularidade, estado do convite e elegibilidade são verificados no backend. O token original não deve ser registrado em logs.

### 5.2. Acesso aos convites pessoais

O gerenciamento de convites recebidos pertence à identidade global do usuário, não ao vínculo empresarial selecionado.

A interface disponibiliza pontos de acesso nos seguintes ambientes:

- Página de ausência de vínculo empresarial.
- Página de seleção empresarial.
- Sidebar administrativa.
- Sidebar do colaborador.
- Dashboard do colaborador.
- Fluxo de autenticação originado de um convite.

Essa organização permite que usuários já vinculados a uma empresa recebam e processem convites de outros contextos empresariais.

### 5.3. Separação de responsabilidades

Os convites enviados pertencem ao contexto administrativo da empresa.

Os convites recebidos pertencem à identidade autenticada do destinatário.

A separação entre essas responsabilidades é representada pelas rotas `/admin/invitations` e `/my-invitations`, respectivamente.

A interface não deve permitir que a seleção de uma empresa altere a identidade utilizada pela API para determinar os convites pessoais disponíveis.

## 6. Ambientes autenticados e navegação

### 6.1. Layouts especializados

A aplicação possui layouts independentes para os ambientes administrativo e do colaborador.

```mermaid
flowchart TD
    A[ProtectedRoute] --> B{Papel do vínculo ativo}
    B -->|admin| C[AdminLayout]
    B -->|employee| D[EmployeeLayout]
    C --> E[AdminHeader]
    C --> F[AdminSidebar]
    C --> G[Outlet administrativo]
    D --> H[EmployeeHeader]
    D --> I[EmployeeSidebar]
    D --> J[Outlet do colaborador]
    G --> K[Páginas administrativas]
    J --> L[Páginas do colaborador]
```

Cada layout concentra a estrutura compartilhada de navegação e apresentação de seu respectivo ambiente.

Os componentes de cabeçalho apresentam informações da identidade autenticada. As sidebars apresentam a empresa selecionada, os destinos disponíveis e as ações de troca de contexto e encerramento da sessão.

Os layouts utilizam o identificador do vínculo ativo como chave do `Outlet`, permitindo reinicializar a árvore de páginas quando ocorre uma alteração do contexto empresarial.

### 6.2. Ambiente administrativo

O ambiente administrativo contempla:

- Dashboard administrativo.
- Listagem e pesquisa de colaboradores.
- Emissão e acompanhamento de convites empresariais.
- Acesso aos convites pessoais do administrador.
- Troca de contexto empresarial, quando aplicável.

As funcionalidades administrativas devem respeitar o isolamento entre empresas e as permissões verificadas pela API.

### 6.3. Ambiente do colaborador

O ambiente do colaborador contempla:

- Dashboard personalizado com informações da sessão.
- Identificação da empresa e do papel no vínculo ativo.
- Exibição do cargo, quando disponibilizado pela API.
- Acesso aos convites pessoais.
- Cadastro, consulta e atualização da ficha clínica.
- Acompanhamento dinâmico da completude clínica.
- Navegação responsiva.
- Troca de contexto empresarial, quando aplicável.

O dashboard utiliza os dados disponíveis no contexto de autenticação, evitando requisições adicionais destinadas exclusivamente à apresentação dessas informações.

O dashboard consulta o status clínico em endpoint específico, sem carregar o conteúdo integral da ficha. A ficha clínica pode ser acessada pela sidebar ou pelo card correspondente. O dashboard consulta também as credenciais do vínculo ativo, apresenta a quantidade de credenciais ativas e oferece acesso ao gerenciamento.

Indicadores clínicos e estados de credenciais não devem ser simulados como dados reais.

### 6.4. Reutilização

Os layouts especializados compartilham componentes genéricos de interface, tokens visuais e o contexto de autenticação.

A manutenção de componentes específicos para cada papel permite evoluir as responsabilidades de cada ambiente sem introduzir abstrações prematuras.

## 7. Ficha clínica e credenciais emergenciais

### 7.1. Identidade e titularidade clínica

A ficha clínica pertence à identidade global do usuário, independentemente do vínculo empresarial selecionado. A interface de gerenciamento utiliza a rota protegida `/employee/clinical-profile` e o layout do colaborador.

A API identifica o titular pela autenticação, sem receber identificadores de usuários ou empresas para determinar a titularidade das operações clínicas individuais. A gestão administrativa apresenta somente informações autorizadas, como a completude, sem expor o conteúdo clínico individual.

### 7.2. Organização do módulo clínico

| Arquivo | Responsabilidade |
| --- | --- |
| `EmployeeClinicalProfilePage.jsx` | Coordenação do formulário, carregamento, persistência e estados. |
| `ClinicalFormSection.jsx` | Estrutura visual reutilizável das seções. |
| `ClinicalInformationField.jsx` | Seleção de respostas e apresentação condicional de descrições. |
| `ClinicalProfileStatus.jsx` | Apresentação dos estados retornados pela API. |
| `clinicalProfileService.js` | Encapsulamento das operações HTTP clínicas. |
| `clinicalProfileSchema.js` | Validação e normalização dos dados. |

### 7.3. Contratos HTTP

| Método | Endpoint | Responsabilidade |
| --- | --- | --- |
| GET | `/clinical-profile/me` | Consultar a própria ficha. |
| POST | `/clinical-profile/me` | Criar a ficha. |
| PATCH | `/clinical-profile/me` | Atualizar a ficha existente. |
| GET | `/clinical-profile/me/status` | Consultar existência, completude e elegibilidade clínica. |

As operações utilizam o cliente HTTP compartilhado, responsável pela inclusão do token de autenticação.

### 7.4. Formulário e representação das informações

O formulário contempla tipo sanguíneo, alergias, medicamentos, condições de saúde, histórico cirúrgico, nome e telefone do contato de emergência.

| Estado da resposta | Representação persistida |
| --- | --- |
| Não respondido | Valor nulo. |
| Resposta positiva | Descrição fornecida pelo usuário. |
| Resposta negativa | Texto padronizado de ausência da condição. |
| Desconhecimento | Texto explícito de desconhecimento. |

A interface reconstrói as seleções a partir dos valores persistidos. A seleção de tipo sanguíneo admite `Não sei`. React Hook Form gerencia o formulário e Zod valida e normaliza os dados, convertendo strings vazias em valores nulos. A validação local não substitui a validação do backend.

### 7.5. Carregamento e persistência

A página consulta inicialmente o status clínico. Se houver ficha, consulta seu conteúdo e inicializa o formulário; caso contrário, apresenta campos vazios. O salvamento utiliza POST ou PATCH conforme a existência da ficha.

Após confirmação da persistência, o formulário é sincronizado com a resposta da API e o status é consultado novamente. Uma falha nessa consulta posterior não invalida a escrita confirmada.

As consultas de carregamento utilizam `AbortController`. A interface trata carregamento, processamento, sucesso e falha e impede novas submissões pelo formulário durante a escrita.

```mermaid
flowchart TD
    A[Acessar ficha clínica] --> B[Consultar status clínico]
    B --> C{Ficha existente?}
    C -->|Não| D[Inicializar formulário vazio]
    C -->|Sim| E[Consultar ficha clínica]
    E --> F[Inicializar formulário com dados persistidos]
    D --> G[Preenchimento e edição]
    F --> G
    G --> H[Validação e normalização]
    H --> I{Ficha existente?}
    I -->|Não| J[POST - Criar ficha]
    I -->|Sim| K[PATCH - Atualizar ficha]
    J --> L[Confirmação da persistência]
    K --> L
    L --> M[Sincronizar formulário]
    M --> N[Consultar status atualizado]
    N --> O[Apresentar completude clínica]
```

### 7.6. Completude e integração com o dashboard

O endpoint de status disponibiliza `clinical_profile_exists`, `clinical_profile_complete` e `credential_eligible`.

A interface representa os estados de ficha não cadastrada, incompleta e completa, tratando carregamento e indisponibilidade separadamente. O dashboard consulta o status ao ser carregado, sem solicitar o conteúdo integral da ficha.

A completude é determinada pela API, não representa avaliação de saúde ou aptidão e não exige conhecimento do tipo sanguíneo. O preenchimento progressivo permite salvar fichas incompletas; a emissão permanece condicionada às validações do backend.

### 7.7. Privacidade e limites de exposição

Os dados clínicos permanecem no estado local da página durante sua utilização, sem integrar o contexto global de autenticação ou o armazenamento local do navegador.

A interface informa a finalidade emergencial dos dados e a possibilidade de consulta por quem possui uma credencial válida. A autorização e os limites de exposição são responsabilidades da API. A implementação não equivale à conformidade com a LGPD nem à aprovação para uso de dados reais em produção.

### 7.8. Credenciais emergenciais — integração implementada

Cada vínculo admite até duas credenciais ativas. A interface representa os estados retornados pela API e permite emissão e revogação conforme as permissões, com indicadores de elegibilidade, vagas e histórico.

As duas credenciais são independentes; o uso principal ou reserva é uma escolha do titular, sem presumir um campo de tipo.

O token original é disponibilizado na emissão e não é recuperável pela listagem. O modal de emissão apresenta o crachá, permite download e impressão e informa que o QR Code não poderá ser recuperado posteriormente. O crachá utiliza nome, papel, cargo do vínculo, empresa e QR Code, sem fotografia.

Credenciais revogadas não podem ser reativadas; uma substituição exige nova emissão. A consulta emergencial depende das validações de estado realizadas pelo backend.

### 7.9. Consulta pública emergencial

A página `src/pages/emergency/EmergencyPage.jsx` é acessível sem login. O service `src/services/emergency/emergencyService.js` consulta `GET /emergency/:token` com uma instância Axios independente do cliente autenticado, evitando o envio do JWT e os efeitos de interceptação da sessão.

```mermaid
flowchart TD
    A[Leitura do QR Code] --> B[Pagina publica]
    B --> C[Service emergencial]
    C --> D[API valida token e estados]
    D -->|200| E[Informacoes essenciais]
    D -->|Erro| F[Estado de indisponibilidade]
```

O carregamento é cancelável por `AbortController`; a troca de token deve invalidar o estado anterior para evitar apresentação de dados de outra credencial. A interface trata carregamento, erros HTTP e falhas de comunicação, com atualização dos dados mediante nova consulta.

| Componente em `src/components/emergency/` | Responsabilidade |
| --- | --- |
| `EmergencyHeader.jsx` | Cabeçalho da consulta |
| `EmergencyPatientCard.jsx` | Identificação do colaborador e vínculo |
| `EmergencyBloodType.jsx` | Destaque do tipo sanguíneo |
| `EmergencyClinicalSection.jsx` | Apresentação das informações clínicas |
| `EmergencyContactCard.jsx` | Contato emergencial e ação de ligação |
| `EmergencyAccessError.jsx` | Estados de erro e indisponibilidade |
| `EmergencyFooter.jsx` | Rodapé e orientações |

`src/utils/emergency/emergencyFormatters.js` concentra funções de formatação. A apresentação prioriza dispositivos móveis e leitura imediata, sem exigir abertura de seções clínicas. Os dados são autodeclarados; a validade da credencial não representa validação médica.

O contrato de sucesso contém `employee`, `company`, `clinical_profile` e `emergency_contact` dentro de `data`. Credenciais inválidas ou revogadas retornam HTTP 404 genérico. O frontend não determina a validade da credencial por conta própria.

## 8. Identidade visual e acessibilidade

Os tokens definidos em `src/styles/global.css` centralizam a paleta, tipografia e gradientes.

Componentes de UI devem preservar consistência visual, estados de foco, rótulos acessíveis e comportamento responsivo.

Os ambientes administrativo e do colaborador utilizam a mesma identidade visual, com menus laterais adaptáveis a dispositivos móveis, cabeçalhos contextualizados e componentes de apresentação reutilizáveis.

Protótipos orientam a apresentação, mas não definem contratos de dados nem permissões.

As logos utilizadas na navegação direcionam para a página institucional por meio do React Router, preservando a sessão autenticada. O formulário clínico utiliza agrupamento semântico, opções acessíveis por teclado, mensagens contextuais de validação e seções responsivas.

### 8.1. Animações e experiência visual

A infraestrutura de movimento utiliza CSS nativo em `src/styles/animations.css`, com tokens de duração, distância e easing, classes reutilizáveis de entrada e atrasos escalonados. O hook `src/hooks/useScrollReveal.js` utiliza `IntersectionObserver` para revelar elementos durante a rolagem, incluindo elementos responsivos inicialmente ocultos.

A landing page possui entradas animadas e transições de opacidade nos carrosséis mobile. As telas de autenticação utilizam animações de entrada; os layouts autenticados preservam sidebar e cabeçalho durante a navegação, animando o conteúdo principal conforme o `pathname`. Botões e modais de credenciais possuem feedback visual. A preferência `prefers-reduced-motion` é respeitada pelas classes de animação. A consulta pública emergencial prioriza a leitura imediata, sem animações de entrada.

A revisão local incluiu responsividade, navegação por teclado, regressão funcional, ESLint e build. A integração HTTP no preview de produção não foi confirmada; o teste local funcional foi realizado no ambiente de desenvolvimento.

## 9. Build e hospedagem

O Vite produz a distribuição estática em `dist/`. O código-fonte, lockfile e configurações são versionados; dependências instaladas, arquivos locais de ambiente e artefatos de build devem permanecer fora do Git.

A validação atual utiliza análise estática com ESLint, build de produção e testes funcionais manuais em ambiente local.

A hospedagem requer HTTPS, configuração de CORS e encaminhamento de rotas da SPA ao documento de entrada quando aplicável.

## 10. Segurança e limites

O frontend é um ambiente não confiável para decisões de autorização. Variáveis públicas de ambiente não devem conter segredos.

A proteção de rotas e a organização da interface não impedem que requisições sejam realizadas diretamente contra a API. O backend permanece responsável pela validação da identidade, dos vínculos, dos papéis e da titularidade dos recursos.

Os fluxos de convites devem preservar a separação entre a identidade autenticada e o contexto empresarial selecionado.

Tokens de convite devem ser tratados como informações sensíveis. Sua exposição em URLs exige atenção ao histórico de navegação, logs, compartilhamento de links e referências encaminhadas a terceiros.

A consulta emergencial utiliza credencial de posse, não identificação do socorrista. A tela pública utiliza cliente HTTP independente e política de referência para reduzir exposição. Deve evitar persistência desnecessária de dados clínicos, exposição de tokens a terceiros e recursos de rastreamento incompatíveis com sua finalidade.

O MVP é destinado a dados fictícios. A adequação à LGPD e a segurança operacional exigem avaliação adicional antes de qualquer utilização real.

## 11. Validação e homologação

A validação funcional realizada durante o desenvolvimento contempla:

- Autenticação e restauração de sessão.
- Seleção e troca de contexto empresarial.
- Restrições de navegação conforme o papel.
- Emissão e processamento de convites empresariais.
- Cadastro de usuários convidados.
- Atualização dos vínculos após aceitação de convites.
- Isolamento dos convites pessoais entre usuários.
- Navegação administrativa e do colaborador.
- Responsividade dos ambientes autenticados.
- Navegação para a página institucional pelas logos.
- Cadastro progressivo, consulta e edição de fichas clínicas.
- Reconstrução das respostas e persistência do tipo sanguíneo desconhecido.
- Validação do contato emergencial.
- Transições de completude e integração com os dashboards.
- Isolamento de informações clínicas entre usuários autenticados.
- Restrição de acesso sem autenticação e de exposição clínica administrativa.
- Prevenção de submissões simultâneas pelo formulário.
- Indisponibilidade da API e recuperação do carregamento clínico.
- Responsividade do formulário clínico.
- Emissão, listagem, limite e revogação de credenciais por vínculo.
- Download e prévia de impressão do crachá, incluindo cargo do vínculo.
- Consulta pública, atualização, integração com API e estados de erro.
- Análise estática e build de produção.

Os testes manuais realizados não substituem testes automatizados, auditorias de segurança ou avaliações de conformidade.

## 12. Referências internas

- [README do frontend](../README.md)
- [Demonstração visual da aplicação](../README.md#demonstração-da-aplicação)
- [VitalCode Backend](https://github.com/Luiz-Mujalli/vitalcode-backend)
