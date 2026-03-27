
# Resolvo-Rotas — specs.md

## 1. Visão geral

O **Resolvo-Rotas** é uma aplicação web **PWA**, com foco principal em uso **mobile**, voltada para criação e otimização de rotas com múltiplas paradas adicionadas manualmente.

A proposta inicial do produto é simples e objetiva:

- definir uma **origem**
- definir um **destino**
- adicionar **paradas intermediárias manualmente**, uma por uma
- calcular a **melhor ordem possível** dessas paradas
- exibir de forma clara a diferença entre a ordem original e a ordem otimizada
- salvar as rotas localmente para posterior edição, consulta e reaproveitamento

A primeira versão **não** deve tentar ser um TMS, ERP logístico ou plataforma completa de despacho. O foco é construir um **núcleo confiável**, com boa experiência de uso, arquitetura limpa e espaço para evolução gradual.

---

## 2. Objetivo do produto

Entregar uma primeira versão funcional, bonita e confiável de um app de otimização de rotas, com foco em:

- **eficiência operacional**
- **economia**
- **clareza de uso**
- **experiência mobile-first**
- **base técnica sólida para expansão futura**

---

## 3. Contexto de uso

O app será utilizado majoritariamente em **celulares**, em contexto operacional, com necessidade de:

- rapidez
- boa legibilidade
- ergonomia para toque
- fluxo simples
- confiança visual
- feedbacks claros
- baixa fricção

O desktop deve funcionar bem, mas a prioridade real do produto é **smartphone**.

---

## 4. Diretrizes principais da V1

### 4.1 O que a V1 precisa fazer bem
- criar rota
- editar rota
- salvar rota
- duplicar rota
- excluir rota
- adicionar paradas manualmente
- otimizar a ordem das paradas intermediárias
- comparar ordem original vs ordem otimizada
- mostrar métricas estimadas
- persistir dados localmente
- funcionar como PWA instalável

### 4.2 O que a V1 não deve tentar resolver agora
- autenticação multiusuário
- sincronização em nuvem
- rastreamento em tempo real
- painel logístico complexo
- frota
- motorista
- prova de entrega
- importação em lote por planilha
- integração com WhatsApp
- administração pesada
- mapa operacional avançado
- despacho em tempo real

A arquitetura deve estar preparada para evolução futura, mas sem inflar o escopo agora.

---

## 5. Decisão sobre a base atual

### 5.1 Decisão estratégica
A base gerada pelo Replit **será reaproveitada**, mas não deve ser tratada como produto final.

### 5.2 O que será reaproveitado
- estrutura geral de páginas
- base visual
- layout mobile
- identidade inicial da interface
- navegação
- parte dos componentes
- ideia inicial de separação entre serviços

### 5.3 O que deve ser refeito ou endurecido
- domínio da rota
- consistência do storage
- fluxo de otimização
- fluxo de edição de rota
- invalidação de otimização após alterações
- modelo de status da rota
- comparação original vs otimizada
- PWA técnico
- limpeza estrutural do projeto
- preparação para camada de custo/distância real no futuro

### 5.4 Resumo da decisão
Não recomeçar do zero. Aproveitar a **casca** e reconstruir o **coração**.

---

## 6. Requisitos funcionais

### 6.1 Gestão de rotas
O usuário deve poder:

- criar uma nova rota
- informar nome da rota
- salvar uma rota em rascunho
- abrir uma rota salva
- editar uma rota salva
- duplicar uma rota
- excluir uma rota com confirmação

### 6.2 Estrutura da rota
Toda rota deve ter:

- **1 origem**
- **1 destino**
- **0 ou mais paradas intermediárias**

### 6.3 Regras obrigatórias da rota
- a **origem é fixa**
- o **destino é fixo**
- apenas as **paradas intermediárias** podem ser reorganizadas
- qualquer alteração em origem, destino ou paradas deve invalidar otimização anterior
- o sistema deve permitir rota direta com:
  - origem + destino
  - sem nenhuma parada intermediária

### 6.4 Paradas
O usuário deve poder:

- adicionar paradas manualmente, uma por uma
- visualizar a lista de paradas adicionadas
- editar uma parada existente
- remover uma parada
- visualizar a ordem atual das paradas antes da otimização

### 6.5 Otimização
O usuário deve poder:

- otimizar a rota
- visualizar a sequência original
- visualizar a sequência otimizada
- visualizar métricas da rota
- salvar o resultado da otimização
- voltar para edição
- reotimizar após alterações

### 6.6 Persistência
O usuário deve poder:

- fechar e reabrir a aplicação sem perder as rotas salvas
- continuar editando rotas posteriormente
- consultar rotas já criadas
- duplicar uma rota sem herdar lixo de estado antigo

---

## 7. Requisitos não funcionais

### 7.1 Idioma
A aplicação deve ser integralmente em **pt-BR**.

Inclui:
- labels
- botões
- placeholders
- mensagens de erro
- textos de apoio
- estados vazios
- toasts
- feedbacks
- resumo de rota
- mensagens de status

A arquitetura pode ser preparada para i18n futuro, mas o foco atual é **pt-BR como idioma principal e único da interface**.

### 7.2 Interface
A interface deve transmitir:

- confiança
- credibilidade
- clareza
- profissionalismo
- organização
- leveza
- modernidade

Não deve parecer:
- infantil
- exageradamente colorida
- genérica
- poluída
- “demo fake”

### 7.3 Mobile-first
A interface deve ser desenhada primeiro para celular:
- botões grandes
- boa área de toque
- leitura rápida
- navegação simples
- formulários claros
- hierarquia visual forte
- ação principal visível
- uso confortável com uma mão quando possível

### 7.4 Performance
O app deve:
- carregar rápido
- responder bem em celular
- evitar lag visual
- evitar complexidade desnecessária
- manter experiência fluida

### 7.5 Manutenibilidade
O código deve:
- ter estrutura clara
- separar domínio, UI e serviços
- evitar acoplamento desnecessário
- permitir evolução futura por agentes diferentes

---

## 8. Arquitetura desejada

### 8.1 Direção geral
A V1 deve permanecer **frontend-first**, sem backend obrigatório.

### 8.2 Stack sugerida
- React
- TypeScript
- Vite
- Tailwind CSS
- armazenamento local
- arquitetura modular de serviços

### 8.3 Separação de camadas
O projeto deve separar claramente:

- interface
- domínio
- serviços
- persistência
- otimização
- utilitários

### 8.4 Estrutura sugerida
```text
src/
  app/
  components/
  pages/
  domain/
    route/
  services/
    storage/
    routing/
  hooks/
  lib/
  utils/
```

---

## 9. Domínio da aplicação

### 9.1 Entidades principais
- `Route`
- `Stop`
- `Location`
- `RouteMetrics`
- `OptimizationResult`

### 9.2 Modelo sugerido de `Route`
- `id`
- `name`
- `createdAt`
- `updatedAt`
- `origin`
- `destination`
- `stops`
- `optimizedStops`
- `status`
- `metrics`
- `optimizationMeta`

### 9.3 Modelo sugerido de `Stop`
- `id`
- `label`
- `address`
- `notes`
- `coordinates`
- `order`

### 9.4 Modelo sugerido de `Location`
- `label`
- `address`
- `coordinates`

### 9.5 Status sugeridos de rota
Exemplo:
- `draft`
- `optimized`
- `needs_reoptimization`

### 9.6 Regras de domínio
- origem e destino nunca entram na reordenação
- paradas devem ter ordem consistente
- editar estrutura da rota invalida otimização
- métricas antigas não podem sobreviver a mudanças estruturais sem recalcular
- rota duplicada deve receber novos ids internos

---

## 10. Motor de otimização

### 10.1 Objetivo
Encontrar uma ordem melhor para as paradas intermediárias, mantendo origem e destino travados.

### 10.2 Regra central
O problema principal não é só “menor caminho entre dois pontos”, mas sim:

**qual a melhor ordem de visita das paradas intermediárias?**

### 10.3 Estratégia da V1
A primeira versão deve usar um motor modular com:

- construção de matriz de custo/distância
- heurística inicial
- refinamento simples
- cálculo de métricas
- comparação entre original e otimizada

### 10.4 Abordagem recomendada
- solução inicial com **Nearest Neighbor**
- melhoria com **2-opt**
- cálculo de custo total da sequência
- comparação de rota original vs rota otimizada

### 10.5 Regra importante
Mesmo que a V1 ainda use custo estimado ou simplificado, a arquitetura deve ficar pronta para integração futura com:
- geocodificação real
- matriz real de distância/tempo
- provedores de mapa

### 10.6 Separação recomendada
```text
src/services/routing/
  build-cost-matrix.ts
  optimize-route.ts
  route-metrics.ts
  heuristics/
    nearest-neighbor.ts
    two-opt.ts
  providers/
    static-cost-provider.ts
    future-maps-provider.ts
```

---

## 11. Fluxos principais do produto

### 11.1 Fluxo: criar rota
1. usuário inicia criação
2. informa nome
3. informa origem
4. informa destino
5. adiciona zero ou mais paradas
6. salva rascunho ou otimiza

### 11.2 Fluxo: rota direta
1. usuário informa origem
2. usuário informa destino
3. não adiciona nenhuma parada
4. sistema permite otimização/visualização da rota direta

### 11.3 Fluxo: editar rota
1. usuário abre rota existente
2. altera origem, destino ou paradas
3. sistema invalida otimização anterior
4. rota passa a exigir reotimização
5. usuário salva ou otimiza novamente

### 11.4 Fluxo: otimizar rota
1. sistema valida a rota
2. monta sequência original
3. calcula custos
4. roda otimização
5. gera sequência otimizada
6. calcula métricas
7. exibe comparação
8. usuário salva resultado ou volta para edição

### 11.5 Fluxo: duplicar rota
1. usuário duplica uma rota
2. nova rota recebe novo id
3. stops recebem novos ids
4. estado é saneado conforme regra
5. nova rota pode ser editada normalmente

---

## 12. Persistência

### 12.1 Requisito
A persistência deve ser local, confiável e previsível.

### 12.2 Objetivos
- sobreviver a refresh
- salvar rotas corretamente
- preservar integridade do domínio
- impedir inconsistências entre rota e otimização

### 12.3 Regras
- atualização estrutural invalida otimização
- métricas antigas não devem ficar após mudança estrutural
- duplicação não deve copiar ids internos antigos
- serialização e desserialização devem ser explícitas

---

## 13. PWA

### 13.1 Requisito geral
O app deve ser um **PWA real**, instalável e confortável no celular.

### 13.2 Requisitos mínimos
- manifest válido
- service worker
- ícones adequados
- comportamento instalável
- bom uso em home screen
- shell offline básico
- cache mais confiável do que o atual

### 13.3 Objetivo de UX
Ao ser instalado, o app deve parecer um **app de verdade**, não apenas um site salvo.

---

## 14. Responsabilidade dos agentes

### 14.1 Codex CLI
Responsável por:
- arquitetura
- domínio
- regras de negócio
- fluxo funcional
- serviços
- storage
- motor de otimização
- contratos de dados
- testes
- PWA técnico
- saneamento estrutural

### 14.2 Gemini CLI
Responsável por:
- interface
- layout
- UX mobile-first
- refinamento visual
- clareza de navegação
- componentes
- feedback visual
- acessibilidade prática
- consistência da experiência

### 14.3 Regra de trabalho
- Gemini não deve inventar regra de negócio
- Codex não deve quebrar UX sem necessidade
- ambos devem ler `specs.md`, `AGENTS.md` e `FRONTEND_BACKEND_CONTRACT.md`
- toda mudança estrutural deve ser registrada

---

## 15. Problemas já identificados na base atual

### 15.1 Problemas críticos
- otimização usa pseudo-distância baseada em texto
- fluxo de otimização em edição está inconsistente
- rota direta está bloqueada pela UI
- otimização e métricas podem ficar desatualizadas após edição
- comparação original vs otimizada ainda não é confiável

### 15.2 Problemas médios
- PWA ainda básico
- monorepo com excesso de ruído
- sinais visuais que prometem interação não implementada
- duplicação e status ainda frouxos

### 15.3 Conclusão
A base atual é boa para reaproveitamento visual e estrutural, mas precisa de refatoração séria no núcleo funcional.

---

## 16. Critérios de sucesso da V1

A V1 será considerada bem sucedida se:

- o app funcionar bem no celular
- a criação de rotas for simples e clara
- a edição de rotas for consistente
- a otimização respeitar origem e destino fixos
- a rota direta funcionar
- a persistência for confiável
- a comparação entre original e otimizada for clara
- o status da rota fizer sentido
- o app transmitir credibilidade
- a arquitetura ficar pronta para evolução futura

---

## 17. Fora do escopo imediato, mas previsto para o futuro

- integração com mapas reais
- geocodificação real
- matriz real de tempo/distância
- pedágios
- combustível
- importação em lote
- compartilhamento
- histórico avançado
- sincronização em nuvem
- colaboração
- múltiplos idiomas
- uso em equipe
- dashboards mais ricos

Esses pontos não devem contaminar a simplicidade e clareza da V1.

---

## 18. Resumo executivo

A estratégia do projeto é:

- manter a base visual e estrutural aproveitável do Replit
- reconstruir o núcleo funcional com mais rigor
- priorizar mobile-first e PWA
- garantir clareza de domínio
- separar bem responsabilidades entre Codex e Gemini
- entregar uma V1 enxuta, confiável e expansível

O princípio central é:

**aproveitar a casca, reconstruir o coração.**

---

## 19. Posicionamento estratégico do motor de otimização

O diferencial central do **Resolvo-Rotas** não é apenas cadastrar paradas e gerar uma sequência qualquer.

O produto deve existir para resolver um problema real de roteirizadores fracos:
**rotas aparentemente montadas, mas operacionalmente burras**.

Isso inclui casos como:
- pontos muito próximos entre si aparecendo muito distantes na sequência numérica
- blocos geográficos mal agrupados
- zigue-zague desnecessário
- retorno inútil
- cruzamentos excessivos
- entrada e saída ruins de regiões densas
- sequência que parece “aceitável”, mas que claramente poderia ser melhor

O sistema deve buscar **otimização global da rota**, e não apenas decisões locais simplistas.

---

## 20. Problema real que o produto deve resolver

O projeto deve ser guiado por um problema prático observado em apps de roteirização existentes:

- pontos geograficamente próximos são separados artificialmente na ordem da rota
- o algoritmo parece numerar as paradas sem inteligência espacial suficiente
- regiões com muitos pontos próximos não são tratadas como blocos operacionais
- a sequência final pode parecer visualmente ou operacionalmente mal feita

Exemplo do problema:
- uma parada muito próxima de outra aparece com número muito distante na sequência
- isso indica que o roteirizador não refinou bem o agrupamento espacial
- ou está usando heurística fraca
- ou está usando custo ruim
- ou está pensando de forma excessivamente local e não global

O **Resolvo-Rotas** deve ser construído para corrigir exatamente esse tipo de falha.

---

## 21. Princípio de inteligência da roteirização

O motor de otimização deve pensar da seguinte forma:

- quais paradas pertencem ao mesmo bloco espacial?
- qual a melhor ordem dentro desse bloco?
- qual a melhor forma de entrar e sair desse bloco?
- essa decisão reduz o custo total da rota?
- essa ordem está gerando cruzamento, retorno ou zigue-zague desnecessário?
- essa sequência faz sentido operacional, e não apenas matemático de forma simplista?

O sistema não deve se limitar a:

> “qual é a próxima parada aparentemente mais próxima?”

O sistema deve buscar:

> “qual sequência total gera a rota mais inteligente e eficiente possível?”

---

## 22. Regra funcional reforçada para otimização

A otimização deve obedecer simultaneamente aos seguintes princípios:

- a **origem permanece fixa**
- o **destino permanece fixo**
- apenas as **paradas intermediárias** podem ser reorganizadas
- a reorganização deve minimizar o **custo total da sequência**
- o sistema deve tentar reduzir:
  - retorno desnecessário
  - zigue-zague
  - cruzamentos inúteis
  - separação artificial de pontos vizinhos
  - ordens sem lógica espacial clara
- o sistema deve favorecer:
  - agrupamento coerente de pontos próximos
  - sequência mais natural dentro de regiões densas
  - entrada e saída mais eficientes dos blocos de paradas

---

## 23. Regra de agrupamento espacial

O sistema deve tratar regiões com várias paradas próximas como **agrupamentos operacionais relevantes**.

Isso significa que o motor deve ser capaz de melhorar casos onde:
- várias paradas estão no mesmo bairro, quarteirão, corredor ou micro-região
- a numeração proposta separa artificialmente esses pontos
- a ordem de visita dentro do grupo está ruim
- a saída do grupo está mal posicionada

Objetivo:
- reduzir ordens burras dentro de microblocos
- melhorar a sequência local sem perder a eficiência global

---

## 24. Estratégia técnica desejada para o motor

A arquitetura do motor deve ser preparada para uma otimização em camadas:

### 24.1 Camada de custo
O sistema deve operar com uma **matriz de custo** entre os pontos da rota.

Esse custo deve ser preparado para refletir, idealmente:
- tempo estimado
- distância real
- malha viária
- sentido de vias
- retornos
- custo operacional do deslocamento

### 24.2 Solução inicial
A primeira solução pode ser construída com uma heurística inicial, desde que não seja ingênua demais.

Exemplos aceitáveis:
- nearest neighbor melhorado
- nearest insertion
- cheapest insertion

### 24.3 Refinamento obrigatório
A primeira solução não deve ser tratada como resultado final automaticamente.

O sistema deve aplicar refinamentos para melhorar a rota, como por exemplo:
- `2-opt`
- `swap`
- `relocate`
- outras melhorias locais compatíveis com a arquitetura

O objetivo do refinamento é detectar e corrigir:
- blocos mal organizados
- trechos que poderiam ser invertidos
- paradas fora de posição
- sequências que geram trajeto pior do que o necessário

---

## 25. Proibição de custo artificial simplista como núcleo definitivo

O sistema não deve ser tratado como concluído se a otimização depender apenas de:
- pseudo-distância por texto
- ordem de entrada
- aproximação arbitrária
- custo sem relação com deslocamento real

Durante fases iniciais de estruturação, aproximações podem existir temporariamente apenas como suporte de arquitetura.

Porém, o produto deve nascer com estrutura pronta para migração para **custo real por rede viária**.

---

## 26. Preparação para custo real por malha viária

A arquitetura do projeto deve prever integração futura com provedores reais de rota e custo.

Exemplos de provedores possíveis no futuro:
- OSRM
- Valhalla
- GraphHopper
- Google Maps
- Mapbox

A implementação atual pode começar modular, mas deve deixar explícito:
- onde entra a geocodificação
- onde entra a matriz real de custo
- onde entra o cálculo de tempo/distância
- onde o provider pode ser trocado sem reescrever o frontend

---

## 27. Critério de qualidade da otimização

Uma rota não será considerada boa apenas porque:
- existe uma sequência
- o mapa foi desenhado
- o sistema numerou as paradas

Uma rota será considerada boa quando:
- a sequência fizer sentido espacial
- os blocos de paradas próximas forem tratados com coerência
- a ordem evitar decisões operacionalmente burras
- a entrada e saída de regiões fizer sentido
- a rota final parecer de fato inteligente ao olhar humano operacional

---

## 28. Diferencial de produto

O diferencial do **Resolvo-Rotas** deve ser:

> produzir uma sequência operacionalmente inteligente, corrigindo agrupamentos ruins, ordens ilógicas, zigue-zague e separações absurdas entre pontos vizinhos.

O produto não deve ser apenas:
- um organizador de paradas
- um app bonito com mapa
- um gerador de ordem qualquer

O produto deve ser:
- um motor de decisão melhor
- um roteirizador mais inteligente
- uma ferramenta que evita rotas burras e mal refinadas

---

## 29. Impacto direto no desenvolvimento

Essas diretrizes impactam diretamente a implementação:

### 29.1 Codex CLI
Deve ser responsável por:
- definir o motor de otimização
- estruturar matriz de custo
- implementar heurística inicial
- implementar refinamento
- proteger o domínio
- preparar a troca futura para provedores reais

### 29.2 Gemini CLI
Deve ser responsável por:
- apresentar de forma clara a diferença entre ordem original e otimizada
- destacar ganhos reais da reorganização
- mostrar agrupamentos de forma compreensível
- evitar UX que masque uma lógica ruim com interface bonita

### 29.3 Regra de alinhamento
O frontend nunca deve “fingir inteligência” visualmente.
A apresentação visual deve refletir o comportamento real do motor de otimização.

---

## 30. Resumo estratégico reforçado

O **Resolvo-Rotas** está sendo construído para resolver falhas reais de roteirização observadas em ferramentas existentes.

A missão da V1 não é apenas:
- criar rota
- salvar rota
- mostrar sequência

A missão da V1 é:
- organizar paradas manualmente
- otimizar com lógica mais inteligente
- evitar agrupamentos ruins
- reduzir ordens sem sentido espacial
- entregar um resultado que pareça realmente melhor, inclusive ao olhar operacional humano

Princípio final:

**não basta montar uma rota; é preciso montar uma rota que faça sentido.**

---

## 31. Progress Tracker

> Este bloco é **append-only**. Cada sessão de trabalho relevante deve acrescentar uma nova entrada no topo. Não apagar histórico antigo.

### Formato
```md
### YYYY-MM-DD HH:MM — Agente
- Objetivo da sessão:
- O que foi feito:
- Arquivos alterados:
- Riscos / observações:
- Próximo passo sugerido:
- Status das milestones afetadas:
```

### Entradas

### 2026-03-27 12:08 — Codex
- Objetivo da sessão: importar a base do Replit para a raiz do workspace e preparar o projeto para publicação no repositório GitHub recém-criado.
- O que foi feito: extração do export `.zip` na raiz do projeto; preservação da documentação existente; exclusão do `.git` interno do export; revisão inicial da estrutura importada; ajuste do `.gitignore` para impedir versionamento de artefatos locais do ambiente.
- Arquivos alterados: `.gitignore`, `specs.md`
- Riscos / observações: a pasta importada trouxe ruídos locais do ambiente Replit; o projeto ainda precisa ser inicializado em Git nesta pasta e revisado antes do primeiro push.
- Próximo passo sugerido: inicializar o repositório local, conectar o remote `origin`, revisar o conjunto versionado e publicar o primeiro commit.
- Status das milestones afetadas: M1 em andamento, M9 em andamento.

### 2026-03-27 00:00 — Planejamento inicial
- Objetivo da sessão: consolidar direção do projeto após análise da base gerada pelo Replit.
- O que foi feito: decisão de reaproveitar a base visual e reescrever o núcleo funcional; definição inicial de arquitetura, milestones, responsabilidades entre Codex e Gemini e reforço da estratégia do motor de otimização.
- Arquivos alterados: `specs.md`, `AGENTS.md`, `MILESTONES.md`, `ARCHITECTURE.md`, `FRONTEND_BACKEND_CONTRACT.md`
- Riscos / observações: a base atual não pode ser tratada como produto pronto; pseudo-distância e fluxo de otimização precisam ser substituídos.
- Próximo passo sugerido: limpar estrutura do projeto e iniciar refatoração de domínio + storage.
- Status das milestones afetadas: M1 planejada, M2 planejada, M3 planejada, M4 planejada.
