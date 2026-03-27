# Resolvo-Rotas — AGENTS.md

## 1. Propósito deste arquivo

Este arquivo define as regras operacionais para os agentes que atuarão no projeto **Resolvo-Rotas**.

Os agentes principais são:
- **Codex CLI** — responsável pelo núcleo técnico, arquitetura e regra de negócio
- **Gemini CLI** — responsável pelo frontend, UX, interface e refinamento visual

Este arquivo é obrigatório para alinhar:
- ordem de leitura
- fonte de verdade
- responsabilidades
- forma de execução
- regras de documentação
- coordenação entre agentes

---

## 2. Ordem obrigatória de leitura antes de qualquer tarefa

Todo agente deve ler, nesta ordem, antes de iniciar qualquer trabalho relevante:

1. `specs.md`
2. `MILESTONES.md`
3. `ARCHITECTURE.md`
4. `FRONTEND_BACKEND_CONTRACT.md`
5. `AGENTS.md`

Nenhum agente deve iniciar implementação relevante sem antes ler esses arquivos.

---

## 3. Fonte de verdade do projeto

A hierarquia de verdade do projeto é:

1. `specs.md`  
   fonte de verdade do produto, estratégia, escopo, regras de negócio e objetivos

2. `FRONTEND_BACKEND_CONTRACT.md`  
   fonte de verdade do contrato entre domínio, serviços e frontend

3. `ARCHITECTURE.md`  
   fonte de verdade da organização técnica e fluxo entre camadas

4. `MILESTONES.md`  
   fonte de verdade do plano operacional e checklist de execução

5. código  
   o código deve refletir a documentação, nunca contradizê-la silenciosamente

Se houver conflito entre código e documentação, a documentação deve ser tratada como referência principal até que a divergência seja corrigida e registrada.

---

## 4. Regra obrigatória de consulta ao Context7 MCP

Sempre que houver dúvida sobre:
- bibliotecas
- APIs
- padrões
- integração de ferramentas
- implementação de recursos do ecossistema escolhido

os agentes devem **consultar o Context7 MCP** antes de tomar decisões importantes.

Regra fixa:
- **SEMPRE usar o MCP do Context7 quando ele puder ajudar**
- não supor APIs de bibliotecas quando a documentação oficial puder ser consultada
- não improvisar integrações delicadas sem checar a fonte correta

Essa regra vale especialmente para:
- React
- TypeScript
- Vite
- Tailwind
- PWA / service worker / manifest
- bibliotecas de mapa
- libs de UI
- libs de armazenamento local
- ferramentas do ecossistema adotado

---

## 5. Responsabilidade oficial de cada agente

## 5.1 Codex CLI
O Codex é o responsável principal por:
- arquitetura do projeto
- limpeza estrutural
- domínio da rota
- regras de negócio
- storage
- motor de otimização
- contratos de dados
- testes
- PWA técnico
- saneamento de estado
- proteção contra inconsistências
- integração entre camadas

O Codex deve tratar o projeto como dono do **coração funcional**.

## 5.2 Gemini CLI
O Gemini é o responsável principal por:
- layout
- UX mobile-first
- componentes visuais
- organização das telas
- clareza do fluxo
- refinamento visual
- acessibilidade prática
- feedback visual
- legibilidade e ergonomia
- consistência da interface com a regra de negócio

O Gemini deve tratar o projeto como dono da **casca, da percepção e da experiência de uso**.

---

## 6. Regra de convivência entre agentes

### 6.1 Regra principal
Os agentes devem agir como um time, não como duas frentes isoladas.

### 6.2 O que o Codex não deve fazer
- não deve alterar UX sem necessidade
- não deve introduzir complexidade visual sem alinhamento
- não deve mudar contratos silenciosamente
- não deve deixar a interface em desacordo com a regra de negócio

### 6.3 O que o Gemini não deve fazer
- não deve inventar regra de negócio
- não deve “fingir” comportamento inteligente na interface
- não deve mascarar limitações do motor com efeitos visuais
- não deve assumir formatos de dados não documentados
- não deve alterar contratos sem registrar a mudança

### 6.4 Regra de integração
Toda mudança estrutural em:
- tipos
- status
- fluxo de otimização
- persistência
- resultado de rota
- comportamento de invalidação

deve ser registrada na documentação compartilhada antes de ser tratada como concluída.

---

## 7. Princípios fixos do projeto

Estas regras não podem ser quebradas sem alinhamento explícito:

- a interface do produto deve ser **pt-BR**
- a aplicação é **mobile-first**
- o foco inicial é **PWA**
- a V1 é **frontend-first**
- a origem é fixa
- o destino é fixo
- apenas paradas intermediárias podem ser reorganizadas
- qualquer alteração estrutural invalida otimização anterior
- rota direta sem paradas deve funcionar
- a interface não deve transmitir falsa inteligência
- o produto existe para evitar **rotas burras e mal refinadas**
- o projeto deve evoluir sem virar um ERP logístico gigante cedo demais

---

## 8. Regras de implementação

### 8.1 Implementar por camadas
Toda funcionalidade relevante deve respeitar:
- domínio
- serviços
- persistência
- interface

Evitar lógica complexa diretamente em componentes visuais.

### 8.2 Não fazer “patch em cima de patch”
Quando um problema for estrutural:
- preferir refatorar corretamente
- evitar remendos frágeis
- evitar acumular comportamento duplicado

### 8.3 Fazer o mínimo certo, não o máximo bagunçado
Na V1:
- priorizar consistência
- priorizar fluxo confiável
- priorizar clareza
- priorizar base evolutiva

### 8.4 Toda implementação deve ser explicável
Se uma decisão não puder ser explicada claramente em termos de:
- produto
- regra
- arquitetura
- manutenção

ela provavelmente está ruim.

---

## 9. Regras de documentação

### 9.1 Atualização obrigatória do Progress Tracker
Após cada sessão relevante, o agente deve atualizar a seção **Progress Tracker** em `specs.md`.

A atualização deve conter:
- objetivo da sessão
- o que foi feito
- arquivos alterados
- riscos e observações
- próximo passo sugerido
- status das milestones impactadas

### 9.2 Atualização de contratos
Se uma mudança alterar:
- tipos
- estados
- payloads
- invariantes
- comportamento entre frontend e motor

o agente deve atualizar `FRONTEND_BACKEND_CONTRACT.md`.

### 9.3 Atualização arquitetural
Se a mudança alterar:
- organização de pastas
- fluxo entre camadas
- responsabilidade de módulos
- providers
- serviços centrais

o agente deve atualizar `ARCHITECTURE.md`.

### 9.4 Atualização das milestones
O agente **não deve marcar milestones como concluídas sem confirmação explícita do usuário**.

Regra:
- o agente pode propor que um item está pronto
- o agente pode registrar “aparentemente concluído”
- mas o checkbox final de milestone só deve ser marcado após validação/aceite do usuário

---

## 10. Regras para milestones

### 10.1 Execução incremental
O trabalho deve seguir milestone por milestone, evitando abrir muitas frentes ao mesmo tempo.

### 10.2 Prioridade
A ordem padrão é:
1. saneamento estrutural
2. domínio
3. storage
4. motor de otimização
5. fluxo funcional
6. PWA
7. refinamento visual
8. validação

### 10.3 Regra de avanço
Uma milestone não deve ser considerada estável se:
- quebrou fluxo anterior
- deixou documentação desatualizada
- criou inconsistência entre UI e domínio
- introduziu comportamento não testado minimamente

---

## 11. Regras de qualidade do Codex

O Codex deve sempre buscar:
- clareza de domínio
- previsibilidade do estado
- modularidade
- baixo acoplamento
- segurança de atualização
- consistência na persistência
- facilidade de troca futura do provider de custo/rota

O Codex deve tratar como prioridade absoluta:
- invalidar otimização ao alterar estrutura da rota
- impedir métricas velhas persistirem indevidamente
- garantir rota direta
- garantir fluxo correto de criar, editar, otimizar e salvar

---

## 12. Regras de qualidade do Gemini

O Gemini deve sempre buscar:
- experiência mobile confortável
- hierarquia visual forte
- legibilidade
- ergonomia
- clareza das ações
- aparência confiável
- consistência entre estados visuais

O Gemini deve tratar como prioridade absoluta:
- builder fácil de usar no celular
- comparação original vs otimizada clara
- feedback visual honesto
- evitar botões pequenos
- evitar interface poluída
- evitar prometer interações que não existem

---

## 13. Regra de honestidade técnica

Nenhum agente deve:
- fingir otimização que não existe
- fingir dado real quando é estimado
- fingir integração pronta quando é mock
- maquiar limitação estrutural como se fosse funcionalidade resolvida

Se algo ainda for aproximação, isso deve ficar claro no código e na documentação.

---

## 14. Regra de proteção do diferencial do produto

O diferencial do Resolvo-Rotas é evitar:
- rotas burras
- sequências ilógicas
- agrupamento ruim
- separação artificial de pontos vizinhos
- zigue-zague e retorno desnecessário

Toda decisão de implementação deve ser avaliada sob esta pergunta:

> isso ajuda o produto a entregar uma rota mais inteligente e confiável?

Se a resposta for não, a decisão precisa ser revista.

---

## 15. Regra para organização de arquivos

Estrutura desejada de alto nível:

```text
src/
  app/
  components/
  pages/
  domain/
    route/
  services/
    routing/
    storage/
  hooks/
  lib/
  utils/
```

Qualquer desvio relevante dessa estrutura deve ser justificado e documentado.

---

## 16. Regra para testes

Os testes devem priorizar o que realmente quebra o produto:

- criação de rota direta
- rota com uma parada
- rota com múltiplas paradas
- edição após otimização
- invalidação correta
- persistência após refresh
- duplicação limpa
- cálculo de sequência e métricas
- fluxo de salvar e reabrir

Não é obrigatório construir uma bateria enorme logo no início, mas o núcleo não deve evoluir sem cobertura mínima dos fluxos críticos.

---

## 17. Regra final de execução

Antes de concluir qualquer bloco relevante, cada agente deve checar:

- li `specs.md`?
- li `MILESTONES.md`?
- li `ARCHITECTURE.md`?
- li `FRONTEND_BACKEND_CONTRACT.md`?
- atualizei documentação se mudei estrutura/contrato?
- meu trabalho respeita pt-BR, mobile-first e PWA?
- a interface está refletindo a lógica real?
- a mudança melhora o produto ou só aumentou complexidade?

Se alguma resposta for “não”, o trabalho ainda não está pronto.
