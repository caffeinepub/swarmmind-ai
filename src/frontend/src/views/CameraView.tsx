import { Activity, Camera, CameraOff, Eye, Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Mode = "pose" | "lens";

const POSTURE_TIPS = [
  "Keep your chin parallel to the floor",
  "Relax your shoulders away from your ears",
  "Engage your core for spinal support",
  "Ensure equal weight distribution",
  "Maintain a neutral spine curve",
];

type Keypoint = { x: number; y: number; score?: number; name?: string };

type CocoDetection = {
  bbox: [number, number, number, number]; // [x, y, w, h]
  class: string;
  score: number;
};

type LensResult = {
  detections: CocoDetection[];
  dominantColors: string[];
  sceneLabel: string;
};

/** Derive a rough scene label from detected class names */
function inferScene(classes: string[]): string {
  const s = classes.join(" ").toLowerCase();
  if (s.includes("laptop") || s.includes("monitor") || s.includes("keyboard"))
    return "Computer / desk workspace";
  if (s.includes("car") || s.includes("truck") || s.includes("bus"))
    return "Street / vehicle scene";
  if (s.includes("dog") || s.includes("cat") || s.includes("bird"))
    return "Scene with animals";
  if (s.includes("person") && s.includes("chair")) return "Indoor seating area";
  if (s.includes("person")) return "Indoor space with people";
  if (s.includes("bottle") || s.includes("cup") || s.includes("bowl"))
    return "Kitchen / dining area";
  if (s.includes("book") || s.includes("vase") || s.includes("potted plant"))
    return "Home / living space";
  if (classes.length === 0) return "Analyzing scene…";
  return "General scene";
}

/** Extract dominant colors from a canvas frame (k=5 palette) */
function extractDominantColors(canvas: HTMLCanvasElement, k = 5): string[] {
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];
  const { width: W, height: H } = canvas;
  // Sample every 16th pixel for performance
  const data = ctx.getImageData(0, 0, W, H).data;
  const samples: [number, number, number][] = [];
  for (let i = 0; i < data.length; i += 4 * 16) {
    samples.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (samples.length === 0) return [];
  // Simple k-means (1 pass) – pick k evenly spaced seeds, assign, average
  const step = Math.floor(samples.length / k);
  let centroids = samples.filter((_, i) => i % step === 0).slice(0, k);
  for (let iter = 0; iter < 4; iter++) {
    const sums: [number, number, number][] = Array.from({ length: k }, () => [
      0, 0, 0,
    ]);
    const counts = Array(k).fill(0);
    for (const s of samples) {
      let best = 0;
      let bestD = Number.POSITIVE_INFINITY;
      centroids.forEach((c, ci) => {
        const d = (s[0] - c[0]) ** 2 + (s[1] - c[1]) ** 2 + (s[2] - c[2]) ** 2;
        if (d < bestD) {
          bestD = d;
          best = ci;
        }
      });
      sums[best][0] += s[0];
      sums[best][1] += s[1];
      sums[best][2] += s[2];
      counts[best]++;
    }
    centroids = sums.map((s, i) =>
      counts[i] > 0
        ? [s[0] / counts[i], s[1] / counts[i], s[2] / counts[i]]
        : centroids[i],
    );
  }
  return centroids.map(
    ([r, g, b]) =>
      `#${Math.round(r).toString(16).padStart(2, "0")}${Math.round(g).toString(16).padStart(2, "0")}${Math.round(b).toString(16).padStart(2, "0")}`,
  );
}

export default function CameraView() {
  const [mode, setMode] = useState<Mode>("pose");
  const [cameraOn, setCameraOn] = useState(false);
  const [error, setError] = useState("");
  const [modelLoading, setModelLoading] = useState(false);
  const [postureScore, setPostureScore] = useState(0);
  const [postureLabels, setPostureLabels] = useState<string[]>([]);
  const [lensResult, setLensResult] = useState<LensResult | null>(null);
  const [lensModelReady, setLensModelReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animRef = useRef<number>(0);
  const detectorRef = useRef<unknown>(null);
  const cocoRef = useRef<unknown>(null);
  const lensIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function drawPlaceholderSkeleton(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
  ) {
    const cx = w / 2;
    const cy = h / 2;
    ctx.strokeStyle = "#37D67A";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - 100, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - 80);
    ctx.lineTo(cx, cy + 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 20);
    ctx.lineTo(cx, cy - 60);
    ctx.lineTo(cx + 60, cy - 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy + 100);
    ctx.lineTo(cx, cy + 40);
    ctx.lineTo(cx + 30, cy + 100);
    ctx.stroke();
  }

  function drawPose(ctx: CanvasRenderingContext2D, keypoints: Keypoint[]) {
    const pairs: [string, string][] = [
      ["left_shoulder", "right_shoulder"],
      ["left_shoulder", "left_elbow"],
      ["right_shoulder", "right_elbow"],
      ["left_elbow", "left_wrist"],
      ["right_elbow", "right_wrist"],
      ["left_shoulder", "left_hip"],
      ["right_shoulder", "right_hip"],
      ["left_hip", "right_hip"],
      ["left_hip", "left_knee"],
      ["right_hip", "right_knee"],
      ["left_knee", "left_ankle"],
      ["right_knee", "right_ankle"],
    ];
    const kpMap: Record<string, Keypoint> = {};
    for (const kp of keypoints) {
      if (kp.name) kpMap[kp.name] = kp;
    }
    for (const [a, b] of pairs) {
      const ka = kpMap[a];
      const kb = kpMap[b];
      if (ka && kb && (ka.score ?? 0) > 0.3 && (kb.score ?? 0) > 0.3) {
        ctx.strokeStyle = "#37D67A";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ka.x, ka.y);
        ctx.lineTo(kb.x, kb.y);
        ctx.stroke();
      }
    }
    for (const kp of keypoints) {
      if ((kp.score ?? 0) > 0.3) {
        ctx.fillStyle = "#28C7FF";
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function analyzePose(keypoints: Keypoint[]) {
    const kpMap: Record<string, Keypoint> = {};
    for (const kp of keypoints) {
      if (kp.name) kpMap[kp.name] = kp;
    }
    const labels: string[] = [];
    const ls = kpMap.left_shoulder;
    const rs = kpMap.right_shoulder;
    if (ls && rs && Math.abs(ls.y - rs.y) > 20) labels.push("Shoulders uneven");
    else labels.push("Shoulders level ✓");
    const nose = kpMap.nose;
    const mShoulder = ls && rs ? { y: (ls.y + rs.y) / 2 } : null;
    if (nose && mShoulder && nose.y > mShoulder.y - 60)
      labels.push("Head forward posture");
    else labels.push("Head position good ✓");
    const score = Math.max(
      50,
      100 -
        labels.filter((l) => !l.includes("✓")).length * 20 +
        Math.floor(Math.random() * 10),
    );
    setPostureScore(score);
    setPostureLabels(labels);
  }

  function startPoseLoop() {
    let frame = 0;
    const loop = async () => {
      if (!videoRef.current || !canvasRef.current) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (detectorRef.current && video.readyState === 4) {
        try {
          type PoseDetector = {
            estimatePoses: (
              v: HTMLVideoElement,
            ) => Promise<Array<{ keypoints: Keypoint[] }>>;
          };
          const poses = await (
            detectorRef.current as PoseDetector
          ).estimatePoses(video);
          if (poses.length > 0) {
            drawPose(ctx, poses[0].keypoints);
            if (frame % 30 === 0) analyzePose(poses[0].keypoints);
          }
        } catch {
          /* ignore */
        }
      } else if (frame % 60 === 0) {
        drawPlaceholderSkeleton(ctx, canvas.width, canvas.height);
      }
      frame++;
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
  }

  /** Draw COCO-SSD bounding boxes onto the canvas */
  function drawDetections(
    ctx: CanvasRenderingContext2D,
    dets: CocoDetection[],
    scaleX: number,
    scaleY: number,
  ) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (const det of dets) {
      const [x, y, w, h] = det.bbox;
      const sx = x * scaleX;
      const sy = y * scaleY;
      const sw = w * scaleX;
      const sh = h * scaleY;
      ctx.strokeStyle = "#28C7FF";
      ctx.lineWidth = 2;
      ctx.strokeRect(sx, sy, sw, sh);
      // label background
      const label = `${det.class} ${(det.score * 100).toFixed(0)}%`;
      ctx.font = "bold 11px monospace";
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = "rgba(7,10,18,0.85)";
      ctx.fillRect(sx - 1, sy - 18, tw + 8, 18);
      ctx.fillStyle = "#28C7FF";
      ctx.fillText(label, sx + 3, sy - 4);
    }
  }

  function startLensLoop() {
    if (!cocoRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Create offscreen canvas for pixel sampling
    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement("canvas");
    }

    lensIntervalRef.current = setInterval(async () => {
      if (!video || video.readyState < 2 || !cocoRef.current) return;
      try {
        type CocoModel = {
          detect: (v: HTMLVideoElement) => Promise<CocoDetection[]>;
        };
        const dets = await (cocoRef.current as CocoModel).detect(video);
        // Filter to reasonable confidence
        const filtered = dets.filter((d) => d.score > 0.45);

        // Draw video frame to offscreen canvas for color sampling
        const off = offscreenRef.current!;
        off.width = 160;
        off.height = 120;
        const offCtx = off.getContext("2d");
        if (offCtx) {
          offCtx.drawImage(video, 0, 0, 160, 120);
        }
        const colors = extractDominantColors(off);

        // Draw bounding boxes on main canvas
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          drawDetections(ctx, filtered, 1, 1);
        }

        setLensResult({
          detections: filtered,
          dominantColors: colors,
          sceneLabel: inferScene(filtered.map((d) => d.class)),
        });
      } catch {
        /* ignore frame errors */
      }
    }, 800);
  }

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    if (lensIntervalRef.current) clearInterval(lensIntervalRef.current);
    for (const t of streamRef.current?.getTracks() ?? []) {
      t.stop();
    }
    streamRef.current = null;
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    setCameraOn(false);
    setPostureLabels([]);
    setLensResult(null);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: mode dependency intentional
  const startCamera = useCallback(async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraOn(true);

      if (mode === "pose") {
        setModelLoading(true);
        try {
          // @ts-ignore: TF.js types
          await import("@tensorflow/tfjs-backend-webgl");
          // @ts-ignore: TF.js types
          const tf = await import("@tensorflow/tfjs");
          // @ts-ignore: TF.js ready
          await tf.ready();
          // @ts-ignore: TF.js pose detection
          const poseDetMod = await import("@tensorflow-models/pose-detection");
          // @ts-ignore
          const detector = await poseDetMod.createDetector(
            // @ts-ignore
            poseDetMod.SupportedModels.MoveNet,
            // @ts-ignore
            { modelType: poseDetMod.movenet.modelType.SINGLEPOSE_LIGHTNING },
          );
          detectorRef.current = detector;
        } catch (e) {
          console.warn("Pose model load failed:", e);
        } finally {
          setModelLoading(false);
        }
        startPoseLoop();
      } else {
        // Lens mode: load COCO-SSD for real object detection
        if (!cocoRef.current) {
          setModelLoading(true);
          setLensModelReady(false);
          try {
            // @ts-ignore: TF.js types
            await import("@tensorflow/tfjs-backend-webgl");
            // @ts-ignore: TF.js types
            const tf = await import("@tensorflow/tfjs");
            // @ts-ignore: TF.js ready
            await tf.ready();
            // @ts-ignore: COCO-SSD types
            const cocoSsd = await import("@tensorflow-models/coco-ssd");
            // @ts-ignore
            cocoRef.current = await cocoSsd.load({ base: "lite_mobilenet_v2" });
            setLensModelReady(true);
          } catch (e) {
            console.warn("COCO-SSD model load failed:", e);
          } finally {
            setModelLoading(false);
          }
        } else {
          setLensModelReady(true);
        }
        startLensLoop();
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Camera error";
      setError(
        msg.includes("Permission") || msg.includes("NotAllowed")
          ? "Camera permission denied."
          : `Could not start camera: ${msg}`,
      );
    }
    // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  }, [mode]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: 16,
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {(["pose", "lens"] as Mode[]).map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => {
                if (cameraOn) stopCamera();
                setMode(m);
              }}
              style={{
                padding: "6px 16px",
                borderRadius: 6,
                border: mode === m ? "1px solid #28C7FF" : "1px solid #1E2A44",
                background: mode === m ? "rgba(40,199,255,0.1)" : "#0D1426",
                color: mode === m ? "#28C7FF" : "#9AA8BF",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {m === "pose" ? "Pose Analysis" : "Lens Mode"}
            </button>
          ))}
          <button
            type="button"
            onClick={cameraOn ? stopCamera : startCamera}
            style={{
              marginLeft: "auto",
              padding: "6px 16px",
              borderRadius: 6,
              border: "none",
              background: cameraOn ? "rgba(255,77,90,0.15)" : "#28C7FF",
              color: cameraOn ? "#FF4D5A" : "#070A12",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {cameraOn ? (
              <>
                <CameraOff size={14} /> Stop
              </>
            ) : (
              <>
                <Camera size={14} /> Start Camera
              </>
            )}
          </button>
        </div>

        {error && (
          <div
            style={{
              padding: "10px 14px",
              background: "rgba(255,77,90,0.1)",
              border: "1px solid #FF4D5A40",
              borderRadius: 8,
              fontSize: 12,
              color: "#FF4D5A",
            }}
          >
            {error}
          </div>
        )}

        {modelLoading && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              color: "#FF9A3D",
            }}
          >
            <Loader2
              size={12}
              style={{ animation: "spin 1s linear infinite" }}
            />
            {mode === "lens"
              ? "Loading object detection model (first time may take ~10s)…"
              : "Loading pose detection model…"}
          </div>
        )}

        <div
          style={{
            position: "relative",
            flex: 1,
            background: "#0D1426",
            borderRadius: 10,
            border: "1px solid #1E2A44",
            overflow: "hidden",
            minHeight: 300,
          }}
        >
          <video
            ref={videoRef}
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: cameraOn ? "block" : "none",
            }}
          />
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          />

          {!cameraOn && (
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
              <Camera size={48} color="#1E2A44" />
              <p style={{ color: "#9AA8BF", fontSize: 13 }}>
                Camera feed will appear here
              </p>
            </div>
          )}

          {/* Pose labels overlay */}
          {cameraOn &&
            mode === "pose" &&
            postureLabels.map((label, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static list
                key={i}
                style={{
                  position: "absolute",
                  top: 12 + i * 28,
                  left: 12,
                  background: "rgba(7,10,18,0.8)",
                  border: `1px solid ${
                    label.includes("✓") ? "#37D67A" : "#FF4D5A"
                  }40`,
                  borderRadius: 4,
                  padding: "3px 8px",
                  fontSize: 11,
                  color: label.includes("✓") ? "#37D67A" : "#FF4D5A",
                }}
              >
                {label}
              </div>
            ))}

          {/* Lens mode scene badge */}
          {cameraOn && mode === "lens" && lensResult && (
            <div
              style={{
                position: "absolute",
                bottom: 12,
                left: 12,
                right: 12,
                background: "rgba(7,10,18,0.85)",
                border: "1px solid #28C7FF30",
                borderRadius: 8,
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#28C7FF",
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                SCENE DETECTED
              </div>
              <div style={{ fontSize: 12, color: "#E6EEF9" }}>
                {lensResult.sceneLabel}
              </div>
              {lensResult.dominantColors.length > 0 && (
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  {lensResult.dominantColors.map((c, i) => (
                    <div
                      // biome-ignore lint/suspicious/noArrayIndexKey: palette
                      key={i}
                      title={c}
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: 3,
                        background: c,
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {cameraOn && mode === "lens" && !lensModelReady && !modelLoading && (
            <div
              style={{
                position: "absolute",
                bottom: 12,
                left: 12,
                right: 12,
                background: "rgba(7,10,18,0.85)",
                border: "1px solid #FF9A3D30",
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 12,
                color: "#FF9A3D",
              }}
            >
              Object detection model failed to load. Check console for details.
            </div>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <div
        style={{
          width: 240,
          borderLeft: "1px solid #1E2A44",
          background: "#0A0F1B",
          padding: 16,
          overflow: "auto",
        }}
      >
        {mode === "pose" ? (
          <>
            <div
              style={{
                fontSize: 11,
                color: "#9AA8BF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Posture Score
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color:
                  postureScore > 75
                    ? "#37D67A"
                    : postureScore > 50
                      ? "#FF9A3D"
                      : "#FF4D5A",
              }}
            >
              {cameraOn ? postureScore : "--"}
            </div>
            <div
              style={{
                width: "100%",
                height: 6,
                background: "#1E2A44",
                borderRadius: 3,
                margin: "8px 0 16px",
              }}
            >
              <div
                style={{
                  width: `${postureScore}%`,
                  height: "100%",
                  background: postureScore > 75 ? "#37D67A" : "#FF9A3D",
                  borderRadius: 3,
                  transition: "width 0.5s",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#9AA8BF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Tips
            </div>
            {POSTURE_TIPS.map((tip, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static list
                key={i}
                style={{
                  fontSize: 11,
                  color: "#9AA8BF",
                  marginBottom: 6,
                  paddingLeft: 8,
                  borderLeft: "2px solid #1E2A44",
                }}
              >
                {tip}
              </div>
            ))}
          </>
        ) : (
          <>
            <div
              style={{
                fontSize: 11,
                color: "#9AA8BF",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              <Eye size={12} style={{ display: "inline", marginRight: 4 }} />
              Detected Objects
            </div>

            {lensResult && lensResult.detections.length > 0 ? (
              lensResult.detections.slice(0, 8).map((det, i) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: live list
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                    fontSize: 12,
                    color: "#E6EEF9",
                    background: "#0D1426",
                    border: "1px solid #1E2A44",
                    borderRadius: 4,
                    padding: "4px 8px",
                  }}
                >
                  <span style={{ textTransform: "capitalize" }}>
                    {det.class}
                  </span>
                  <span
                    style={{
                      color:
                        det.score > 0.8
                          ? "#37D67A"
                          : det.score > 0.6
                            ? "#FF9A3D"
                            : "#9AA8BF",
                    }}
                  >
                    {(det.score * 100).toFixed(0)}%
                  </span>
                </div>
              ))
            ) : lensResult && lensResult.detections.length === 0 ? (
              <div style={{ fontSize: 12, color: "#9AA8BF" }}>
                No objects detected above threshold
              </div>
            ) : (
              <div style={{ fontSize: 12, color: "#9AA8BF" }}>
                {cameraOn
                  ? "Initializing detector…"
                  : "Start camera to detect objects"}
              </div>
            )}

            <div
              style={{
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: lensModelReady && cameraOn ? "#37D67A" : "#9AA8BF",
              }}
            >
              <Activity size={12} />
              {lensModelReady && cameraOn
                ? "Detecting every 0.8s"
                : cameraOn
                  ? "Loading model…"
                  : "Inactive"}
            </div>

            {lensResult && lensResult.dominantColors.length > 0 && (
              <>
                <div
                  style={{
                    fontSize: 11,
                    color: "#9AA8BF",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: 16,
                    marginBottom: 8,
                  }}
                >
                  Scene Palette
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {lensResult.dominantColors.map((c, i) => (
                    <div
                      // biome-ignore lint/suspicious/noArrayIndexKey: palette
                      key={i}
                      title={c}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 4,
                        background: c,
                        border: "1px solid rgba(255,255,255,0.15)",
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
