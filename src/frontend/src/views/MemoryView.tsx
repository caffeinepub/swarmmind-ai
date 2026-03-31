import { Brain, ChevronDown, ChevronUp, Image } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type ImageRecord,
  type QueryRecord,
  type UserProfile,
  getBackend,
} from "../backendInstance";

function fmtTime(ts: bigint): string {
  try {
    return new Date(Number(ts) / 1e6).toLocaleString();
  } catch {
    return "Unknown";
  }
}

function QueryRow({ q }: { q: QueryRecord }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: "#0D1426",
        border: "1px solid #1E2A44",
        borderRadius: 8,
        marginBottom: 8,
        overflow: "hidden",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
          padding: "10px 14px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#E6EEF9",
          textAlign: "left",
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "#E6EEF9", marginBottom: 4 }}>
            {q.queryText}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, color: "#9AA8BF" }}>
              {fmtTime(q.timestamp)}
            </span>
            <span style={{ fontSize: 10, color: "#37D67A" }}>
              {Number(q.confidence)}% confidence
            </span>
            {q.topics.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 10,
                  background: "rgba(40,199,255,0.1)",
                  color: "#28C7FF",
                  padding: "1px 6px",
                  borderRadius: 3,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        {open ? (
          <ChevronUp size={14} color="#9AA8BF" />
        ) : (
          <ChevronDown size={14} color="#9AA8BF" />
        )}
      </button>
      {open && (
        <div style={{ padding: "0 14px 14px", borderTop: "1px solid #1E2A44" }}>
          {q.agentResponses.map((a) => (
            <div
              key={a.agentName}
              style={{
                marginTop: 8,
                padding: "8px",
                background: "#070A12",
                borderRadius: 6,
                border: "1px solid #1E2A44",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#28C7FF",
                  marginBottom: 4,
                }}
              >
                {a.agentName} — {Number(a.confidence)}%
              </div>
              <div style={{ fontSize: 12, color: "#9AA8BF" }}>
                {a.conclusion}
              </div>
            </div>
          ))}
          {q.synthesizedAnswer && (
            <div
              style={{
                marginTop: 8,
                padding: "8px",
                background: "rgba(138,92,255,0.05)",
                borderRadius: 6,
                border: "1px solid #8A5CFF30",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#8A5CFF",
                  marginBottom: 4,
                }}
              >
                SYNTHESIS
              </div>
              <div style={{ fontSize: 12, color: "#E6EEF9" }}>
                {q.synthesizedAnswer.slice(0, 300)}
                {q.synthesizedAnswer.length > 300 ? "..." : ""}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MemoryView() {
  const [queries, setQueries] = useState<QueryRecord[]>([]);
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const b = await getBackend();
        const [q, img, p] = await Promise.all([
          b.getQueries(0n, 50n),
          b.getImages(0n, 20n),
          b.getUserProfile(),
        ]);
        setQueries(q);
        setImages(img);
        setProfile(p);
      } catch {
        /* silent */
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 20 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {profile && (
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(40,199,255,0.08), rgba(138,92,255,0.08))",
              border: "1px solid #28C7FF30",
              borderRadius: 10,
              padding: 16,
              marginBottom: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #28C7FF, #8A5CFF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Brain size={20} color="white" />
              </div>
              <div>
                <div
                  style={{ fontSize: 14, fontWeight: 600, color: "#E6EEF9" }}
                >
                  Memory Profile
                </div>
                <div style={{ fontSize: 11, color: "#9AA8BF" }}>
                  Last active: {fmtTime(profile.lastActive)}
                </div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 16 }}>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{ fontSize: 20, fontWeight: 700, color: "#28C7FF" }}
                  >
                    {Number(profile.totalQueries)}
                  </div>
                  <div style={{ fontSize: 10, color: "#9AA8BF" }}>Queries</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{ fontSize: 20, fontWeight: 700, color: "#8A5CFF" }}
                  >
                    {Number(profile.totalImages)}
                  </div>
                  <div style={{ fontSize: 10, color: "#9AA8BF" }}>Images</div>
                </div>
              </div>
            </div>
            {profile.recentTopics.length > 0 && (
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                }}
              >
                {profile.recentTopics.slice(0, 10).map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 10,
                      background: "rgba(255,154,61,0.15)",
                      color: "#FF9A3D",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
        {loading ? (
          <div style={{ textAlign: "center", padding: 40, color: "#9AA8BF" }}>
            Loading memory…
          </div>
        ) : (
          <>
            <div
              style={{
                fontSize: 11,
                color: "#9AA8BF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Query History ({queries.length})
            </div>
            {queries.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: 24,
                  background: "#0D1426",
                  borderRadius: 8,
                  border: "1px solid #1E2A44",
                }}
              >
                <p style={{ color: "#9AA8BF60", fontSize: 12 }}>
                  No queries stored yet. Use the Chat to get started.
                </p>
              </div>
            ) : (
              queries.map((q) => <QueryRow key={Number(q.id)} q={q} />)
            )}
            {images.length > 0 && (
              <>
                <div
                  style={{
                    fontSize: 11,
                    color: "#9AA8BF",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    margin: "20px 0 10px",
                  }}
                >
                  Image Analysis History ({images.length})
                </div>
                {images.map((img) => (
                  <div
                    key={Number(img.id)}
                    style={{
                      background: "#0D1426",
                      border: "1px solid #1E2A44",
                      borderRadius: 8,
                      padding: "10px 14px",
                      marginBottom: 8,
                      display: "flex",
                      gap: 10,
                    }}
                  >
                    <Image size={16} color="#FF9A3D" style={{ marginTop: 2 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: "#E6EEF9" }}>
                        {img.filename}
                      </div>
                      <div
                        style={{ fontSize: 11, color: "#9AA8BF", marginTop: 2 }}
                      >
                        {fmtTime(img.timestamp)}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 4,
                          flexWrap: "wrap",
                          marginTop: 4,
                        }}
                      >
                        {img.tags.map((t) => (
                          <span
                            key={t}
                            style={{
                              fontSize: 10,
                              background: "rgba(255,154,61,0.1)",
                              color: "#FF9A3D",
                              padding: "1px 6px",
                              borderRadius: 3,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
