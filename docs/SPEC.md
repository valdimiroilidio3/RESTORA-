# RESTORA®

Restaurant Management Simulator

**Versão:** 1.0  
**Tipo:** Simulador 3D de gestão de restaurantes  
**Estado:** Planeamento e desenvolvimento inicial

## 1. Visão do produto

RESTORA é uma experiência interativa de construção, personalização e gestão de restaurantes. O utilizador pode visualizar o estabelecimento em perspetiva isométrica 3D, modificar o espaço, posicionar equipamentos, gerir recursos e acompanhar as operações através de um painel de controlo.

O produto deve combinar a imersão de um simulador com a clareza de um software profissional de gestão.

### Objetivo principal

Criar uma experiência visualmente sofisticada, intuitiva, responsiva e funcional, na qual as ações do utilizador produzam alterações reais no ambiente e nos dados do sistema.

## 2. Pilares do produto

- **Construção 3D:** posicionar, mover, rodar e remover objetos.
- **Gestão operacional:** acompanhar clientes, mesas, cozinha, pedidos e recursos.
- **Personalização:** escolher mobiliário, equipamentos, decoração e layouts.
- **Simulação:** observar o funcionamento do restaurante e os efeitos das decisões.
- **Analytics:** visualizar receitas, despesas, satisfação e desempenho.
- **Persistência:** guardar o progresso e restaurar a sessão.

## 3. Funcionalidades

### 3.1. Ambiente 3D

- Câmara isométrica com zoom e rotação.
- Seleção de objetos por toque ou rato.
- Grelha de construção e posicionamento controlado.
- Mover, rodar, duplicar e eliminar objetos.
- Categorias para mesas, cadeiras, balcões, equipamentos e decoração.
- Modos de construção e visualização.
- Feedback visual para posições válidas e inválidas.

### 3.2. Gestão do restaurante

- Configuração do nome e tipo de restaurante.
- Gestão de mesas e respetiva ocupação.
- Gestão de pedidos e estados de preparação.
- Controlo de equipamentos e estações de trabalho.
- Inventário básico de ingredientes.
- Gestão de funcionários e respetivas funções.
- Registo de receitas e despesas.

### 3.3. Painel de controlo

- Visão geral do restaurante.
- Receita diária e acumulada.
- Pedidos pendentes e concluídos.
- Taxa de ocupação.
- Satisfação dos clientes.
- Alertas operacionais.
- Histórico de atividade.

### 3.4. Simulação

- Ciclo de funcionamento do restaurante.
- Clientes com estados de entrada, espera, atendimento e saída.
- Pedidos que evoluem entre estados.
- Funcionários e estações com disponibilidade.
- Impacto das decisões sobre receita, custos e satisfação.
- Controlos para iniciar, pausar e acelerar a simulação.

### 3.5. Guardar e recuperar

- Guardar o layout e a configuração.
- Persistir os objetos e respetivas posições.
- Recuperar o estado da simulação.
- Criar, renomear e eliminar projetos.
- Associar cada restaurante ao utilizador autenticado.

## 4. Design system

### Direção visual

Uma interface premium de software de simulação, com elementos 3D detalhados e painéis de controlo organizados.

### Paleta inicial

- Background: `#080B12`
- Surface: `#111827`
- Elevated: `#1B2434`
- Primary: `#6366F1`
- Accent: `#38BDF8`
- Success: `#22C55E`
- Warning: `#F59E0B`
- Danger: `#EF4444`
- Text primary: `#F8FAFC`
- Text secondary: `#94A3B8`

### Princípios de interface

- Hierarquia visual clara.
- Tipografia legível e consistente.
- Animações rápidas e funcionais.
- Estados de hover, seleção, carregamento e erro.
- Feedback imediato nas ações.
- Layout adaptado a desktop, tablet e dispositivos móveis.
- Acessibilidade por teclado sempre que aplicável.

## 5. Arquitetura técnica proposta

### Frontend

- Next.js com TypeScript.
- React para componentes e gestão de interface.
- Tailwind CSS para estilos e design tokens.
- Three.js com React Three Fiber para o ambiente 3D.
- Zustand para estado global do cliente.
- Biblioteca de ícones Lucide.

### Backend

- API com validação de dados e autenticação.
- PostgreSQL para dados persistentes.
- Prisma ORM para acesso à base de dados.
- Supabase ou serviço equivalente para autenticação e armazenamento, se adequado.

### Entidades principais

- User
- Restaurant
- RestaurantLayout
- SceneObject
- Table
- Order
- OrderItem
- Employee
- InventoryItem
- FinancialTransaction
- SimulationSession

## 6. Regras de funcionamento

- Cada utilizador só pode aceder aos recursos autorizados.
- As alterações importantes devem ser validadas no servidor.
- O layout guardado deve ser recuperável após atualizar a página.
- Os pedidos devem seguir transições de estado válidas.
- As métricas devem ser calculadas a partir dos registos existentes.
- Os dados de demonstração devem estar identificados como demonstração.
- Os erros devem apresentar mensagens claras e permitir recuperação.

## 7. Fases de desenvolvimento

**Fase 1 — Fundação**
Configurar o projeto, o design system, a navegação, o ambiente 3D e os componentes principais.

**Fase 2 — Editor 3D**
Implementar seleção, posicionamento, rotação, remoção e persistência de objetos.

**Fase 3 — Operações**
Adicionar mesas, pedidos, cozinha, inventário e funcionários.

**Fase 4 — Simulação**
Implementar o ciclo de funcionamento, clientes, eventos e efeitos das decisões.

**Fase 5 — Backend**
Adicionar autenticação, base de dados, validação e recuperação de sessões.

**Fase 6 — Qualidade**
Testar funcionalidades, desempenho 3D, segurança, responsividade e acessibilidade.

## 8. Critérios de conclusão

O MVP só deve ser considerado funcional quando:

- O utilizador consegue construir e modificar o restaurante.
- As alterações no layout persistem após recarregar a aplicação.
- Os pedidos percorrem um fluxo operacional válido.
- Os indicadores refletem dados reais da aplicação.
- A simulação responde aos controlos do utilizador.
- Os estados de carregamento, erro e vazio estão implementados.
- A experiência funciona nos principais tamanhos de ecrã.
- Não existem botões principais sem ação.

## 9. Princípio de execução

Priorizar funcionalidades reais, arquitetura sustentável e desempenho antes de acrescentar efeitos visuais complexos. Não apresentar dados simulados como resultados reais nem funcionalidades planeadas como já concluídas.
