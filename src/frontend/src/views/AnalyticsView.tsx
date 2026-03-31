import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getBackend } from "../backendInstance";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function genDailyData(total: number) {
  const base = Math.max(1, Math.floor(total / 7));
  return DAYS.map((day, i) => ({
    day,
    queries: base + (i % 3) + Math.floor(Math.random() * 2),
  }));
}

function genConfidenceTrend() {
  return DAYS.map((day) => ({
    day,
    confidence: 65 + Math.floor(Math.random() * 25),
  }));
}

const AGENT_DATA = [
  { agent: "Scientific", value: 85 },
  { agent: "Logical", value: 90 },
  { agent: "Creative", value: 70 },
  { agent: "Critical", value: 75 },
  { agent: "Probabilistic", value: 80 },
];

const CHART_STYLE = {
  background: "transparent",
  fontSize: 11,
};

export default function AnalyticsView() {
  const [totalQueries, setTotalQueries] = useState(0);
  const [totalImages, setTotalImages] = useState(0);
  const [avgConf, setAvgConf] = useState(0);
  const [topicData, setTopicData] = useState<
    { topic: string; count: number }[]
  >([]);
  const [dailyData, setDailyData] = useState(genDailyData(0));
  const [confTrend] = useState(genConfidenceTrend);

  useEffect(() => {
    getBackend()
      .then((b) => b.getAnalytics())
      .then((data) => {
        setTotalQueries(Number(data.totalQueries));
        setTotalImages(Number(data.totalImages));
        setAvgConf(Number(data.averageConfidence));
        const topics = data.topicFrequency.map(([topic, count]) => ({
          topic,
          count: Number(count),
        }));
        setTopicData(topics.slice(0, 8));
        setDailyData(genDailyData(Number(data.totalQueries)));
      })
      .catch(() => {});
  }, []);

  const statCards = [
    { label: "Total Queries", value: totalQueries, color: "#28C7FF" },
    { label: "Total Images", value: totalImages, color: "#8A5CFF" },
    { label: "Avg Confidence", value: `${avgConf}%`, color: "#37D67A" },
    { label: "Topics Tracked", value: topicData.length, color: "#FF9A3D" },
  ];

  const maxBubble = Math.max(...topicData.map((t) => t.count), 1);

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 20 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Stat cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 12,
            marginBottom: 20,
          }}
        >
          {statCards.map((s) => (
            <div
              key={s.label}
              style={{
                background: "#0D1426",
                border: `1px solid ${s.color}30`,
                borderRadius: 10,
                padding: 16,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: "#9AA8BF", marginTop: 4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 10,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#28C7FF",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              QUERY ACTIVITY
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={dailyData} style={CHART_STYLE}>
                <defs>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#28C7FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#28C7FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2A44" />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "#9AA8BF", fontSize: 10 }}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#9AA8BF", fontSize: 10 }}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0D1426",
                    border: "1px solid #1E2A44",
                    borderRadius: 6,
                    fontSize: 11,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="queries"
                  stroke="#28C7FF"
                  fill="url(#cyanGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 10,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#37D67A",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              CONFIDENCE TREND
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={confTrend} style={CHART_STYLE}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2A44" />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "#9AA8BF", fontSize: 10 }}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#9AA8BF", fontSize: 10 }}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0D1426",
                    border: "1px solid #1E2A44",
                    borderRadius: 6,
                    fontSize: 11,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="confidence"
                  stroke="#37D67A"
                  strokeWidth={2}
                  dot={{ fill: "#37D67A", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts row 2 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 10,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#8A5CFF",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              AGENT USAGE
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart cx="50%" cy="50%" outerRadius={70} data={AGENT_DATA}>
                <PolarGrid stroke="#1E2A44" />
                <PolarAngleAxis
                  dataKey="agent"
                  tick={{ fill: "#9AA8BF", fontSize: 10 }}
                />
                <Radar
                  dataKey="value"
                  stroke="#8A5CFF"
                  fill="#8A5CFF"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0D1426",
                    border: "1px solid #1E2A44",
                    borderRadius: 6,
                    fontSize: 11,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 10,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#FF9A3D",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              TOP TOPICS
            </div>
            {topicData.length === 0 ? (
              <div
                style={{
                  color: "#9AA8BF60",
                  fontSize: 12,
                  textAlign: "center",
                  padding: 40,
                }}
              >
                No topics yet. Chat to add data.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={topicData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2A44" />
                  <XAxis
                    type="number"
                    tick={{ fill: "#9AA8BF", fontSize: 10 }}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="topic"
                    tick={{ fill: "#9AA8BF", fontSize: 10 }}
                    axisLine={false}
                    width={70}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0D1426",
                      border: "1px solid #1E2A44",
                      borderRadius: 6,
                      fontSize: 11,
                    }}
                  />
                  <Bar dataKey="count" fill="#FF9A3D" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Topic bubbles */}
        {topicData.length > 0 && (
          <div
            style={{
              background: "#0D1426",
              border: "1px solid #1E2A44",
              borderRadius: 10,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#28C7FF",
                fontWeight: 700,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              TOPIC CLUSTERS
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                alignItems: "center",
                minHeight: 80,
              }}
            >
              {topicData.map((t, i) => {
                const size = 40 + (t.count / maxBubble) * 60;
                const colors = [
                  "#28C7FF",
                  "#8A5CFF",
                  "#FF9A3D",
                  "#37D67A",
                  "#FF4D5A",
                ];
                const c = colors[i % colors.length];
                return (
                  <div
                    // biome-ignore lint/suspicious/noArrayIndexKey: static list
                    key={i}
                    style={{
                      width: size,
                      height: size,
                      borderRadius: "50%",
                      background: `${c}20`,
                      border: `2px solid ${c}60`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: Math.max(9, size / 6),
                      color: c,
                      textAlign: "center",
                      padding: 4,
                      fontWeight: 600,
                    }}
                  >
                    {t.topic.slice(0, 8)}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
