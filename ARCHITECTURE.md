# Resolvo-Rotas — ARCHITECTURE.md

## 1. Objetivo

Este documento descreve a arquitetura-alvo da V1 do Resolvo-Rotas, considerando:

- reaproveitamento parcial da base gerada pelo Replit
- refatoração séria do núcleo funcional
- separação entre domínio, serviços e interface
- evolução futura para custo real por malha viária

A premissa central é:

**aproveitar a casca, reconstruir o coração.**

---

## 2. Princípios arquiteturais

- frontend-first
- mobile-first
- PWA como prioridade
- domínio explícito
- baixa dependência de decisões escondidas em componentes
- serviços especializados
- contratos previsíveis
- possibilidade de trocar provider de custo/rota no futuro
- documentação como parte da arquitetura, não como apêndice

---

## 3. Estrutura sugerida do projeto

```text
src/
  app/
  components/
  pages/
  domain/
    route/
      types.ts
      route-status.ts
      route-factory.ts
      route-guards.ts
      route-normalizers.ts
      route-invalidation.ts
  services/
    storage/
      routes-storage.ts
      routes-storage-mappers.ts
      routes-storage-schema.ts
    routing/
      types.ts
      build-route-points.ts
      build-cost-matrix.ts
      route-metrics.ts
      optimize-route.ts
      compare-routes.ts
      heuristics/
        nearest-neighbor.ts
        two-opt.ts
        relocate.ts
        swap.ts
      providers/
        routing-provider.ts
        static-cost-provider.ts
        future-maps-provider.ts
  hooks/
  lib/
  utils/
```

Observação:
- `relocate.ts` e `swap.ts` podem entrar na V1 ou em uma fase logo após o núcleo estar estável.
- a estrutura exata pode variar, mas os papéis das camadas devem permanecer claros.

---

## 4. Camadas do sistema

## 4.1 Interface
Responsável por:
- telas
- componentes visuais
- formulários
- estados de loading / erro / sucesso
- navegação
- experiência do usuário

A interface não deve conter regra complexa de otimização nem domínio crítico espalhado.

## 4.2 Domínio
Responsável por:
- entidades
- regras invariantes
- normalização
- invalidação de otimização
- factories e guards

O domínio é o lugar onde ficam as regras do tipo:
- origem e destino são fixos
- somente paradas intermediárias podem ser reordenadas
- mudança estrutural invalida otimização
- duplicação precisa saneamento

## 4.3 Serviços
Responsáveis por:
- persistência
- roteirização
- cálculo de métricas
- comparação entre rota original e otimizada
- integração futura com providers reais

## 4.4 Utilitários
Responsáveis por:
- helpers puros
- formatação
- suporte genérico
- código que não carrega regra central do negócio

---

## 5. Fluxo arquitetural principal

### Criar rota
UI → domínio → storage

### Editar rota
UI → domínio (invalidação se houver mudança estrutural) → storage

### Otimizar rota
UI → domínio (validação) → routing service → optimization result → storage / tela de resultado

### Abrir rota existente
storage → deserialize → domínio → UI

---

## 6. Domínio da rota

## 6.1 Entidades
As entidades principais são:
- `Route`
- `Location`
- `Stop`
- `RouteMetrics`
- `OptimizationResult`

## 6.2 Status de rota
Sugestão inicial:
- `draft`
- `optimized`
- `needs_reoptimization`

### Significado
- `draft`: rota em construção ou edição ainda não consolidada como otimizada
- `optimized`: rota com resultado de otimização consistente com o estado atual
- `needs_reoptimization`: rota foi alterada após otimização e o resultado anterior não é mais confiável

## 6.3 Regras invariantes
Estas regras devem ser protegidas no domínio:

- origem é obrigatória para otimização
- destino é obrigatório para otimização
- rota pode ter zero ou mais paradas intermediárias
- rota direta é válida
- origem nunca pode ser reordenada
- destino nunca pode ser reordenado
- mudança estrutural invalida otimização anterior
- métricas antigas não podem sobreviver silenciosamente após mudança estrutural

---

## 7. Storage

## 7.1 Objetivo
Persistir rotas localmente com previsibilidade e integridade.

## 7.2 Regras
- serialização explícita
- desserialização explícita
- atualização segura
- duplicação com novos ids
- proteção contra lixo de estado antigo

## 7.3 Responsabilidades
`routes-storage.ts`
- CRUD de alto nível

`routes-storage-mappers.ts`
- serialização/desserialização
- adaptação entre formato persistido e formato de domínio

`routes-storage-schema.ts`
- versão do schema
- forma persistida
- possíveis migrações simples futuras

---

## 8. Motor de roteirização

## 8.1 Objetivo
O motor existe para encontrar uma sequência melhor para as paradas intermediárias.

Ele não existe apenas para “gerar uma ordem qualquer”, mas para evitar:
- agrupamento ruim
- zigue-zague
- retorno desnecessário
- separação artificial de pontos vizinhos
- sequência operacionalmente burra

## 8.2 Pipeline sugerido

### Etapa 1 — Build route points
Montar:
- origem
- stops intermediárias
- destino

### Etapa 2 — Build cost matrix
Gerar matriz de custo entre os pontos.

### Etapa 3 — Initial heuristic
Gerar rota inicial.
Sugestões:
- nearest neighbor melhorado
- nearest insertion
- cheapest insertion

### Etapa 4 — Refinement
Melhorar a rota.
Sugestões:
- 2-opt
- relocate
- swap

### Etapa 5 — Metrics and comparison
Calcular:
- custo total
- distância
- duração
- economia estimada
- comparação original vs otimizada

## 8.3 Providers
A camada de provider deve permitir trocar o mecanismo de custo sem reescrever o resto.

### Provider inicial
`static-cost-provider.ts`
- pode usar custo simplificado temporário
- não deve contaminar a arquitetura de forma irreversível

### Provider futuro
`future-maps-provider.ts`
- preparado para custo real por malha viária
- integração posterior com OSRM, Valhalla, GraphHopper, Google Maps ou Mapbox

---

## 9. Builder flow

O builder deve operar com uma rota em estado de edição.

### Responsabilidades do builder
- montar draft
- adicionar parada
- editar parada
- remover parada
- salvar draft
- pedir otimização
- respeitar domínio

### Regra importante
Ao editar:
- origem
- destino
- stops

o builder deve invalidar otimização anterior quando aplicável.

---

## 10. Resultado da otimização

A tela de resultado deve consumir um `OptimizationResult` e exibir de forma clara:

- sequência original
- sequência otimizada
- métricas
- ganhos
- sinalização de alterações

Ela não deve “inventar” inteligência com base visual apenas.

---

## 11. Route detail view

A tela de detalhes deve refletir o estado real da rota:
- draft
- optimized
- needs_reoptimization

Exemplo de comportamento:
- se a rota foi alterada após otimização, a tela deve mostrar que precisa ser reotimizada

---

## 12. PWA técnico

## 12.1 Manifest
Deve conter:
- nome e short name coerentes
- ícones adequados
- start_url correto
- scope coerente
- display apropriado
- suporte melhor para instalação

## 12.2 Service worker
Deve evoluir da base atual para:
- versionamento de cache
- limpeza de cache antigo
- fallback de navegação
- estratégia clara para assets

## 12.3 App shell
Deve permitir experiência razoável quando instalado no celular.

---

## 13. Contrato entre Codex e Gemini

O contrato formal está em `FRONTEND_BACKEND_CONTRACT.md`.

Arquiteturalmente:
- o Codex define núcleo, domínio, serviços e contratos
- o Gemini consome esses contratos para compor a interface
- o Gemini não deve quebrar invariantes do domínio
- o Codex não deve alterar contratos sem registrar

---

## 14. Anti-padrões proibidos

- regra de domínio distribuída em vários componentes
- pseudo-inteligência apenas visual
- métricas antigas reaproveitadas silenciosamente
- otimização misturada na camada de UI
- status frouxos sem significado real
- duplicação de rota copiando ids internos antigos
- comportamento importante escondido em helpers genéricos sem documentação

---

## 15. Decisão estrutural atual

A base do Replit deve ser usada como:
- base visual
- base de navegação
- ponto de aceleração do frontend

Mas o núcleo deve ser tratado como:
- área principal de refatoração
- prioridade do Codex
- componente central do diferencial do produto

---

## 16. Resumo arquitetural

A arquitetura desejada do Resolvo-Rotas é:

- simples o suficiente para a V1
- robusta o suficiente para não virar bagunça
- modular o suficiente para receber custo real por malha viária no futuro
- clara o suficiente para dois agentes trabalharem juntos sem desalinhamento
