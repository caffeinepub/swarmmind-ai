import * as d3 from "d3";
import { useEffect, useRef, useState } from "react";
import { getBackend } from "../backendInstance";

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  type: "concept" | "agent" | "topic";
  size: number;
}
interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  label: string;
}

const SEED_NODES: GraphNode[] = [
  { id: "ai", label: "AI Reasoning", type: "concept", size: 16 },
  { id: "knowledge", label: "Knowledge", type: "concept", size: 14 },
  { id: "logic", label: "Logic", type: "agent", size: 12 },
  { id: "data", label: "Data", type: "concept", size: 12 },
  { id: "analysis", label: "Analysis", type: "topic", size: 12 },
  { id: "patterns", label: "Patterns", type: "topic", size: 10 },
  { id: "inference", label: "Inference", type: "agent", size: 10 },
  { id: "synthesis", label: "Synthesis", type: "concept", size: 10 },
];

const SEED_LINKS: GraphLink[] = [
  { source: "ai", target: "knowledge", label: "uses" },
  { source: "ai", target: "logic", label: "applies" },
  { source: "knowledge", target: "data", label: "derived from" },
  { source: "data", target: "analysis", label: "enables" },
  { source: "analysis", target: "patterns", label: "reveals" },
  { source: "logic", target: "inference", label: "drives" },
  { source: "inference", target: "synthesis", label: "produces" },
  { source: "synthesis", target: "ai", label: "improves" },
];

const NODE_COLORS: Record<string, string> = {
  concept: "#28C7FF",
  agent: "#8A5CFF",
  topic: "#FF9A3D",
};

export default function GraphView() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<GraphNode | null>(null);
  const [nodeCount, setNodeCount] = useState(SEED_NODES.length);
  const [edgeCount, setEdgeCount] = useState(SEED_LINKS.length);

  useEffect(() => {
    const buildGraph = async () => {
      let nodes: GraphNode[] = [...SEED_NODES.map((n) => ({ ...n }))];
      let links: GraphLink[] = [...SEED_LINKS.map((l) => ({ ...l }))];

      try {
        const queries = await (await getBackend()).getQueries(0n, 50n);
        for (const q of queries) {
          const qId = `query_${q.id}`;
          if (!nodes.find((n) => n.id === qId)) {
            nodes.push({
              id: qId,
              label: q.queryText.slice(0, 30),
              type: "topic",
              size: 8,
            });
          }
          for (const topic of q.topics) {
            const tId = `topic_${topic}`;
            if (!nodes.find((n) => n.id === tId)) {
              nodes.push({ id: tId, label: topic, type: "topic", size: 10 });
            }
            links.push({ source: "knowledge", target: tId, label: "relates" });
            links.push({ source: tId, target: qId, label: "in" });
          }
        }
      } catch {
        /* use seed data */
      }

      setNodeCount(nodes.length);
      setEdgeCount(links.length);

      const el = containerRef.current;
      if (!el || !svgRef.current) return;
      const W = el.clientWidth;
      const H = el.clientHeight;

      d3.select(svgRef.current).selectAll("*").remove();
      const svg = d3
        .select(svgRef.current)
        .attr("width", W)
        .attr("height", H)
        .style("background", "#070A12");

      const g = svg.append("g");

      svg.call(
        d3
          .zoom<SVGSVGElement, unknown>()
          .scaleExtent([0.3, 3])
          .on("zoom", (event) => {
            g.attr("transform", event.transform);
          }),
      );

      const sim = d3
        .forceSimulation<GraphNode>(nodes)
        .force(
          "link",
          d3
            .forceLink<GraphNode, GraphLink>(links)
            .id((d) => d.id)
            .distance(100),
        )
        .force("charge", d3.forceManyBody<GraphNode>().strength(-300))
        .force("center", d3.forceCenter(W / 2, H / 2))
        .force(
          "collision",
          d3.forceCollide<GraphNode>().radius((d) => d.size + 10),
        );

      const link = g
        .append("g")
        .selectAll("line")
        .data(links)
        .enter()
        .append("line")
        .attr("stroke", "#1E2A44")
        .attr("stroke-width", 1.5)
        .attr("opacity", 0.6);

      const node = g
        .append("g")
        .selectAll("g")
        .data(nodes)
        .enter()
        .append("g")
        .style("cursor", "pointer")
        .on("click", (_event, d) => setSelected(d));

      node.call(
        d3
          .drag<SVGGElement, GraphNode>()
          .on("start", (event, d) => {
            if (!event.active) sim.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }),
      );

      node
        .append("circle")
        .attr("r", (d) => d.size)
        .attr("fill", (d) => `${NODE_COLORS[d.type]}20`)
        .attr("stroke", (d) => NODE_COLORS[d.type])
        .attr("stroke-width", 1.5)
        .style("filter", (d) => `drop-shadow(0 0 6px ${NODE_COLORS[d.type]})`);

      node
        .append("text")
        .text((d) => d.label)
        .attr("dy", (d) => d.size + 12)
        .attr("text-anchor", "middle")
        .attr("fill", "#9AA8BF")
        .attr("font-size", 10);

      sim.on("tick", () => {
        link
          .attr("x1", (d) => (d.source as GraphNode).x ?? 0)
          .attr("y1", (d) => (d.source as GraphNode).y ?? 0)
          .attr("x2", (d) => (d.target as GraphNode).x ?? 0)
          .attr("y2", (d) => (d.target as GraphNode).y ?? 0);
        node.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
      });

      return () => sim.stop();
    };

    const cleanup = buildGraph();
    return () => {
      cleanup.then((fn) => fn?.()).catch(() => {});
    };
  }, []);

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div
        ref={containerRef}
        style={{ flex: 1, position: "relative", overflow: "hidden" }}
      >
        <svg ref={svgRef} style={{ width: "100%", height: "100%" }} />
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            fontSize: 11,
            color: "#9AA8BF",
            background: "rgba(7,10,18,0.8)",
            padding: "4px 10px",
            borderRadius: 4,
            border: "1px solid #1E2A44",
          }}
        >
          Scroll to zoom · Drag to pan · Click node for details
        </div>
      </div>
      <div
        style={{
          width: 220,
          borderLeft: "1px solid #1E2A44",
          background: "#0A0F1B",
          padding: 16,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: "#9AA8BF",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Graph Stats
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <div
            style={{
              flex: 1,
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 6,
              padding: "8px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: "#28C7FF" }}>
              {nodeCount}
            </div>
            <div style={{ fontSize: 10, color: "#9AA8BF" }}>Nodes</div>
          </div>
          <div
            style={{
              flex: 1,
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 6,
              padding: "8px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color: "#8A5CFF" }}>
              {edgeCount}
            </div>
            <div style={{ fontSize: 10, color: "#9AA8BF" }}>Edges</div>
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          {(["concept", "agent", "topic"] as const).map((type) => (
            <div
              key={type}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: NODE_COLORS[type],
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: "#9AA8BF",
                  textTransform: "capitalize",
                }}
              >
                {type}
              </span>
            </div>
          ))}
        </div>
        {selected && (
          <div
            style={{
              marginTop: 12,
              background: "#0D1426",
              border: `1px solid ${NODE_COLORS[selected.type]}40`,
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: NODE_COLORS[selected.type],
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              SELECTED NODE
            </div>
            <div style={{ fontSize: 13, color: "#E6EEF9", fontWeight: 600 }}>
              {selected.label}
            </div>
            <div style={{ fontSize: 11, color: "#9AA8BF", marginTop: 4 }}>
              Type: {selected.type}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
