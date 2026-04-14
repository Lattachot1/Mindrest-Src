import { useRef, useState } from "react";
import SparkleBackground from "../components/SparkleBackground";
import Card from "../components/Card";
import * as htmlToImage from "html-to-image";

const themes = {
  stressed: "linear-gradient(135deg, #667eea, #764ba2)",
  overwhelmed: "linear-gradient(135deg, #667eea, #764ba2)",
  tired: "linear-gradient(135deg, #434343, #000000)",
  calm: "linear-gradient(135deg, #a8edea, #fed6e3)"
};

export default function Result({ data, name }) {
    console.log("SOUND DEBUG:", data?.sound);

  const bg = themes[data?.state] || themes.calm;
  const cardRef = useRef();
  const [isExporting, setIsExporting] = useState(false);

  const handleDownload = async () => {
    try {
      if (!cardRef.current) return;

      setIsExporting(true);
      await new Promise((r) => setTimeout(r, 100));

      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        cacheBust: true,
        filter: (node) => node.tagName !== "AUDIO"
      });

      const link = document.createElement("a");
      link.download = "mindrest-card.png";
      link.href = dataUrl;
      link.click();

      setIsExporting(false);
    } catch (err) {
      console.error(err);
      setIsExporting(false);
    }
  };

  const handleCopy = () => {
    const url = `${window.location.origin}/?state=${data?.state}&name=${name}`;
    navigator.clipboard.writeText(url);
    alert("Link copied!");
  };

  return (
    <div style={{ ...styles.container, background: bg }}>
      <SparkleBackground />

      <div ref={cardRef} style={styles.exportWrapper}>
        <Card>
          {/* HEADER */}
          <div style={styles.header}>
            <p style={styles.small}>A moment for you</p>

            <h2 style={styles.title}>
              Hey <span style={styles.name}>{name}</span>
            </h2>

            <p style={styles.subtitle}>this is your moment ✨</p>
          </div>

          {/* IMAGE */}
          <img
            src={data?.image}
            style={styles.image}
            crossOrigin="anonymous"
          />

          {/* MESSAGE */}
          <p style={styles.message}>🌿 {data?.message}</p>

          {/* SUGGESTIONS */}
          <div style={styles.suggestionBox}>
            {data?.suggestions?.map((s, i) => (
              <div key={i} style={styles.suggestion}>
                • {s}
              </div>
            ))}
          </div>

          {/* 🔊 REAL AUDIO (FIXED) */}
          {!isExporting && data?.sound && (
            <div style={styles.audioBox}>
              <span style={styles.audioLabel}>🎧 Relax</span>

              <audio
                key={data.sound} // 🔥 บังคับ re-mount
                controls
                preload="auto"
                style={{ width: "100%" }}
              >
                <source src={data.sound} type="audio/mpeg" />
              </audio>
            </div>
          )}

          {/* 🎧 FAKE AUDIO (EXPORT ONLY) */}
          {isExporting && (
            <div style={styles.fakeAudio}>
              <div style={styles.fakeTop}>
                <div style={styles.fakeTitleWrap}>
                  <span style={styles.fakeIcon}>🎧</span>
                  <span style={styles.fakeTitle}>Relax</span>
                </div>
                <span style={styles.fakeTime}>0:00</span>
              </div>

              <div style={styles.fakeBarWrapper}>
                <div style={styles.fakeBar}>
                  <div style={styles.fakeProgress}></div>
                </div>
              </div>

              <div style={styles.fakeControls}>
                <span>▶</span>
                <span>⏸</span>
                <span>🔊</span>
              </div>
            </div>
          )}

          {/* WATERMARK */}
          <div style={styles.watermark}>MindRest ✨</div>
        </Card>
      </div>

      {/* BUTTONS */}
      <div style={styles.actions}>
        <button className="btn" onClick={handleDownload}>
          📸 Save
        </button>

        <button className="btn" onClick={handleCopy}>
          🔗 Share
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    gap: "12px"
  },

  exportWrapper: {
    zIndex: 2,
    width: "440px"
  },

  header: {
    textAlign: "center",
    marginBottom: "4px"
  },

  small: {
    fontSize: "11px",
    color: "#777"
  },

  title: {
    margin: "4px 0",
    fontWeight: "600"
  },

  name: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#667eea"
  },

  subtitle: {
    fontSize: "14px",
    color: "#666"
  },

  image: {
    width: "100%",
    maxHeight: "280px",
    objectFit: "cover",
    borderRadius: "14px"
  },

  message: {
    textAlign: "center",
    fontSize: "13px",
    color: "#444",
    marginTop: "4px"
  },

  suggestionBox: {
    marginTop: "4px"
  },

  suggestion: {
    fontSize: "13px",
    margin: "3px 0",
    color: "#444"
  },

  audioBox: {
    marginTop: "8px"
  },

  audioLabel: {
    fontSize: "11px",
    color: "#777"
  },

  fakeAudio: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #f5f5f5, #eaeaea)",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },

  fakeTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "11px",
    color: "#666"
  },

  fakeTitleWrap: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },

  fakeIcon: {
    fontSize: "14px"
  },

  fakeTitle: {
    fontWeight: "500"
  },

  fakeTime: {
    color: "#888"
  },

  fakeBarWrapper: {
    width: "100%"
  },

  fakeBar: {
    width: "100%",
    height: "8px",
    borderRadius: "10px",
    background: "#ddd",
    overflow: "hidden"
  },

  fakeProgress: {
    width: "35%",
    height: "100%",
    background: "linear-gradient(90deg, #667eea, #764ba2)"
  },

  fakeControls: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#555"
  },

  watermark: {
    marginTop: "8px",
    fontSize: "10px",
    textAlign: "center",
    color: "#999",
    opacity: 0.6
  },

  actions: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    padding: "12px"
  }
};