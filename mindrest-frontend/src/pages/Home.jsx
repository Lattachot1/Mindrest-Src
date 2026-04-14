import SparkleBackground from "../components/SparkleBackground";
import Card from "../components/Card";

export default function Home({ onStart }) {
  return (
    <div className="bg-animated" style={styles.container}>
      <SparkleBackground />

      <Card>
        <h1>MindRest</h1>
        <p>A 1-minute reset for your mind</p>
        <button className="btn" onClick={onStart}>
          Start your moment
        </button>
      </Card>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden"
  }
};