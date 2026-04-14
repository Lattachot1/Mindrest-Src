export default function SparkleBackground() {
  return (
    <div style={styles.container}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="sparkle"
          style={{
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            animationDelay: Math.random() * 4 + "s",
            opacity: Math.random() * 0.5
          }}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    position: "absolute",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: 0
  }
};