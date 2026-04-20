import { useState, useRef } from "react";
import Home from "./pages/Home";
import NameInput from "./pages/NameInput";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import SparkleBackground from "./components/SparkleBackground";
import Card from "./components/Card";
import { analyzeAnswersAPI } from "./services/api";

export default function App() {
  const [page, setPage] = useState("home");
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const [lockedResult, setLockedResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const hasFetched = useRef(false);

  let content;

  // HOME
  if (page === "home") {
    content = <Home onStart={() => setPage("name")} />;
  }

  // NAME
  if (page === "name") {
    content = (
      <NameInput
        onSubmit={({ name, userId }) => {
          setName(name);
          setUserId(userId);
          setPage("quiz");
        }}
      />
    );
  }

  // QUIZ
  if (page === "quiz") {
    content = (
      <Quiz
        onFinish={async ({ userId: uidFromQuiz, answers }) => {
          if (hasFetched.current) return;
          hasFetched.current = true;

          setLoading(true);

          try {
            const result = await analyzeAnswersAPI({
              userId: uidFromQuiz || userId, // 🔥 กัน undefined
              answers
            });

            // 🔥 ป้องกัน image undefined
            const fixedImage = result.image
              ? result.image.includes("?")
                ? result.image + "&fixed=true"
                : result.image + "?fixed=true"
              : "";

            setLockedResult({
              ...result,
              image: fixedImage,
              sound: result.sound || "/sounds/relax.mp3"
            });

            setPage("result");
          } catch (err) {
            console.error("API error:", err);
          } finally {
            setLoading(false);
          }
        }}
      />
    );
  }

  // RESULT
  if (page === "result" && lockedResult) {
    content = <Result data={lockedResult} name={name} />;
  }

  return (
    <div className="fade">
      {loading ? (
        <div style={styles.loadingContainer}>
          <SparkleBackground />

          <Card>
            <div style={styles.loadingContent}>
              <div style={styles.breath}></div>

              <p style={styles.loadingText}>
                Analyzing your mind...
              </p>

              <p style={styles.subText}>
                please take a moment ✨
              </p>
            </div>
          </Card>
        </div>
      ) : (
        content
      )}
    </div>
  );
}

const styles = {
  loadingContainer: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden"
  },

  loadingContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "18px",
    padding: "20px"
  },

  breath: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    animation: "breathing 2.8s ease-in-out infinite"
  },

  loadingText: {
    fontSize: "16px",
    fontWeight: "600",
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  subText: {
    fontSize: "13px",
    color: "#888"
  }
};