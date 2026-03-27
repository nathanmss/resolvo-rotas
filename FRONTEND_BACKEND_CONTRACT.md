# Resolvo-Rotas — FRONTEND_BACKEND_CONTRACT.md

## 1. Objetivo

Este documento define o contrato entre:
- domínio
- serviços
- storage
- interface

Ele existe para garantir que:
- o frontend saiba exatamente o que consumir
- o núcleo saiba exatamente o que precisa entregar
- Codex e Gemini trabalhem sobre a mesma verdade
- não haja estado implícito ou ambíguo demais

---

## 2. Princípios

- o frontend não inventa regra de negócio
- o frontend não calcula otimização “por conta própria”
- o frontend apenas consome o resultado do motor e o estado do domínio
- o núcleo não muda contratos silenciosamente
- toda mudança em payloads ou estados deve ser documentada aqui

---

## 3. Tipos principais

## 3.1 Coordinates
```ts
type Coordinates = {
  lat: number;
  lng: number;
};
```

## 3.2 Location
```ts
type Location = {
  label: string;
  address: string;
  coordinates: Coordinates | null;
};
```

## 3.3 Stop
```ts
type Stop = {
  id: string;
  label: string;
  address: string;
  notes?: string;
  coordinates: Coordinates | null;
  order: number;
};
```

## 3.4 RouteMetrics
```ts
type RouteMetrics = {
  stopCount: number;
  estimatedDistance: number | null;
  estimatedDuration: number | null;
  estimatedSavingsDistance: number | null;
  estimatedSavingsDuration: number | null;
};
```

## 3.5 OptimizationMeta
```ts
type OptimizationMeta = {
  optimizedAt: string | null;
  provider: string | null;
  algorithm: string | null;
  costMode: "estimated" | "real" | null;
};
```

## 3.6 RouteStatus
```ts
type RouteStatus = "draft" | "optimized" | "needs_reoptimization";
```

## 3.7 Route
```ts
type Route = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  origin: Location | null;
  destination: Location | null;
  stops: Stop[];
  optimizedStops: Stop[] | null;
  status: RouteStatus;
  metrics: RouteMetrics | null;
  optimizationMeta: OptimizationMeta | null;
};
```

## 3.8 OptimizationResult
```ts
type OptimizationResult = {
  originalStops: Stop[];
  optimizedStops: Stop[];
  originalMetrics: RouteMetrics;
  optimizedMetrics: RouteMetrics;
  provider: string;
  algorithm: string;
  costMode: "estimated" | "real";
};
```

---

## 4. Regras invariantes do contrato

Estas regras devem ser tratadas como verdade:

- `origin` não entra em `optimizedStops`
- `destination` não entra em `optimizedStops`
- `optimizedStops` contém apenas as paradas intermediárias reordenadas
- a ordem de exibição final de uma rota otimizada é:
  - origem
  - optimizedStops
  - destino
- rota direta é válida com `stops = []`
- se a rota for alterada estruturalmente, `optimizedStops`, `metrics` e `optimizationMeta` deixam de ser confiáveis

---

## 5. Regras de invalidação

Uma mudança estrutural em qualquer um destes campos deve invalidar otimização:

- `origin`
- `destination`
- `stops`
- `stops[].address`
- `stops[].coordinates`
- ordem estrutural das stops
- remoção ou adição de stops

### Efeito esperado da invalidação
Após invalidação:
```ts
route.status = "needs_reoptimization";
route.optimizedStops = null;
route.metrics = null;
route.optimizationMeta = null;
```

Observação:
- se a rota ainda estiver sendo criada e nunca tiver sido otimizada, `status` pode permanecer `draft`.

---

## 6. Regras de UI

## 6.1 O que a UI pode assumir
- `draft` = rota ainda sem otimização válida
- `optimized` = existe otimização coerente com o estado atual
- `needs_reoptimization` = rota alterada após otimização e precisa ser recalculada

## 6.2 O que a UI não pode assumir
- não pode usar `metrics` se a rota estiver invalidada
- não pode presumir que `optimizedStops` exista
- não pode mostrar badge de ganho se não houver comparação confiável
- não pode prometer reorder manual se ele não existir
- não pode mascarar custo estimado como custo real

---

## 7. Contrato do builder

## 7.1 Entrada do builder
O builder consome uma `Route` ou um draft equivalente.

## 7.2 Ações esperadas
- editar nome
- editar origem
- editar destino
- adicionar stop
- editar stop
- remover stop
- salvar draft
- otimizar rota

## 7.3 Regras do builder
- otimização só pode ser pedida se houver `origin` e `destination`
- rota com zero stops deve ser aceita
- adicionar ou editar stop deve manter ordem coerente
- alterações estruturais devem invalidar otimização anterior

---

## 8. Contrato da otimização

## 8.1 Chamada esperada
O serviço de otimização recebe:
```ts
type OptimizeRouteInput = {
  origin: Location;
  destination: Location;
  stops: Stop[];
};
```

## 8.2 Retorno esperado
```ts
type OptimizeRouteOutput = OptimizationResult;
```

## 8.3 Garantias do serviço
- origem e destino permanecem fixos
- apenas stops intermediárias são reorganizadas
- o retorno informa algoritmo e provider usados
- o retorno inclui comparação entre original e otimizada

---

## 9. Contrato de comparação

O frontend deve conseguir montar:
- ordem original
- ordem otimizada
- métricas antes
- métricas depois
- destaque de mudanças quando o cálculo for confiável

A detecção de “stop movida” não deve depender de truques visuais frágeis.
Ela deve ser baseada em comparação real entre a ordem original e a otimizada.

---

## 10. Contrato de storage

## 10.1 Funções esperadas
```ts
fetchRoutes(): Promise<Route[]>;
fetchRouteById(id: string): Promise<Route | null>;
createRoute(route: Route): Promise<Route>;
updateRoute(routeId: string, route: Route): Promise<Route>;
deleteRoute(routeId: string): Promise<void>;
duplicateRoute(routeId: string): Promise<Route>;
```

## 10.2 Regras
- `duplicateRoute` deve gerar novos ids para a rota e para cada stop
- `updateRoute` não deve manter otimização antiga se a estrutura mudou
- `fetchRouteById` deve devolver entidade normalizada
- storage não deve devolver estado “meio quebrado” sem passar por mapeamento/normalização

---

## 11. Contrato do PWA

Embora não seja backend, há expectativa de contrato técnico:
- manifest válido
- ícones corretos
- service worker registrável
- comportamento consistente de instalação

A UI pode depender disso para exibir prompts ou estados relacionados ao app instalado, mas não deve assumir suporte total sem validação real no ambiente.

---

## 12. Contrato de honestidade

Sempre que o custo usado for estimado, isso deve estar refletido em:
- `optimizationMeta.costMode`
- `OptimizationResult.costMode`

Valores possíveis:
- `"estimated"`
- `"real"`

A interface deve usar esse dado para não transmitir precisão falsa.

---

## 13. Regra final

Se houver dúvida sobre:
- formato do dado
- validade do estado
- responsabilidade entre UI e núcleo

a resposta correta deve ser registrada aqui antes de virar dependência implícita do código.
