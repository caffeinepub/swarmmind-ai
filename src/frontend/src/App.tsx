import {
  BarChart3,
  Brain,
  Camera,
  ChevronRight,
  Cpu,
  ImageIcon,
  MessageSquare,
  Network,
  Settings,
  Zap,
} from "lucide-react";
import { useState } from "react";
import AnalyticsView from "./views/AnalyticsView";
import CameraView from "./views/CameraView";
import ChatView from "./views/ChatView";
import GraphView from "./views/GraphView";
import ImageUploadView from "./views/ImageUploadView";
import MemoryView from "./views/MemoryView";
import TFPlaygroundView from "./views/TFPlaygroundView";

type View =
  | "chat"
  | "camera"
  | "upload"
  | "graph"
  | "memory"
  | "analytics"
  | "tfplayground";

const NAV = [
  {
    id: "chat" as View,
    label: "Chat",
    sub: "Swarm Reasoning",
    Icon: MessageSquare,
  },
  { id: "camera" as View, label: "Camera", sub: "Pose & Lens", Icon: Camera },
  {
    id: "upload" as View,
    label: "Image Upload",
    sub: "AI Analysis",
    Icon: ImageIcon,
  },
  {
    id: "graph" as View,
    label: "Graph View",
    sub: "Knowledge Map",
    Icon: Network,
  },
  { id: "memory" as View, label: "Memory", sub: "History", Icon: Brain },
  {
    id: "analytics" as View,
    label: "Analytics",
    sub: "Dashboard",
    Icon: BarChart3,
  },
  {
    id: "tfplayground" as View,
    label: "TF Playground",
    sub: "Neural Lab",
    Icon: Cpu,
  },
];

const VIEWS: Record<View, string> = {
  chat: "Multi-Agent Swarm Reasoning",
  camera: "Live Camera Analysis",
  upload: "Image Upload & Analysis",
  graph: "Knowledge Graph",
  memory: "Memory & History",
  analytics: "Analytics Dashboard",
  tfplayground: "TensorFlow Neural Playground",
};

export default function App() {
  const [active, setActive] = useState<View>("chat");

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        background: "#070A12",
        color: "#E6EEF9",
        fontFamily: "Inter, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          minWidth: 240,
          background: "#0A0F1B",
          borderRight: "1px solid #1E2A44",
          display: "flex",
          flexDirection: "column",
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "20px 16px 16px",
            borderBottom: "1px solid #1E2A44",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 32,
                height: 32,
                background: "linear-gradient(135deg, #28C7FF, #8A5CFF)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={18} color="white" />
            </div>
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#E6EEF9",
                  letterSpacing: "0.05em",
                }}
              >
                SwarmMind
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "#28C7FF",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                AI System
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          <div
            style={{
              fontSize: 10,
              color: "#9AA8BF",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "4px 8px 8px",
            }}
          >
            Navigation
          </div>
          {NAV.map(({ id, label, sub, Icon }) => {
            const isActive = active === id;
            return (
              <button
                type="button"
                key={id}
                data-ocid={`nav.${id}.link`}
                onClick={() => setActive(id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  marginBottom: 2,
                  textAlign: "left",
                  background: isActive
                    ? "rgba(40,199,255,0.08)"
                    : "transparent",
                  color: isActive ? "#28C7FF" : "#9AA8BF",
                  transition: "all 0.15s",
                }}
              >
                <Icon size={16} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div
                    style={{ fontSize: 13, fontWeight: isActive ? 600 : 400 }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: isActive ? "#28C7FF80" : "#9AA8BF60",
                    }}
                  >
                    {sub}
                  </div>
                </div>
                {isActive && <ChevronRight size={12} />}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid #1E2A44" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg, #8A5CFF, #28C7FF)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              U
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "#E6EEF9" }}>User</div>
              <div style={{ fontSize: 10, color: "#37D67A" }}>● Active</div>
            </div>
            <Settings size={14} color="#9AA8BF" style={{ cursor: "pointer" }} />
          </div>
        </div>
      </aside>

      {/* Main */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            height: 52,
            borderBottom: "1px solid #1E2A44",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            background: "#0A0F1B",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 6,
                height: 6,
                background: "#28C7FF",
                borderRadius: "50%",
              }}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#E6EEF9",
              }}
            >
              {VIEWS[active]}
            </span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: 12,
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 11, color: "#9AA8BF" }}>
              SYSTEM STATUS
            </span>
            <div
              style={{
                fontSize: 11,
                color: "#37D67A",
                background: "rgba(55,214,122,0.1)",
                padding: "2px 8px",
                borderRadius: 4,
                border: "1px solid rgba(55,214,122,0.3)",
              }}
            >
              ONLINE
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          {active === "chat" && <ChatView />}
          {active === "camera" && <CameraView />}
          {active === "upload" && <ImageUploadView />}
          {active === "graph" && <GraphView />}
          {active === "memory" && <MemoryView />}
          {active === "analytics" && <AnalyticsView />}
          {active === "tfplayground" && <TFPlaygroundView />}
        </div>
      </main>
    </div>
  );
}
