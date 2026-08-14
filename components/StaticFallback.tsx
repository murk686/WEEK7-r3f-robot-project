"use client";

/**
 * StaticFallback.tsx
 * ─────────────────────────────────────────────────────────────
 * Shown instead of the 3D canvas when:
 *   - User prefers reduced motion
 *   - Device is mobile/low-power
 *   - Canvas hasn't loaded yet (Suspense fallback)
 *
 * Performance rule: Never block LCP on 3D.
 * This ensures the page is useful even without WebGL.
 * ─────────────────────────────────────────────────────────────
 */

export function LoadingFallback() {
  return (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "rgba(255,255,255,0.02)",
      borderRadius: 16,
    }}>
      <div style={{
        width: 60, height: 60, borderRadius: "50%",
        border: "3px solid rgba(255,107,91,0.2)",
        borderTop: "3px solid #ff6b5b",
        animation: "spin 1s linear infinite",
      }} />
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 16, fontFamily: "monospace" }}>
        Loading 3D scene...
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function StaticFallback() {
  return (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #1a1825 0%, #2a1f35 100%)",
      borderRadius: 16, position: "relative", overflow: "hidden",
    }}>
      {/* Static robot illustration */}
      <div style={{ position: "relative", width: 160, height: 220 }}>
        {/* Head */}
        <div style={{
          width: 100, height: 80, background: "#2a2a3e",
          borderRadius: 12, margin: "0 auto",
          border: "2px solid rgba(255,107,91,0.3)",
          position: "relative", display: "flex",
          alignItems: "center", justifyContent: "center", gap: 12,
        }}>
          {/* Eyes */}
          <div style={{ width: 20, height: 12, background: "#00ffd1", borderRadius: 3, boxShadow: "0 0 8px #00ffd1" }} />
          <div style={{ width: 20, height: 12, background: "#00ffd1", borderRadius: 3, boxShadow: "0 0 8px #00ffd1" }} />
          {/* Antenna */}
          <div style={{
            position: "absolute", top: -28, left: "50%", transform: "translateX(-50%)",
            width: 3, height: 20, background: "#888",
          }} />
          <div style={{
            position: "absolute", top: -36, left: "50%", transform: "translateX(-50%)",
            width: 10, height: 10, borderRadius: "50%", background: "#ff6b5b",
            boxShadow: "0 0 8px #ff6b5b",
          }} />
        </div>
        {/* Body */}
        <div style={{
          width: 120, height: 110, background: "#2a2a3e",
          borderRadius: 10, margin: "8px auto 0",
          border: "2px solid rgba(255,107,91,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "#00ffd1", boxShadow: "0 0 12px #00ffd1",
          }} />
        </div>
        {/* Legs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 8 }}>
          <div style={{ width: 32, height: 50, background: "#2a2a3e", borderRadius: 6, border: "2px solid rgba(255,107,91,0.2)" }} />
          <div style={{ width: 32, height: 50, background: "#2a2a3e", borderRadius: 6, border: "2px solid rgba(255,107,91,0.2)" }} />
        </div>
      </div>

      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 16, fontFamily: "monospace" }}>
        3D viewer not available on this device
      </p>
    </div>
  );
}
