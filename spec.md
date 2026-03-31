# SwarmMind AI - Phase 3 Enhancements

## Current State

SwarmMind AI is a multi-agent browser app with 7 tabs: Chat, Camera, Upload, Graph, Memory, Analytics, TF Playground.

- **Analytics** (`AnalyticsView.tsx`): Shows 4 stat cards from backend. Agent Usage radar chart is 100% hardcoded static data. Confidence trend is randomly generated on mount. No real swarm metrics. No export.
- **Memory** (`MemoryView.tsx`): Shows query history (50 entries) and image history (20 entries) in separate sections. No search, no filter, no export. Both Chat and ImageUpload already write to backend automatically.
- **TF Playground** (`TFPlaygroundView.tsx`, 1127 lines): Architecture is hardcoded as `[2, H, H, 1]` - only hidden layer size (H) is configurable. No add/remove layers. No weight inspector. No usage guide. Visual canvas shows 4 layers but TF model is 3 layers (mismatch). Only XOR and Spiral tasks.
- **Agent Simulator** (`agentSimulator.ts`): 5 agents with hardcoded confidence values. No Critic or Synthesizer agent type.
- **Knowledge Graph** (`GraphView.tsx`): Click on node shows info in sidebar panel. No expansion of related concepts on click.

## Requested Changes (Diff)

### Add
- **Analytics swarm data section**: Pull `getQueries(0n, 200n)` client-side, compute real per-agent response counts, questions per agent type, activity timeline from actual timestamps. Replace hardcoded `AGENT_DATA` radar chart with computed data. Replace random confidence trend with data from stored queries.
- **Analytics export button**: Download all analytics data as JSON.
- **Memory search/filter**: Search input to filter by query text or filename. Type filter toggle (All / Chat / Image). Each entry shows a type badge.
- **Memory export button**: Download all memory entries as JSON.
- **Memory unified view option**: A toggle to view as unified timeline (Chat + Image entries sorted by timestamp) vs. separate sections.
- **TF Playground architecture builder**: Dynamic layer configuration panel — add/remove hidden layers, set neuron count per layer independently. Minimum 1 hidden layer, maximum 4. Update canvas `buildNetwork` and `trainModel` to use dynamic layer config.
- **TF Playground usage guide panel**: A collapsible "How to Use" section inside the right panel listing step-by-step instructions for the Playground.
- **TF Playground weight inspector**: Hovering a connection on the canvas shows a tooltip with the exact weight value.
- **TF Playground additional task**: Add "Regression" task (sine wave prediction) in addition to XOR and Spiral.
- **TF Playground fix architecture mismatch**: Align visual canvas layers with actual TF model architecture.
- **New agents in agentSimulator**: Add "Critic" agent (challenges assumptions, asks counter-questions) and "Synthesizer" agent (produces structured bullet-point summary). Update `simulateAgents` to return 7 agents. Update `synthesizeAnswer` to incorporate them.
- **Knowledge graph node expansion**: Clicking a node dynamically adds 2-3 related concept nodes connected to it, expanding the graph visually.

### Modify
- **AnalyticsView**: Replace hardcoded `AGENT_DATA` with computed data from `getQueries`. Compute `confTrend` from real query confidence values. Add real activity timeline chart. Add export button.
- **MemoryView**: Add search state + filter toggle. Add type badge to each entry. Add export button. Optionally add unified timeline view.
- **TFPlaygroundView**: Replace single `hiddenSize` slider with dynamic layer builder (array of layer sizes). Update `buildNetwork`, `runForwardPass`, and `trainModel` to accept dynamic layer array. Add weight inspector tooltip on canvas hover. Add usage guide section. Add Regression task option.
- **agentSimulator.ts**: Add 2 new agent definitions. Update `simulateAgents` to return 7 agents. Update `synthesizeAnswer` template.
- **GraphView**: On node click, add 2-3 auto-generated related concept nodes and edges to the existing graph and restart simulation.

### Remove
- Nothing to remove.

## Implementation Plan

1. **agentSimulator.ts**: Add Critic agent (red/challenge tone, 3 steps, confidence ~60) and Synthesizer agent (teal/structured tone, 4 steps, confidence ~85). Update `synthesizeAnswer` to reference them. Keep all existing 5 agents.

2. **AnalyticsView.tsx**: On mount, also call `getQueries(0n, 200n)`. From results, compute: per-agent name → response count map, real confidence trend (last 10 queries by timestamp), real daily activity timeline from timestamps. Replace `AGENT_DATA` constant with computed map. Add export-as-JSON button at top right.

3. **MemoryView.tsx**: Add `search` state (string) and `filter` state (`'all' | 'chat' | 'image'`). Filter `queries` and `images` arrays by search text before rendering. Add type badge (CHAT/IMAGE) to each entry. Add a unified timeline toggle that merges and sorts both arrays by timestamp. Add export-as-JSON button.

4. **TFPlaygroundView.tsx**:
   - Replace `hiddenSize: number` state with `layerSizes: number[]` (e.g., default `[4, 4]` = 2 hidden layers of 4 each).
   - Add architecture builder UI: list of layer rows (each with neuron count slider + remove button) and an "Add Layer" button. Cap at 4 hidden layers, min 1.
   - Update `buildNetwork(canvas, layerSizes)` to position neurons for `[2, ...layerSizes, 1]` dynamic architecture.
   - Update `runForwardPass(input)` to iterate `layerSizes.length` weight matrices dynamically.
   - Update `trainModel()` to build `tf.sequential` with `layerSizes.map(s => Dense(s, sigmoid))` + final `Dense(1, sigmoid)`.
   - Add canvas mouse-move handler: detect cursor proximity to connections, show floating tooltip div with weight value.
   - Add Regression task: generate sine wave samples `(x, sin(x))`, use MSE loss.
   - Add collapsible usage guide section in right panel.
   - Fix architecture mismatch: visual canvas always uses `[2, ...layerSizes, 1]` matching the TF model.

5. **GraphView.tsx**: On node click, check if node has been expanded (use a Set ref). If not, generate 2-3 related concept nodes based on the clicked node's label (keyword-based), add them to the local nodes/links arrays, restart the D3 simulation.
