# Resolvo-Rotas — MILESTONES.md

> Regra: os checkboxes só devem ser marcados como concluídos após validação/aceite explícito do usuário.

## Milestone 1 — Saneamento e preparação da base
### Objetivo
Transformar a base gerada pelo Replit em um projeto limpo, controlável e pronto para refatoração séria.

### Itens
- [ ] Limpar estrutura desnecessária do projeto atual
- [ ] Revisar dependências
- [ ] Remover ruídos do monorepo que não entram na V1
- [ ] Organizar pastas principais
- [ ] Criar documentação base do projeto

### Critério de aceite
- estrutura do projeto está mais enxuta
- dependências estão compreensíveis
- árvore principal do app está clara
- documentação inicial existe e está alinhada

---

## Milestone 2 — Domínio da rota
### Objetivo
Definir o domínio do produto de forma consistente, impedindo estados frouxos e ambiguidades.

### Itens
- [ ] Definir entidades principais (`Route`, `Stop`, `Location`, `RouteMetrics`, `OptimizationResult`)
- [ ] Definir status de rota
- [ ] Implementar regras de domínio
- [ ] Implementar invalidação de otimização após mudanças estruturais
- [ ] Implementar normalização de ordem das paradas
- [ ] Definir factories, guards e normalizers de rota

### Critério de aceite
- domínio está centralizado e claro
- origem e destino estão protegidos
- alterações estruturais invalidam otimização
- o estado da rota é previsível

---

## Milestone 3 — Persistência consistente
### Objetivo
Fazer a camada de storage preservar integridade do domínio e impedir lixo de estado.

### Itens
- [ ] Refatorar storage
- [ ] Implementar serialização e desserialização seguras
- [ ] Garantir atualização consistente de rotas
- [ ] Corrigir duplicação de rota
- [ ] Garantir persistência após refresh
- [ ] Impedir reaproveitamento indevido de métricas antigas

### Critério de aceite
- salvar, reabrir, editar e duplicar funcionam com consistência
- ids duplicados não são reaproveitados de forma errada
- dados antigos não contaminam rotas alteradas

---

## Milestone 4 — Motor de otimização
### Objetivo
Substituir a lógica fraca atual por um motor modular e evolutivo.

### Itens
- [ ] Criar camada de matriz de custo
- [ ] Implementar provider inicial de custo
- [ ] Implementar heurística inicial
- [ ] Implementar melhoria com 2-opt
- [ ] Avaliar introdução de relocate e/ou swap
- [ ] Calcular métricas da rota
- [ ] Comparar rota original vs otimizada
- [ ] Garantir suporte a rota direta
- [ ] Preparar interface para futuro provider real de malha viária

### Critério de aceite
- otimização não depende mais de fluxo improvisado na UI
- origem e destino permanecem fixos
- rota direta funciona
- comparação original vs otimizada é coerente
- arquitetura permite evoluir para custo real depois

---

## Milestone 5 — Fluxo funcional do builder
### Objetivo
Fazer o fluxo principal do produto funcionar corretamente em criação e edição.

### Itens
- [ ] Corrigir criação de rota
- [ ] Corrigir edição de rota
- [ ] Implementar edição de parada
- [ ] Corrigir fluxo de otimização em modo edição
- [ ] Corrigir save draft
- [ ] Corrigir reotimização após alterações
- [ ] Permitir rota com zero paradas intermediárias
- [ ] Garantir feedbacks de validação claros em pt-BR

### Critério de aceite
- criar, editar, salvar e otimizar funcionam bem
- o builder não perde consistência
- o fluxo funciona no mobile sem confusão

---

## Milestone 6 — Resultado e detalhes da rota
### Objetivo
Tornar a visualização do resultado realmente útil e confiável.

### Itens
- [ ] Corrigir tela de resultado
- [ ] Corrigir comparação original vs otimizada
- [ ] Melhorar sinalização de mudanças
- [ ] Corrigir tela de detalhes
- [ ] Exibir status real da rota
- [ ] Informar quando a rota precisa ser reotimizada
- [ ] Garantir clareza da sequência e das métricas

### Critério de aceite
- usuário entende claramente o ganho da otimização
- a tela não mostra informação enganosa
- editar uma rota otimizada deixa o estado claro

---

## Milestone 7 — PWA técnico
### Objetivo
Transformar a base atual em um PWA realmente confiável no celular.

### Itens
- [ ] Revisar manifest
- [ ] Criar ícones adequados
- [ ] Melhorar service worker
- [ ] Revisar cache
- [ ] Melhorar comportamento de instalação
- [ ] Validar uso em mobile home screen
- [ ] Corrigir paths frágeis

### Critério de aceite
- instalação funciona de forma correta
- app se comporta bem como PWA
- cache não fica inconsistente
- experiência em home screen é aceitável

---

## Milestone 8 — Refinamento visual e UX mobile
### Objetivo
Fazer a interface transmitir confiança, clareza e conforto operacional no celular.

### Itens
- [ ] Revisar builder para uso com uma mão
- [ ] Melhorar hierarquia visual no mobile
- [ ] Refinar feedbacks visuais
- [ ] Melhorar ergonomia dos formulários
- [ ] Melhorar visual do resultado da otimização
- [ ] Garantir consistência visual geral
- [ ] Remover sinais visuais de interações inexistentes
- [ ] Fortalecer aparência de produto sério e confiável

### Critério de aceite
- a UI está bonita e confiável
- a experiência mobile está confortável
- o app parece produto real, não demo

---

## Milestone 9 — Contratos e alinhamento entre agentes
### Objetivo
Garantir que Codex e Gemini evoluam o produto sem desalinhamento.

### Itens
- [ ] Criar `FRONTEND_BACKEND_CONTRACT.md`
- [ ] Registrar estruturas de dados
- [ ] Registrar regras de invalidação
- [ ] Registrar responsabilidades de Codex e Gemini
- [ ] Garantir alinhamento entre domínio e frontend

### Critério de aceite
- formatos de dados e estados estão documentados
- mudanças estruturais ficam rastreáveis
- frontend e núcleo falam a mesma língua

---

## Milestone 10 — Validação da V1
### Objetivo
Fechar a primeira versão funcional com validação mínima dos fluxos críticos.

### Itens
- [ ] Testar criação de rota direta
- [ ] Testar rota com uma parada
- [ ] Testar rota com múltiplas paradas
- [ ] Testar edição após otimização
- [ ] Testar duplicação
- [ ] Testar exclusão
- [ ] Testar persistência
- [ ] Testar fluxo mobile completo
- [ ] Revisar consistência geral da V1

### Critério de aceite
- fluxos principais funcionam de ponta a ponta
- não há inconsistências gritantes entre UI e regra de negócio
- o app já pode ser tratado como primeira base funcional séria
