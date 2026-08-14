/**
 * page.tsx — Main product viewer page
 * RobotViewer is lazy-loaded — never blocks LCP.
 */
"use client";

import dynamic from "next/dynamic";

// Lazy load the 3D viewer — critical perf rule
const RobotViewer = dynamic(() => import("@/components/RobotViewer"), {
  ssr: false,
});

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d0b14 0%, #1a1025 50%, #0d0b14 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>

      {/* Header */}
      <header style={{
        width: "100%", padding: "20px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(13,11,20,0.8)", backdropFilter: "blur(10px)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #ff6b5b, #ff4757)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16,
          }}>🤖</div>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#f0eeff" }}>RoboViewer</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["Overview", "Specs", "Demo"].map(item => (
            <button key={item} style={{
              padding: "6px 16px", borderRadius: 20, fontSize: 13,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.6)", cursor: "pointer",
            }}>{item}</button>
          ))}
        </div>
      </header>

      {/* Hero section */}
      <section style={{
        width: "100%", maxWidth: 1200,
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 60, padding: "80px 40px",
        alignItems: "center",
      }}>

        {/* Left — Product info */}
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "4px 12px", borderRadius: 20, marginBottom: 20,
            background: "rgba(255,107,91,0.1)",
            border: "1px solid rgba(255,107,91,0.25)",
            fontSize: 11, color: "#ff6b5b", fontWeight: 600,
            letterSpacing: "0.06em", textTransform: "uppercase",
          }}>
            ✦ New Release 2026
          </div>

          <h1 style={{
            fontSize: 52, fontWeight: 800, lineHeight: 1.1,
            marginBottom: 20, color: "#f0eeff",
          }}>
            FlyRank<br />
            <span style={{ color: "#ff6b5b" }}>AI Robot</span><br />
            Assistant
          </h1>

          <p style={{
            fontSize: 16, color: "rgba(255,255,255,0.5)",
            lineHeight: 1.7, marginBottom: 32, maxWidth: 420,
          }}>
            The next generation AI assistant powered by advanced neural networks.
            Drag to rotate. Built with React Three Fiber.
          </p>

          {/* Specs */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 12, marginBottom: 32,
          }}>
            {[
              ["Neural Core", "GPT-4 Turbo"],
              ["Processing", "128 TFLOPS"],
              ["Battery", "72h continuous"],
              ["Connectivity", "5G + WiFi 7"],
            ].map(([label, value]) => (
              <div key={label} style={{
                padding: "12px 16px", borderRadius: 10,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f0eeff" }}>{value}</div>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{
              padding: "14px 32px", borderRadius: 12, fontSize: 14,
              fontWeight: 600, cursor: "pointer",
              background: "linear-gradient(135deg, #ff6b5b, #ff4757)",
              border: "none", color: "white",
              boxShadow: "0 4px 20px rgba(255,71,87,0.3)",
            }}>
              Order Now — $2,499
            </button>
            <button style={{
              padding: "14px 32px", borderRadius: 12, fontSize: 14,
              fontWeight: 600, cursor: "pointer",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.8)",
            }}>
              Learn More
            </button>
          </div>
        </div>

        {/* Right — 3D Viewer */}
        <div style={{
          height: 520, borderRadius: 20,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          overflow: "hidden", position: "relative",
        }}>
          <div style={{
            position: "absolute", bottom: 16, left: "50%",
            transform: "translateX(-50%)", zIndex: 5,
            fontSize: 11, color: "rgba(255,255,255,0.3)",
            fontFamily: "monospace", pointerEvents: "none",
            background: "rgba(0,0,0,0.3)", padding: "4px 12px",
            borderRadius: 20, backdropFilter: "blur(4px)",
            whiteSpace: "nowrap",
          }}>
            🖱 Drag to rotate · Scroll to zoom
          </div>
          <RobotViewer />
        </div>

      </section>

      {/* Color variants */}
      <section style={{ width: "100%", maxWidth: 1200, padding: "0 40px 60px" }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20, color: "#f0eeff" }}>
          Choose Your Color
        </h2>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { name: "Midnight", color: "#2a2a3e" },
            { name: "Coral", color: "#ff6b5b" },
            { name: "Cyan", color: "#00ffd1" },
            { name: "Gold", color: "#fbbf24" },
          ].map(({ name, color }) => (
            <div key={name} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 16px", borderRadius: 20, cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
            }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Performance badges */}
      <footer style={{
        width: "100%", padding: "20px 40px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex", justifyContent: "center", gap: 32,
        flexWrap: "wrap",
      }}>
        {[
          "✅ Lazy loaded canvas",
          "✅ devicePixelRatio capped at 2",
          "✅ Static fallback for mobile",
          "✅ Reduced motion respected",
        ].map(item => (
          <span key={item} style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{item}</span>
        ))}
      </footer>

    </main>
  );
}
