export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background:
          "radial-gradient(circle at 50% 35%, #23272f 0%, #171a20 45%, #0f1115 100%)",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      <h1
        style={{
          margin: 0,
          color: "#f4f6fb",
          fontSize: "clamp(3rem, 9vw, 7rem)",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textShadow:
            "0 0 8px rgba(175, 200, 255, 0.22), 0 0 24px rgba(100, 145, 255, 0.18)",
        }}
      >
        Port25
      </h1>
    </div>
  );
}