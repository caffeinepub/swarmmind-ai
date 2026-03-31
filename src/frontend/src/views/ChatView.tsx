import {
  Brain,
  ChevronDown,
  ChevronUp,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getBackend } from "../backendInstance";
import {
  type AgentResult,
  getTopics,
  simulateAgents,
  synthesizeAnswer,
} from "../utils/agentSimulator";

interface Message {
  id: number;
  query: string;
  agents: AgentResult[];
  synthesis: string;
  timestamp: Date;
}

const PERSPECTIVES = [
  { key: "scientist", label: "Scientist", color: "#28C7FF" },
  { key: "philosopher", label: "Philosopher", color: "#8A5CFF" },
  { key: "statistician", label: "Statistician", color: "#37D67A" },
  { key: "skeptic", label: "Skeptic", color: "#FF4D5A" },
];

function perspectiveText(
  key: string,
  agents: AgentResult[],
  query: string,
): string {
  if (key === "scientist") return agents[0]?.conclusion ?? "";
  if (key === "philosopher") {
    const kw =
      query
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 4)[0] || "this";
    return `From a philosophical standpoint, the question of ${kw} invites us to examine the underlying ontological assumptions. Epistemologically, we must ask: what constitutes valid knowledge here? The dialectic between empiricism and rationalism suggests a synthesis is needed.`;
  }
  if (key === "statistician") return agents[4]?.conclusion ?? "";
  if (key === "skeptic") return agents[3]?.conclusion ?? "";
  return "";
}

function AgentCard({ agent, index }: { agent: AgentResult; index: number }) {
  const [expanded, setExpanded] = useState(true);
  const [visibleSteps, setVisibleSteps] = useState(0);

  useEffect(() => {
    setVisibleSteps(0);
    const timers = agent.reasoningSteps.map((_, i) =>
      setTimeout(
        () => setVisibleSteps((v) => Math.max(v, i + 1)),
        index * 200 + i * 350,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [agent, index]);

  return (
    <div
      style={{
        background: "#0D1426",
        border: `1px solid ${agent.color}30`,
        borderRadius: 10,
        marginBottom: 10,
        overflow: "hidden",
        boxShadow: `0 0 16px ${agent.glowColor}`,
      }}
    >
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 14px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#E6EEF9",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: agent.color,
            boxShadow: `0 0 8px ${agent.color}`,
          }}
        />
        <span style={{ fontWeight: 600, fontSize: 13, color: agent.color }}>
          {agent.agentName} Agent
        </span>
        <span
          style={{
            fontSize: 11,
            color: "#9AA8BF",
            background: "#15223A",
            padding: "2px 8px",
            borderRadius: 4,
          }}
        >
          {agent.persona}
        </span>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 80,
              height: 4,
              background: "#1E2A44",
              borderRadius: 2,
            }}
          >
            <div
              style={{
                width: `${agent.confidence}%`,
                height: "100%",
                background: agent.color,
                borderRadius: 2,
                transition: "width 1s",
              }}
            />
          </div>
          <span style={{ fontSize: 11, color: agent.color, fontWeight: 600 }}>
            {agent.confidence}%
          </span>
          {expanded ? (
            <ChevronUp size={14} color="#9AA8BF" />
          ) : (
            <ChevronDown size={14} color="#9AA8BF" />
          )}
        </div>
      </button>
      {expanded && (
        <div style={{ padding: "0 14px 14px" }}>
          <div
            style={{
              borderLeft: `2px solid ${agent.color}40`,
              paddingLeft: 12,
            }}
          >
            {agent.reasoningSteps.slice(0, visibleSteps).map((step, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static list
                key={i}
                style={{
                  marginBottom: 8,
                  opacity: 1,
                  animation: "fadeIn 0.4s ease",
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: agent.color,
                    fontWeight: 700,
                    marginRight: 6,
                  }}
                >
                  Step {i + 1}
                </span>
                <span
                  style={{ fontSize: 12, color: "#9AA8BF", lineHeight: 1.6 }}
                >
                  {step}
                </span>
              </div>
            ))}
            {visibleSteps < agent.reasoningSteps.length && (
              <div style={{ fontSize: 11, color: "#9AA8BF40" }}>Reasoning…</div>
            )}
          </div>
          <div
            style={{
              marginTop: 10,
              padding: "10px",
              background: `${agent.color}0D`,
              borderRadius: 6,
              border: `1px solid ${agent.color}20`,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: agent.color,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Conclusion —{" "}
            </span>
            <span style={{ fontSize: 12, color: "#E6EEF9" }}>
              {agent.conclusion}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChatView() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("scientist");
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<unknown>(null);

  const hasSpeech =
    "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.slice(0, 300));
    u.rate = 0.95;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const startListening = () => {
    // @ts-ignore: Web Speech API
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    // @ts-ignore: Web Speech API instance
    const recognition = new SR() as {
      continuous: boolean;
      interimResults: boolean;
      onresult: (e: {
        results: ArrayLike<ArrayLike<{ transcript: string }>>;
      }) => void;
      onend: () => void;
      start: () => void;
    };
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      setInput(e.results[0][0].transcript);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  const handleSubmit = async () => {
    const q = input.trim();
    if (!q || loading) return;
    setInput("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    const agents = simulateAgents(q);
    const synthesis = synthesizeAnswer(agents, q);
    const msg: Message = {
      id: Date.now(),
      query: q,
      agents,
      synthesis,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, msg]);
    setLoading(false);
    speak(synthesis.slice(0, 250));
    try {
      const topics = getTopics(q);
      const backendAgents = agents.map((a) => ({
        agentName: a.agentName,
        persona: a.persona,
        reasoningSteps: a.reasoningSteps,
        conclusion: a.conclusion,
        confidence: BigInt(a.confidence),
      }));
      await (await getBackend()).storeQuery(
        q,
        backendAgents,
        synthesis,
        BigInt(
          Math.round(
            agents.reduce((s, a) => s + a.confidence, 0) / agents.length,
          ),
        ),
        topics,
      );
    } catch {
      /* silent */
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const lastMsg = messages[messages.length - 1];

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Chat column */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
          {messages.length === 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 12,
              }}
            >
              <Brain size={40} color="#28C7FF" style={{ opacity: 0.5 }} />
              <p
                style={{ color: "#9AA8BF", fontSize: 14, textAlign: "center" }}
              >
                Ask anything. Five AI agents will reason from different angles.
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <div key={msg.id} style={{ marginBottom: 24 }}>
              <div
                style={{
                  background: "rgba(40,199,255,0.08)",
                  border: "1px solid #1E2A44",
                  borderRadius: 8,
                  padding: "10px 14px",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{ fontSize: 11, color: "#9AA8BF", marginRight: 8 }}
                >
                  YOU
                </span>
                <span style={{ fontSize: 13, color: "#E6EEF9" }}>
                  {msg.query}
                </span>
              </div>
              {msg.agents.map((a, i) => (
                <AgentCard key={a.agentName} agent={a} index={i} />
              ))}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, rgba(138,92,255,0.1), rgba(40,199,255,0.1))",
                  border: "1px solid #8A5CFF40",
                  borderRadius: 10,
                  padding: "14px",
                  marginTop: 4,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: "#8A5CFF",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    marginBottom: 8,
                  }}
                >
                  SWARM SYNTHESIS
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: "#E6EEF9",
                    lineHeight: 1.7,
                    whiteSpace: "pre-line",
                  }}
                >
                  {msg.synthesis}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                padding: "12px 0",
              }}
            >
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2].map((i) => (
                  <div
                    // biome-ignore lint/suspicious/noArrayIndexKey: static list
                    key={i}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#28C7FF",
                      animation: `pulse 1.2s ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: 12, color: "#9AA8BF" }}>
                Agents reasoning…
              </span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        {/* Input */}
        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid #1E2A44",
            background: "#0A0F1B",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            {speaking ? (
              <button
                type="button"
                onClick={stopSpeaking}
                style={{
                  padding: "8px",
                  background: "rgba(255,77,90,0.1)",
                  border: "1px solid #FF4D5A40",
                  borderRadius: 8,
                  cursor: "pointer",
                  color: "#FF4D5A",
                }}
              >
                <VolumeX size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  lastMsg && speak(lastMsg.synthesis.slice(0, 300))
                }
                style={{
                  padding: "8px",
                  background: "#15223A",
                  border: "1px solid #1E2A44",
                  borderRadius: 8,
                  cursor: "pointer",
                  color: "#9AA8BF",
                }}
              >
                <Volume2 size={16} />
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && !e.shiftKey && handleSubmit()
              }
              placeholder="Ask the swarm anything…"
              style={{
                flex: 1,
                background: "#0D1426",
                border: "1px solid #1E2A44",
                borderRadius: 8,
                padding: "8px 14px",
                color: "#E6EEF9",
                fontSize: 13,
                outline: "none",
              }}
            />
            {hasSpeech && (
              <button
                type="button"
                onClick={startListening}
                style={{
                  padding: "8px",
                  background: listening ? "rgba(255,77,90,0.15)" : "#15223A",
                  border: `1px solid ${listening ? "#FF4D5A" : "#1E2A44"}`,
                  borderRadius: 8,
                  cursor: "pointer",
                  color: listening ? "#FF4D5A" : "#9AA8BF",
                }}
              >
                {listening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
            )}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!input.trim() || loading}
              style={{
                padding: "8px 16px",
                background: input.trim() && !loading ? "#28C7FF" : "#15223A",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                color: input.trim() && !loading ? "#070A12" : "#9AA8BF",
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Perspectives panel */}
      {lastMsg && (
        <div
          style={{
            width: 300,
            borderLeft: "1px solid #1E2A44",
            background: "#0A0F1B",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{ padding: "12px 14px", borderBottom: "1px solid #1E2A44" }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#9AA8BF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Multi-Perspective View
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 4,
              padding: "8px",
              borderBottom: "1px solid #1E2A44",
            }}
          >
            {PERSPECTIVES.map((p) => (
              <button
                type="button"
                key={p.key}
                onClick={() => setActiveTab(p.key)}
                style={{
                  flex: 1,
                  padding: "4px",
                  fontSize: 10,
                  fontWeight: 600,
                  borderRadius: 4,
                  border:
                    activeTab === p.key
                      ? `1px solid ${p.color}`
                      : "1px solid transparent",
                  background:
                    activeTab === p.key ? `${p.color}15` : "transparent",
                  color: activeTab === p.key ? p.color : "#9AA8BF",
                  cursor: "pointer",
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: "12px" }}>
            {PERSPECTIVES.filter((p) => p.key === activeTab).map((p) => (
              <div key={p.key}>
                <div
                  style={{
                    fontSize: 11,
                    color: p.color,
                    fontWeight: 700,
                    marginBottom: 8,
                    letterSpacing: "0.08em",
                  }}
                >
                  {p.label.toUpperCase()} PERSPECTIVE
                </div>
                <p style={{ fontSize: 12, color: "#9AA8BF", lineHeight: 1.7 }}>
                  {perspectiveText(p.key, lastMsg.agents, lastMsg.query)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
