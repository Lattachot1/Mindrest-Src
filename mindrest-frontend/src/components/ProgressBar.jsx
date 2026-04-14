export default function ProgressBar({ step, total }) {
  const percent = (step / total) * 100;

  return (
    <div style={styles.container}>
      <div style={{ ...styles.bar, width: percent + "%" }} />
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    height: "6px",
    background: "#ddd",
    borderRadius: "10px",
    marginBottom: "20px"
  },
  bar: {
    height: "100%",
    background: "#667eea",
    borderRadius: "10px",
    transition: "width 0.3s ease"
  }
};