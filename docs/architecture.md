# VitalCode | Arquitetura do frontend

## 1. Escopo

A aplicação React é a camada de apresentação da VitalCode. Consome a API REST e não acessa diretamente o banco de dados. Este documento distingue a arquitetura existente das decisões previstas para os próximos módulos.

## 2. Organização e dependências

A estrutura combina separação por responsabilidade com subdivisões por domínio em services, validators e componentes especializados. Páginas compõem componentes, coordenam interações e utilizam services. Services utilizam o cliente HTTP compartilhado. Componentes genéricos de UI não devem depender de regras de negócio específicas.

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

O AuthProvider mantém usuário, vínculos, identificador do vínculo ativo, estado de carregamento e erro de sessão. O vínculo ativo é derivado dos vínculos disponíveis. A restauração consulta a identidade autenticada na API e resolve o vínculo selecionado. O logout remove os dados locais de sessão; respostas de autenticação inválida podem acionar o evento `vitalcode:unauthorized`.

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

`ProtectedRoute` controla a navegação conforme autenticação, vínculo e papel. `getAuthenticatedRoute` centraliza a escolha do destino autenticado. Nenhum controle no navegador substitui a autorização da API. O armazenamento local de sessão deve ser avaliado quanto à exposição a scripts maliciosos e à estratégia futura de autenticação.

## 4. Integração HTTP e estados de interface

Os services encapsulam os endpoints por domínio. As páginas devem tratar carregamento, sucesso, ausência de dados e erros. Consultas que acompanham o ciclo de vida da página podem utilizar `AbortController`, como ocorre na listagem administrativa de convites. Operações de escrita devem evitar submissões duplicadas e atualizar os dados exibidos após confirmação da API.

Os validadores locais melhoram a experiência, sem substituir os schemas do backend. Os contratos devem ser conferidos antes de implementar novos fluxos.

## 5. Convites empresariais

A emissão administrativa e a geração do link já estão implementadas. O fluxo a seguir representa a integração planejada para o destinatário:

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

O cadastro não equivale à aceitação. A página de convites recebidos deve exigir autenticação, mas não um vínculo prévio. Expiração, titularidade e elegibilidade são verificadas no backend. O token original não deve ser registrado em logs.

## 6. Ficha clínica e credenciais — integração planejada

A ficha clínica pertence à identidade global do colaborador. A gestão administrativa deve apresentar somente informações autorizadas, como a completude, sem expor o conteúdo clínico individual. A completude é determinada pela API, não representa avaliação de saúde ou aptidão e não exige conhecimento do tipo sanguíneo.

A interface deverá distinguir campos não respondidos de respostas explícitas de ausência ou desconhecimento, respeitando os contratos de validação existentes. Indicadores percentuais devem ser definidos em conjunto com as regras do backend.

Cada vínculo admite até duas credenciais ativas. A interface deverá representar os estados retornados pela API e permitir emissão e revogação conforme as permissões. A distinção visual entre usual e reserva deverá respeitar os metadados efetivamente disponíveis; não se presume um campo de tipo ainda não confirmado.

O token original é disponibilizado na emissão e não é recuperável pela listagem. A geração e o download do crachá deverão considerar essa restrição. Credenciais revogadas não podem ser reativadas; uma substituição exige nova emissão. A consulta emergencial depende das validações de estado realizadas pelo backend.

## 7. Identidade visual e acessibilidade

Os tokens definidos em `src/styles/global.css` centralizam a paleta, tipografia e gradientes. Componentes de UI devem preservar consistência visual, estados de foco, rótulos acessíveis e comportamento responsivo. Protótipos orientam a apresentação, mas não definem contratos de dados nem permissões.

## 8. Build e evolução

O Vite produz a distribuição estática em `dist/`. O código-fonte, lockfile e configurações são versionados; dependências instaladas, arquivos locais de ambiente e artefatos de build devem permanecer fora do Git.

A evolução prevê carregamento de páginas sob demanda, análise do tamanho dos bundles, testes automatizados e integração contínua. O futuro deploy deverá utilizar HTTPS, configurar CORS e encaminhar rotas da SPA ao documento de entrada quando aplicável.

## 9. Segurança e limites

O frontend é um ambiente não confiável para decisões de autorização. Variáveis públicas de ambiente não devem conter segredos. A consulta emergencial utiliza credencial de posse, não identificação do socorrista. A futura tela pública deve evitar persistência desnecessária de dados clínicos, exposição de tokens a terceiros e recursos de rastreamento incompatíveis com sua finalidade.

O MVP é destinado a dados fictícios. A adequação à LGPD e a segurança operacional exigem avaliação adicional antes de qualquer utilização real.

## 10. Referências internas

- [README do frontend](../README.md)
- [VitalCode Backend](https://github.com/Luiz-Mujalli/vitalcode-backend)
