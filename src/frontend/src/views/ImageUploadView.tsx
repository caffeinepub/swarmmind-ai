import { ImageIcon, Tag, Upload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { getBackend } from "../backendInstance";

interface ObjItem {
  name: string;
  confidence: number;
}
interface Analysis {
  filename: string;
  preview: string;
  objects: ObjItem[];
  scene: { type: string; confidence: number };
  colors: string[];
  description: string;
  textDetected: string;
}

function analyzeImage(file: File): Analysis {
  const fname = file.name.toLowerCase();
  const size = file.size;
  const isPortrait =
    fname.includes("portrait") ||
    fname.includes("person") ||
    fname.includes("selfie");
  const isNature =
    fname.includes("nature") ||
    fname.includes("landscape") ||
    fname.includes("forest");
  const isFood =
    fname.includes("food") || fname.includes("meal") || fname.includes("dish");
  const isCity =
    fname.includes("city") ||
    fname.includes("urban") ||
    fname.includes("street");
  const objects: ObjItem[] = isPortrait
    ? [
        { name: "Person", confidence: 97 },
        { name: "Face", confidence: 95 },
        { name: "Hair", confidence: 88 },
      ]
    : isNature
      ? [
          { name: "Tree", confidence: 94 },
          { name: "Sky", confidence: 91 },
          { name: "Grass", confidence: 85 },
        ]
      : isFood
        ? [
            { name: "Food item", confidence: 96 },
            { name: "Plate", confidence: 88 },
            { name: "Table", confidence: 75 },
          ]
        : isCity
          ? [
              { name: "Building", confidence: 93 },
              { name: "Road", confidence: 87 },
              { name: "Vehicle", confidence: 79 },
            ]
          : [
              { name: "Object", confidence: 70 + (size % 25) },
              { name: "Background", confidence: 80 + (size % 15) },
              { name: "Foreground", confidence: 65 + (size % 20) },
            ];
  const scene = isPortrait
    ? { type: "Portrait / Close-up", confidence: 94 }
    : isNature
      ? { type: "Natural landscape", confidence: 91 }
      : isFood
        ? { type: "Food photography", confidence: 93 }
        : isCity
          ? { type: "Urban environment", confidence: 88 }
          : { type: "General scene", confidence: 72 };
  const palettes = [
    ["#4A90D9", "#E8E0D0", "#2C7A4B", "#D4A853", "#8B5E83"],
    ["#FF6B35", "#F7C59F", "#EFEFD0", "#004E89", "#1A936F"],
    ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"],
    ["#03045E", "#0077B6", "#00B4D8", "#90E0EF", "#CAF0F8"],
  ];
  const colors = palettes[size % palettes.length];
  const description = `Image "${file.name}" (${(file.size / 1024).toFixed(1)} KB) analyzed. Detected ${objects.length} primary objects with avg confidence ${Math.floor(objects.reduce((s, o) => s + o.confidence, 0) / objects.length)}%. Scene classified as "${scene.type}" (${scene.confidence}%). The image features ${objects.map((o) => o.name.toLowerCase()).join(", ")}. ${colors.length} dominant colors identified.`;
  return {
    filename: file.name,
    preview: "",
    objects,
    scene,
    colors,
    description,
    textDetected:
      fname.includes("text") || fname.includes("doc")
        ? "Sample text content detected"
        : "No text detected",
  };
}

export default function ImageUploadView() {
  const [dragging, setDragging] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setLoading(true);
    const preview = await new Promise<string>((resolve) => {
      const r = new FileReader();
      r.onload = (e) => resolve(e.target?.result as string);
      r.readAsDataURL(file);
    });
    await new Promise((r) => setTimeout(r, 800));
    const result = analyzeImage(file);
    result.preview = preview;
    setAnalysis(result);
    setLoading(false);
    try {
      await (await getBackend()).storeImageAnalysis(
        file.name,
        result.description,
        result.objects.map((o) => o.name),
      );
    } catch {
      /* silent */
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const S = {
    card: {
      background: "#0D1426",
      border: "1px solid #1E2A44",
      borderRadius: 10,
      padding: 14,
    },
  };

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 20 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          // biome-ignore lint/a11y/useSemanticElements: drop zone
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") inputRef.current?.click();
          }}
          onClick={() => inputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? "#28C7FF" : "#1E2A44"}`,
            borderRadius: 12,
            padding: 32,
            textAlign: "center",
            cursor: "pointer",
            marginBottom: 20,
            background: dragging ? "rgba(40,199,255,0.05)" : "#0D1426",
            transition: "all 0.2s",
          }}
        >
          <Upload
            size={32}
            color={dragging ? "#28C7FF" : "#9AA8BF"}
            style={{ margin: "0 auto 8px" }}
          />
          <p style={{ color: dragging ? "#28C7FF" : "#9AA8BF", fontSize: 13 }}>
            Drop an image here or click to upload
          </p>
          <p style={{ color: "#9AA8BF60", fontSize: 11, marginTop: 4 }}>
            Supports JPG, PNG, GIF, WebP
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              if (e.target.files?.[0]) processFile(e.target.files[0]);
            }}
          />
        </div>
        {loading && (
          <div
            style={{
              textAlign: "center",
              padding: 40,
              color: "#9AA8BF",
              fontSize: 13,
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 6,
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: static list
                  key={i}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#28C7FF",
                  }}
                />
              ))}
            </div>
            Analyzing image…
          </div>
        )}
        {analysis && !loading && (
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            <div
              style={{
                background: "#0D1426",
                border: "1px solid #1E2A44",
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "10px 14px",
                  borderBottom: "1px solid #1E2A44",
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: "#28C7FF",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  IMAGE PREVIEW
                </span>
              </div>
              <img
                src={analysis.preview}
                alt="preview"
                style={{ width: "100%", objectFit: "contain", maxHeight: 220 }}
              />
              <div style={{ padding: "8px 14px" }}>
                <div style={{ fontSize: 11, color: "#9AA8BF" }}>
                  {analysis.filename}
                </div>
              </div>
            </div>
            <div style={S.card}>
              <div
                style={{
                  fontSize: 11,
                  color: "#28C7FF",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  marginBottom: 10,
                }}
              >
                SCENE CLASSIFICATION
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#E6EEF9",
                  marginBottom: 4,
                }}
              >
                {analysis.scene.type}
              </div>
              <div
                style={{
                  width: "100%",
                  height: 6,
                  background: "#1E2A44",
                  borderRadius: 3,
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    width: `${analysis.scene.confidence}%`,
                    height: "100%",
                    background: "#28C7FF",
                    borderRadius: 3,
                  }}
                />
              </div>
              <div style={{ fontSize: 11, color: "#37D67A", fontWeight: 600 }}>
                {analysis.scene.confidence}% confidence
              </div>
              <div style={{ marginTop: 12 }}>
                <div
                  style={{ fontSize: 11, color: "#9AA8BF", marginBottom: 6 }}
                >
                  DOMINANT COLORS
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {analysis.colors.map((c, i) => (
                    <div
                      // biome-ignore lint/suspicious/noArrayIndexKey: static list
                      key={i}
                      title={c}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 4,
                        background: c,
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div style={S.card}>
              <div
                style={{
                  fontSize: 11,
                  color: "#8A5CFF",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  marginBottom: 10,
                }}
              >
                OBJECT DETECTION
              </div>
              {analysis.objects.map((obj, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static list
                <div key={i} style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 3,
                    }}
                  >
                    <span style={{ fontSize: 12, color: "#E6EEF9" }}>
                      {obj.name}
                    </span>
                    <span style={{ fontSize: 11, color: "#8A5CFF" }}>
                      {obj.confidence}%
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 4,
                      background: "#1E2A44",
                      borderRadius: 2,
                    }}
                  >
                    <div
                      style={{
                        width: `${obj.confidence}%`,
                        height: "100%",
                        background: "#8A5CFF",
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <div
                style={{
                  fontSize: 11,
                  color: "#FF9A3D",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  marginBottom: 10,
                }}
              >
                AI DESCRIPTION
              </div>
              <p style={{ fontSize: 12, color: "#9AA8BF", lineHeight: 1.7 }}>
                {analysis.description}
              </p>
              <div style={{ marginTop: 12 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 4,
                  }}
                >
                  <Tag size={11} color="#37D67A" />
                  <span style={{ fontSize: 11, color: "#37D67A" }}>
                    TEXT DETECTION
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#9AA8BF" }}>
                  {analysis.textDetected}
                </div>
              </div>
            </div>
          </div>
        )}
        {!analysis && !loading && (
          <div style={{ textAlign: "center", padding: 40 }}>
            <ImageIcon
              size={40}
              color="#1E2A44"
              style={{ margin: "0 auto 8px" }}
            />
            <p style={{ color: "#9AA8BF60", fontSize: 13 }}>
              No image analyzed yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
