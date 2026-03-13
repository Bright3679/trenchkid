import { MARQUEE_TEXT } from "../others/constants";

export default function MarqueeBanner() {
  return (
    <div
      style={{
        background: "var(--cyan)",
        overflow: "hidden",
        height: 32,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="marquee-track">
        {[...Array(3)].map((_, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10,
              letterSpacing: 3,
              color: "#0a0a0a",
              whiteSpace: "nowrap",
            }}
          >
            {MARQUEE_TEXT}
          </span>
        ))}
      </div>
    </div>
  );
}
