# RESTORA®

**Restaurant Management Simulator** — Simulador 3D de construção, personalização e gestão de restaurantes.

> **Estado:** Fase 1 (Fundação) + núcleo do Editor 3D concluídas. Ver [docs/SPEC.md](docs/SPEC.md) para a especificação completa do produto.

## O que já funciona

- **Ambiente 3D isométrico** (React Three Fiber + Three.js, câmara ortográfica):
  - zoom, rotação e pan da câmara;
  - grelha de construção 16×16 (256 células) com limite visível do campo;
  - sala com pavimento em azulejos (textura procedural), quatro paredes com janelas,
    porta e janela de serviço — as paredes entre a câmara e a cena **desvanecem
    automaticamente** (estilo corte isométrico);
  - sombras, iluminação em 3 camadas (ambiente + hemisfério + solar) e luz real
    das lâmpadas, letreiro neon e forno.
- **Demonstração com vida** (identificada como demo, §6):
  - layout 16×16 com cozinha, bar com garrafas, salão com 5 mesas, zona lounge;
  - **personagens** low-poly: clientes sentados a "respirar" e staff/clientes a
    caminhar em percursos (braços e pernas animados);
  - lustres pendentes sobre as mesas, taças/pratos/pães nas mesas e tapete na lounge;
  - a ambiação desaparece quando o utilizador altera o layout (o espaço fica "real").
- **Editor (modo Construir):**
  - catálogo com 15 objetos em 5 categorias (mesas, cadeiras, balcões, equipamento, decoração);
  - colocação com pré-visualização *ghost* — verde = posição válida, vermelho = ocupada/fora do campo;
  - seleção, **mover por arrasto** (com validação em tempo real e devolução se a largada for inválida), **rodar** (passos de 90°), **duplicar** e **eliminar**;
  - ajuste fino com as setas; atalhos: `R` roda, `D` duplica, `Supr.` elimina, `Esc` cancela;
  - modos **Construir** e **Visualizar** (o segundo é somente leitura, ideal para apresentar).
- **Gestão do restaurante:**
  - nome e tipo do restaurante (persistidos);
  - painel de visão geral com dados **reais** do layout: objetos, mesas, capacidade estimada, % de espaço ocupado, equipamento, decoração;
  - histórico de atividade (todas as ações do utilizador, com hora).
- **Persistência (local):**
  - auto-save ~0,7 s após cada alteração + botão «Guardar» manual com estado visível (por guardar / a guardar / guardado / erro);
  - o layout é validado e restaurado após recarregar a página;
  - a primeira visita carrega um **layout de demonstração**, identificado como tal na interface (especificação §6).
- **Estados de interface:** carregamento (splash de arranque), vazio (com CTA para o layout demo), erro (error boundary do ambiente 3D com «Tentar novamente») e toasts de feedback para cada ação.
- **Responsivo:** painéis laterais fixos no desktop; drawers em tablet/telemóvel.

## O que ainda não existe (ser honesto, §6/§9)

- **Simulação** (clientes, pedidos, cozinha em funcionamento, receita/despesa) — Fase 4;
- **Backend** (autenticação, PostgreSQL/Prisma, projetos por utilizador, múltiplos restaurantes) — Fase 5. Até lá, a persistência é **local ao browser** (localStorage) e a aplicação diz isso na interface;
- inventário de ingredientes, funcionários e transações financeiras — Fases 3/4;
- nenhum número de «receita», «clientes» ou «ocupação» é apresentado, porque ainda não existem registos reais para os sustentar.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router) + TypeScript |
| 3D | Three.js + React Three Fiber + drei (câmara ortográfica isométrica) |
| Estado | Zustand |
| Estilos | Tailwind CSS v4 (design tokens da spec em `app/globals.css`) |
| Ícones | Lucide |
| Persistência | localStorage (a substituir pelo backend na Fase 5) |

## Como correr

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run start      # servir o build
npm run typecheck  # verificação de tipos
npm test           # testes da lógica de grelha/persistência (scripts/logic.test.ts)
```

## Estrutura

```
app/                  # layout, página, estilos globais (design tokens), ícone
components/
  scene/              # Canvas, sala (Room), palco/grelha (Stage), objetos 3D
                      # (ItemMesh), personagens (Characters), ambiação demo
                      # (DemoAmbience), plano de interação (InteractionPlane)
  ui/                 # primitivas (Button, Card)
  TopBar / Sidebar / Overview / Toasts / EmptyState / SceneErrorBoundary / AppShell
lib/
  catalog.ts          # itens, categorias, pegadas, validação de posição, ocupação
  demo.ts             # layout de demonstração + personagens/lustres/objetos demo
  textures.ts         # texturas procedurais (pavimento e paredes, canvas)
  persistence.ts      # leitura/escrita/validação/migração do estado guardado
  types.ts            # tipos do domínio
store/
  useRestaurantStore.ts  # estado global (Zustand): objetos, seleção, modos, save, atividade, toasts
scripts/
  logic.test.ts     # testes da lógica de grelha, sobreposição, snap e persistência
docs/
  SPEC.md             # especificação do produto
```

## Regras implementadas (especificação §6)

- ✅ Layout guardado recuperável após atualizar a página;
- ✅ Alterações importantes validadas no cliente (grelha, sobreposições, limites do campo) — a validação no servidor chega com o backend;
- ✅ Dados de demonstração identificados como demonstração (banner + histórico);
- ✅ Erros com mensagens claras e recuperação (error boundary, toast de save falhado, layout corrompido → espaço em branco + aviso);
- ✅ Métricas calculadas a partir dos registos existentes (contagens e ocupação do layout);
- ✅ Atalhos de teclado e foco visível para ações principais.

## Roadmap (Fases da spec §7)

1. ✅ **Fundação** — projeto, design system, navegação, ambiente 3D, componentes;
2. ✅ **Editor 3D** (núcleo) — seleção, posicionamento, rotação, remoção, persistência;
3. ⬜ **Operações** — mesas/ocupação, pedidos, cozinha, inventário, funcionários;
4. ⬜ **Simulação** — ciclo de funcionamento, clientes, eventos, efeitos das decisões;
5. ⬜ **Backend** — autenticação, PostgreSQL, Prisma, projetos, validação no servidor;
6. ⬜ **Qualidade** — testes, desempenho 3D, segurança, responsividade, acessibilidade.
