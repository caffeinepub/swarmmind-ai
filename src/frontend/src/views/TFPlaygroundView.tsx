import * as tf from "@tensorflow/tfjs";
import { Activity, Brain, Cpu, Play, RotateCcw, Zap } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ── Types ────────────────────────────────────────────────────────────────────

interface Neuron {
  id: string;
  layerIdx: number;
  neuronIdx: number;
  x: number;
  y: number;
  activation: number;
  radius: number;
}

interface Connection {
  from: Neuron;
  to: Neuron;
  weight: number; // -1 to 1
}

interface Pulse {
  id: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number; // 0–1
  color: string;
  speed: number;
  layerIdx: number;
}

interface LossPoint {
  epoch: number;
  loss: number;
}

type Task = "xor" | "spiral";

// ── Spiral data generator ────────────────────────────────────────────────────

function generateSpiral(n: number): { xs: number[][]; ys: number[] } {
  const xs: number[][] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const r = (i / n) * 5;
    const t = ((1.75 * i) / n) * 2 * Math.PI;
    const noise = () => (Math.random() - 0.5) * 0.3;
    xs.push([r * Math.sin(t) + noise(), r * Math.cos(t) + noise()]);
    ys.push(0);
    xs.push([
      r * Math.sin(t + Math.PI) + noise(),
      r * Math.cos(t + Math.PI) + noise(),
    ]);
    ys.push(1);
  }
  return { xs, ys };
}

// ── Canvas helpers ────────────────────────────────────────────────────────────

function buildNetwork(
  canvas: HTMLCanvasElement,
  hiddenSize: number,
  activations: number[][],
): { neurons: Neuron[]; connections: Connection[] } {
  const W = canvas.width;
  const H = canvas.height;
  const layers = [2, hiddenSize, hiddenSize, 2];
  const xPad = 80;
  const xStep = (W - xPad * 2) / (layers.length - 1);

  const neurons: Neuron[] = [];
  layers.forEach((count, li) => {
    const yPad = H / (count + 1);
    for (let ni = 0; ni < count; ni++) {
      const act = activations[li]?.[ni] ?? 0;
      neurons.push({
        id: `${li}-${ni}`,
        layerIdx: li,
        neuronIdx: ni,
        x: xPad + li * xStep,
        y: yPad * (ni + 1),
        activation: act,
        radius: 18,
      });
    }
  });

  const connections: Connection[] = [];
  for (let li = 0; li < layers.length - 1; li++) {
    const fromLayer = neurons.filter((n) => n.layerIdx === li);
    const toLayer = neurons.filter((n) => n.layerIdx === li + 1);
    for (const from of fromLayer) {
      for (const to of toLayer) {
        connections.push({ from, to, weight: 0 });
      }
    }
  }

  return { neurons, connections };
}

function activationColor(act: number): string {
  // 0=dark, 1=bright cyan
  const a = Math.max(0, Math.min(1, act));
  const r = Math.round(10 + a * (40 - 10));
  const g = Math.round(20 + a * (199 - 20));
  const b = Math.round(40 + a * (255 - 40));
  return `rgb(${r},${g},${b})`;
}

function weightColor(w: number): string {
  if (w >= 0) {
    const a = Math.min(1, Math.abs(w));
    return `rgba(40, 199, 255, ${0.05 + a * 0.55})`;
  }
  const a = Math.min(1, Math.abs(w));
  return `rgba(138, 92, 255, ${0.05 + a * 0.55})`;
}

// ── Main component ────────────────────────────────────────────────────────────

export default function TFPlaygroundView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const modelRef = useRef<tf.Sequential | null>(null);
  const weightsRef = useRef<number[][]>([]); // per connection layer

  const [hiddenSize, setHiddenSize] = useState(4);
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(500);
  const [task, setTask] = useState<Task>("xor");
  const [training, setTraining] = useState(false);
  const [lossHistory, setLossHistory] = useState<LossPoint[]>([]);
  const [finalLoss, setFinalLoss] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [trainTime, setTrainTime] = useState<number | null>(null);
  const [paramCount, setParamCount] = useState<number>(0);
  const [modelTrained, setModelTrained] = useState(false);

  // Canvas state managed via refs for animation loop
  const activationsRef = useRef<number[][]>([[], [], [], []]);
  const pulsesRef = useRef<Pulse[]>([]);
  const pulseIdRef = useRef(0);
  const neuronsRef = useRef<Neuron[]>([]);
  const hiddenSizeRef = useRef(hiddenSize);
  hiddenSizeRef.current = hiddenSize;

  // ── Forward pass simulation ────────────────────────────────────────────────

  const runForwardPass = useCallback((input: number[]) => {
    const layers = [input];
    let current = input;

    // layer 1 hidden
    const h1: number[] = [];
    const w1 = weightsRef.current[0] ?? [];
    const sz = hiddenSizeRef.current;
    for (let ni = 0; ni < sz; ni++) {
      let sum = 0;
      for (let ii = 0; ii < current.length; ii++) {
        const idx = ii * sz + ni;
        sum += current[ii] * (w1[idx] ?? Math.random() - 0.5);
      }
      h1.push(1 / (1 + Math.exp(-sum))); // sigmoid
    }
    layers.push(h1);
    current = h1;

    // layer 2 hidden
    const h2: number[] = [];
    const w2 = weightsRef.current[1] ?? [];
    for (let ni = 0; ni < sz; ni++) {
      let sum = 0;
      for (let ii = 0; ii < current.length; ii++) {
        const idx = ii * sz + ni;
        sum += current[ii] * (w2[idx] ?? Math.random() - 0.5);
      }
      h2.push(1 / (1 + Math.exp(-sum)));
    }
    layers.push(h2);
    current = h2;

    // output
    const out: number[] = [];
    const wo = weightsRef.current[2] ?? [];
    for (let ni = 0; ni < 2; ni++) {
      let sum = 0;
      for (let ii = 0; ii < current.length; ii++) {
        const idx = ii * 2 + ni;
        sum += current[ii] * (wo[idx] ?? Math.random() - 0.5);
      }
      out.push(1 / (1 + Math.exp(-sum)));
    }
    layers.push(out);

    activationsRef.current = layers;

    // Fire pulses for each layer transition
    const layerCount = 4;
    for (let li = 0; li < layerCount - 1; li++) {
      setTimeout(() => {
        const fromNeurons = neuronsRef.current.filter((n) => n.layerIdx === li);
        const toNeurons = neuronsRef.current.filter(
          (n) => n.layerIdx === li + 1,
        );
        const colors = ["#28C7FF", "#8A5CFF", "#37D67A"];
        for (const fn of fromNeurons) {
          for (const tn of toNeurons) {
            pulsesRef.current.push({
              id: pulseIdRef.current++,
              fromX: fn.x,
              fromY: fn.y,
              toX: tn.x,
              toY: tn.y,
              progress: 0,
              color: colors[li % colors.length],
              speed: 0.025 + Math.random() * 0.015,
              layerIdx: li,
            });
          }
        }
      }, li * 180);
    }
  }, []);

  // ── Canvas draw loop ───────────────────────────────────────────────────────

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { neurons, connections } = buildNetwork(
      canvas,
      hiddenSizeRef.current,
      activationsRef.current,
    );
    neuronsRef.current = neurons;

    // Update connection weights from weightsRef
    for (let li = 0; li < 3; li++) {
      const layerConns = connections.filter((c) => c.from.layerIdx === li);
      const flatW = weightsRef.current[li] ?? [];
      layerConns.forEach((c, i) => {
        c.weight = Math.tanh(flatW[i] ?? 0);
      });
    }

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background grid
    ctx.strokeStyle = "rgba(30,42,68,0.4)";
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw connections
    for (const conn of connections) {
      ctx.beginPath();
      ctx.moveTo(conn.from.x, conn.from.y);
      ctx.lineTo(conn.to.x, conn.to.y);
      const absW = Math.abs(conn.weight);
      ctx.strokeStyle = weightColor(conn.weight);
      ctx.lineWidth = 0.5 + absW * 2.5;
      ctx.stroke();
    }

    // Draw pulses
    pulsesRef.current = pulsesRef.current.filter((p) => p.progress <= 1);
    for (const pulse of pulsesRef.current) {
      pulse.progress += pulse.speed;
      const t = Math.min(1, pulse.progress);
      const px = pulse.fromX + (pulse.toX - pulse.fromX) * t;
      const py = pulse.fromY + (pulse.toY - pulse.fromY) * t;
      const grd = ctx.createRadialGradient(px, py, 0, px, py, 6);
      grd.addColorStop(0, pulse.color);
      grd.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    }

    // Draw neurons
    for (const n of neurons) {
      const act = activationsRef.current[n.layerIdx]?.[n.neuronIdx] ?? 0;
      const col = activationColor(act);

      // Outer glow
      const glowGrd = ctx.createRadialGradient(
        n.x,
        n.y,
        0,
        n.x,
        n.y,
        n.radius * 2.2,
      );
      glowGrd.addColorStop(
        0,
        `${col.replace("rgb", "rgba").replace(")", ",0.3)")}`,
      );
      glowGrd.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = glowGrd;
      ctx.fill();

      // Core
      const coreGrd = ctx.createRadialGradient(
        n.x - n.radius * 0.3,
        n.y - n.radius * 0.3,
        0,
        n.x,
        n.y,
        n.radius,
      );
      const brightCol = activationColor(Math.min(1, act * 1.4));
      coreGrd.addColorStop(0, brightCol);
      coreGrd.addColorStop(1, "#0D1426");
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = coreGrd;
      ctx.fill();

      // Border
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.strokeStyle = act > 0.5 ? "#28C7FF" : "#1E2A44";
      ctx.lineWidth = act > 0.5 ? 1.5 : 0.8;
      ctx.stroke();

      // Activation label
      ctx.fillStyle = act > 0.3 ? "#E6EEF9" : "#9AA8BF60";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.fillText(act.toFixed(2), n.x, n.y + n.radius + 13);

      // Layer label
      const layerLabels = ["IN", "H1", "H2", "OUT"];
      if (n.neuronIdx === 0) {
        ctx.fillStyle = "#9AA8BF";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(layerLabels[n.layerIdx], n.x, 16);
      }
    }

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    // Initialize activations with random
    activationsRef.current = [
      [Math.random(), Math.random()],
      Array.from({ length: hiddenSize }, () => Math.random() * 0.5),
      Array.from({ length: hiddenSize }, () => Math.random() * 0.5),
      [Math.random() * 0.5, Math.random() * 0.5],
    ];
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw, hiddenSize]);

  // ── Canvas resize ──────────────────────────────────────────────────────────

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });
    ro.observe(canvas);
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    return () => ro.disconnect();
  }, []);

  // ── Click to fire neuron ───────────────────────────────────────────────────

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
      const my = (e.clientY - rect.top) * (canvas.height / rect.height);
      for (const n of neuronsRef.current) {
        const dx = mx - n.x;
        const dy = my - n.y;
        if (Math.sqrt(dx * dx + dy * dy) < n.radius + 4) {
          const newActs = activationsRef.current.map((layer) => [...layer]);
          if (!newActs[n.layerIdx]) newActs[n.layerIdx] = [];
          newActs[n.layerIdx][n.neuronIdx] = 1;
          activationsRef.current = newActs;
          runForwardPass(activationsRef.current[0]);
          break;
        }
      }
    },
    [runForwardPass],
  );

  // ── TF Training ────────────────────────────────────────────────────────────

  const trainModel = useCallback(async () => {
    if (training) return;
    setTraining(true);
    setLossHistory([]);
    setFinalLoss(null);
    setAccuracy(null);
    setTrainTime(null);
    setModelTrained(false);

    const startTime = Date.now();

    try {
      // Dispose old model
      if (modelRef.current) {
        modelRef.current.dispose();
        modelRef.current = null;
      }

      const model = tf.sequential();
      model.add(
        tf.layers.dense({
          inputShape: [2],
          units: hiddenSize,
          activation: "sigmoid",
        }),
      );
      model.add(tf.layers.dense({ units: hiddenSize, activation: "sigmoid" }));
      model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));
      model.compile({
        optimizer: tf.train.adam(learningRate),
        loss: "binaryCrossentropy",
        metrics: ["accuracy"],
      });

      setParamCount(model.countParams());
      modelRef.current = model;

      let xs: tf.Tensor2D;
      let ys: tf.Tensor2D;

      if (task === "xor") {
        xs = tf.tensor2d([
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
        ]);
        ys = tf.tensor2d([[0], [1], [1], [0]]);
      } else {
        const spiral = generateSpiral(50);
        xs = tf.tensor2d(spiral.xs);
        ys = tf.tensor2d(spiral.ys.map((y) => [y]));
      }

      const lossAccum: LossPoint[] = [];

      await model.fit(xs, ys, {
        epochs,
        batchSize: task === "xor" ? 4 : 32,
        shuffle: true,
        callbacks: {
          onEpochEnd: (epoch: number, logs?: Record<string, number>) => {
            if (logs && (epoch % 50 === 0 || epoch === epochs - 1)) {
              const pt = {
                epoch: epoch + 1,
                loss: Number(logs.loss.toFixed(4)),
              };
              lossAccum.push(pt);
              setLossHistory([...lossAccum]);

              // Sync weights to canvas
              const wTensors = model.getWeights();
              const flatWeights: number[][] = [];
              for (let i = 0; i < wTensors.length; i += 2) {
                // Every other tensor is bias; take kernel tensors at 0,2,4
                if (i < wTensors.length) {
                  const arr = wTensors[i].dataSync() as Float32Array;
                  flatWeights.push(Array.from(arr));
                }
              }
              weightsRef.current = flatWeights;
            }
          },
        },
      });

      // Final evaluation
      const evalResult = model.evaluate(xs, ys) as tf.Tensor[];
      const finalLossVal = (await evalResult[0].data())[0];
      const accVal = (await evalResult[1].data())[0];
      setFinalLoss(Number(finalLossVal.toFixed(4)));
      setAccuracy(Number((accVal * 100).toFixed(1)));
      setTrainTime(Math.round((Date.now() - startTime) / 100) / 10);
      setModelTrained(true);

      // Run a forward pass with final weights
      runForwardPass(task === "xor" ? [1, 0] : [2, 1]);

      xs.dispose();
      ys.dispose();
      for (const t of evalResult) t.dispose();
    } catch (err) {
      console.error("Training error:", err);
    } finally {
      setTraining(false);
    }
  }, [training, hiddenSize, learningRate, epochs, task, runForwardPass]);

  const resetModel = useCallback(() => {
    if (modelRef.current) {
      modelRef.current.dispose();
      modelRef.current = null;
    }
    weightsRef.current = [];
    activationsRef.current = [
      [Math.random(), Math.random()],
      Array.from({ length: hiddenSize }, () => Math.random() * 0.3),
      Array.from({ length: hiddenSize }, () => Math.random() * 0.3),
      [0.1, 0.1],
    ];
    pulsesRef.current = [];
    setLossHistory([]);
    setFinalLoss(null);
    setAccuracy(null);
    setTrainTime(null);
    setModelTrained(false);
  }, [hiddenSize]);

  // ── Cleanup ────────────────────────────────────────────────────────────────

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (modelRef.current) {
        modelRef.current.dispose();
      }
    };
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────────

  const sliderStyle = {
    width: "100%",
    accentColor: "#28C7FF",
    cursor: "pointer",
    background: "transparent",
  };

  const labelStyle = {
    fontSize: 11,
    color: "#9AA8BF",
    marginBottom: 4,
    display: "block" as const,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
  };

  const valueStyle = {
    fontSize: 12,
    color: "#28C7FF",
    fontWeight: 700,
    fontFamily: "monospace",
  };

  const sectionStyle = {
    marginBottom: 18,
    padding: "14px",
    background: "#0A0F1B",
    border: "1px solid #1E2A44",
    borderRadius: 10,
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        overflow: "hidden",
        background: "#070A12",
      }}
    >
      {/* ── Left: Canvas (70%) ── */}
      <div
        style={{
          flex: "0 0 70%",
          display: "flex",
          flexDirection: "column",
          borderRight: "1px solid #1E2A44",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #1E2A44",
            background: "#0A0F1B",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              background: "linear-gradient(135deg, #28C7FF, #8A5CFF)",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Cpu size={14} color="white" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#E6EEF9" }}>
              Neural Particle System
            </div>
            <div style={{ fontSize: 10, color: "#9AA8BF" }}>
              Click any neuron to fire · Watch activations propagate
            </div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button
              type="button"
              data-ocid="tfplayground.primary_button"
              onClick={() => runForwardPass([Math.random(), Math.random()])}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                background: "rgba(40,199,255,0.1)",
                border: "1px solid #28C7FF40",
                borderRadius: 6,
                cursor: "pointer",
                color: "#28C7FF",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Zap size={12} />
              Run Forward Pass
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          <canvas
            ref={canvasRef}
            data-ocid="tfplayground.canvas_target"
            onClick={handleCanvasClick}
            onKeyDown={() => undefined}
            tabIndex={0}
            role="img"
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              cursor: "crosshair",
              background: "#070A12",
            }}
          />
          {/* Layer labels overlay */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-around",
              padding: "0 60px",
              pointerEvents: "none",
            }}
          >
            {[
              "Input (2)",
              `Hidden (${hiddenSize})`,
              `Hidden (${hiddenSize})`,
              "Output (2)",
            ].map((label) => (
              <div
                key={label}
                style={{
                  fontSize: 10,
                  color: "#9AA8BF",
                  background: "rgba(10,15,27,0.8)",
                  padding: "3px 8px",
                  borderRadius: 4,
                  border: "1px solid #1E2A44",
                  letterSpacing: "0.05em",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right: Controls (30%) ── */}
      <div
        style={{
          flex: "0 0 30%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          background: "#0A0F1B",
        }}
      >
        {/* Panel header */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #1E2A44",
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <Brain size={16} color="#8A5CFF" />
          <span style={{ fontSize: 13, fontWeight: 700, color: "#E6EEF9" }}>
            Neural Training Lab
          </span>
          {modelTrained && (
            <div
              data-ocid="tfplayground.success_state"
              style={{
                marginLeft: "auto",
                fontSize: 10,
                color: "#37D67A",
                background: "rgba(55,214,122,0.1)",
                border: "1px solid rgba(55,214,122,0.3)",
                padding: "2px 8px",
                borderRadius: 4,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              ✓ TRAINED
            </div>
          )}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px" }}>
          {/* Task selector */}
          <div style={sectionStyle}>
            <div style={{ ...labelStyle, marginBottom: 8 }}>Training Task</div>
            <div style={{ display: "flex", gap: 6 }}>
              {(["xor", "spiral"] as Task[]).map((t) => (
                <button
                  type="button"
                  key={t}
                  data-ocid={`tfplayground.${t}.toggle`}
                  onClick={() => setTask(t)}
                  style={{
                    flex: 1,
                    padding: "7px",
                    borderRadius: 6,
                    border:
                      task === t ? "1px solid #28C7FF" : "1px solid #1E2A44",
                    background: task === t ? "rgba(40,199,255,0.1)" : "#0D1426",
                    color: task === t ? "#28C7FF" : "#9AA8BF",
                    fontSize: 12,
                    fontWeight: task === t ? 700 : 400,
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {t === "xor" ? "XOR" : "Spiral"}
                </button>
              ))}
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 10,
                color: "#9AA8BF60",
                lineHeight: 1.5,
              }}
            >
              {task === "xor"
                ? "4 samples: classic XOR logic gate classification."
                : "100 points: two-class spiral boundary classification."}
            </div>
          </div>

          {/* Hyperparameters */}
          <div style={sectionStyle}>
            <div style={{ ...labelStyle, marginBottom: 12 }}>
              Hyperparameters
            </div>

            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span style={labelStyle}>Learning Rate</span>
                <span style={valueStyle}>{learningRate}</span>
              </div>
              <input
                type="range"
                data-ocid="tfplayground.input"
                min={0.001}
                max={0.1}
                step={0.001}
                value={learningRate}
                onChange={(e) => setLearningRate(Number(e.target.value))}
                style={sliderStyle}
              />
            </div>

            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span style={labelStyle}>Hidden Layer Size</span>
                <span style={valueStyle}>{hiddenSize}</span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                step={1}
                value={hiddenSize}
                onChange={(e) => setHiddenSize(Number(e.target.value))}
                style={sliderStyle}
              />
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span style={labelStyle}>Epochs</span>
                <span style={valueStyle}>{epochs}</span>
              </div>
              <input
                type="range"
                min={100}
                max={2000}
                step={100}
                value={epochs}
                onChange={(e) => setEpochs(Number(e.target.value))}
                style={sliderStyle}
              />
            </div>
          </div>

          {/* Train buttons */}
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            <button
              type="button"
              data-ocid="tfplayground.submit_button"
              onClick={trainModel}
              disabled={training}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                padding: "10px",
                background: training
                  ? "rgba(40,199,255,0.05)"
                  : "rgba(40,199,255,0.15)",
                border: `1px solid ${training ? "#1E2A44" : "#28C7FF50"}`,
                borderRadius: 8,
                cursor: training ? "not-allowed" : "pointer",
                color: training ? "#9AA8BF" : "#28C7FF",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {training ? (
                <>
                  <Activity
                    size={14}
                    style={{ animation: "spin 1s linear infinite" }}
                  />
                  Training…
                </>
              ) : (
                <>
                  <Play size={14} />
                  Train Model
                </>
              )}
            </button>
            <button
              type="button"
              data-ocid="tfplayground.secondary_button"
              onClick={resetModel}
              disabled={training}
              style={{
                padding: "10px 14px",
                background: "#0D1426",
                border: "1px solid #1E2A44",
                borderRadius: 8,
                cursor: training ? "not-allowed" : "pointer",
                color: "#9AA8BF",
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* Live loss chart */}
          {lossHistory.length > 0 && (
            <div style={{ ...sectionStyle, marginBottom: 18 }}>
              <div style={{ ...labelStyle, marginBottom: 10 }}>
                Live Loss Curve
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={lossHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2A44" />
                  <XAxis
                    dataKey="epoch"
                    stroke="#9AA8BF"
                    tick={{ fontSize: 9, fill: "#9AA8BF" }}
                  />
                  <YAxis
                    stroke="#9AA8BF"
                    tick={{ fontSize: 9, fill: "#9AA8BF" }}
                    width={36}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0D1426",
                      border: "1px solid #1E2A44",
                      borderRadius: 6,
                      fontSize: 11,
                      color: "#E6EEF9",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="loss"
                    stroke="#28C7FF"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Training indicator */}
          {training && (
            <div
              data-ocid="tfplayground.loading_state"
              style={{
                ...sectionStyle,
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#28C7FF",
                  animation: "pulse 1s infinite",
                }}
              />
              <span style={{ fontSize: 12, color: "#9AA8BF" }}>
                Training in browser…{" "}
                {lossHistory.length > 0 &&
                  `(epoch ${lossHistory[lossHistory.length - 1].epoch})`}
              </span>
            </div>
          )}

          {/* Metrics */}
          {modelTrained && (
            <div style={sectionStyle}>
              <div style={{ ...labelStyle, marginBottom: 10 }}>
                Model Metrics
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}
              >
                {[
                  {
                    label: "Accuracy",
                    value: accuracy != null ? `${accuracy}%` : "—",
                    color: "#37D67A",
                  },
                  {
                    label: "Final Loss",
                    value: finalLoss != null ? finalLoss.toString() : "—",
                    color: "#FF9A3D",
                  },
                  {
                    label: "Train Time",
                    value: trainTime != null ? `${trainTime}s` : "—",
                    color: "#28C7FF",
                  },
                  {
                    label: "Parameters",
                    value: paramCount.toString(),
                    color: "#8A5CFF",
                  },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    style={{
                      background: "#0D1426",
                      border: "1px solid #1E2A44",
                      borderRadius: 8,
                      padding: "10px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: "#9AA8BF",
                        marginBottom: 4,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color,
                        fontFamily: "monospace",
                      }}
                    >
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "10px 14px",
            borderTop: "1px solid #1E2A44",
            flexShrink: 0,
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: 10, color: "#9AA8BF60" }}>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#28C7FF60", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>
    </div>
  );
}
