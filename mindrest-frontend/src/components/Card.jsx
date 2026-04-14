export default function Card({ children }) {
  return (
    <div style={styles.card}>
      {children}
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffffcc",
    backdropFilter: "blur(12px)",
    borderRadius: "20px",
    padding: "24px",
    maxWidth: "360px",
    width: "100%",
    position: "relative",
    zIndex: 2,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    animation: "breathe 4s ease-in-out infinite"
  }
};