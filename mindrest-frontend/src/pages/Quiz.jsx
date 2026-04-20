import { useState } from "react";
import SparkleBackground from "../components/SparkleBackground";
import Card from "../components/Card";
import { questions } from "../data/questions";

export default function Quiz({ onFinish }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);

  // 🔥 ดึง userId จาก localStorage (สำคัญ)
  const userId = localStorage.getItem("mindrest_user_id");

  const handleAnswer = (choice) => {
    setSelected(choice);

    setTimeout(() => {
      const newAnswers = [...answers, choice];
      setAnswers(newAnswers);
      setSelected(null);

      if (step < questions.length - 1) {
        setStep(step + 1);
      } else {
        // 🔥 ส่งเป็น object ไม่ใช่ array
        onFinish({
          userId,
          answers: newAnswers
        });
      }
    }, 200);
  };

  return (
    <div className="bg-animated" style={styles.container}>
      <SparkleBackground />

      <Card>
        <div style={styles.progress}>
          <div
            style={{
              ...styles.bar,
              width: `${((step + 1) / questions.length) * 100}%`
            }}
          />
        </div>

        <h3>{questions[step].q}</h3>

        {questions[step].options.map((o, i) => (
          <button
            key={i}
            className="btn"
            onClick={() => handleAnswer(o)}
            style={{
              ...styles.option,
              background: selected === o ? "#667eea" : "#fff",
              color: selected === o ? "#fff" : "#000"
            }}
          >
            {o}
          </button>
        ))}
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
  },
  progress: {
    height: "6px",
    background: "#ddd",
    borderRadius: "10px"
  },
  bar: {
    height: "100%",
    background: "#667eea",
    borderRadius: "10px",
    transition: "0.3s"
  },
  option: {
    width: "100%"
  }
};