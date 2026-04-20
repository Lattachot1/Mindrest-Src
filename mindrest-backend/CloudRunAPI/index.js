const express = require("express");
const cors = require("cors");
const { PubSub } = require("@google-cloud/pubsub");
const redis = require("redis");
const crypto = require("crypto");

const { Firestore } = require("@google-cloud/firestore");
const firestore = new Firestore({
  projectId: "stellar-forest-488212-i2",
  databaseId: "dbcloud1",
});

const app = express();
app.use(express.json());
app.use(cors());

const pubSubClient = new PubSub();
const topicName = "pubsub1";

// เชื่อม Redis
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`,
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));
redisClient.connect().catch(console.error);

app.post("/api/generate-card", async (req, res) => {
  try {
    const { userId, answers } = req.body;

    //เอาไว้ track
    const jobId = `job_${crypto.randomBytes(4).toString("hex")}_${Date.now()}`;

    //  Rate Limiting
    const requests = await redisClient.incr(`rate_limit:${userId}`);
    if (requests === 1) {
      await redisClient.expire(`rate_limit:${userId}`, 3600); // 1 ชม
    }
    if (requests > 5) {
      return res
        .status(429)
        .json({ error: "คุณใช้งานเกินโควตา 5 ครั้งต่อชั่วโมง" });
    }

    //เซฟ status user
    await redisClient.set(`job_status:${userId}`, "processing");

    // ส่งเข้่า pub/sub
    const messageData = JSON.stringify({ jobId, userId, answers });
    const dataBuffer = Buffer.from(messageData);
    await pubSubClient.topic(topicName).publishMessage({ data: dataBuffer });

    // Asyncho
    res.status(202).json({
      status: "processing",
      //message: "ได้รับคำตอบแล้ว ระบบกำลังสร้าง Content ให้คุณ...",
      jobId: jobId,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/api/check-result", async (req, res) => {
  try {
    const { userId, jobId } = req.query;

    if (!userId || !jobId) {
      return res.status(400).json({ error: "Missing Value" });
    }

    const doc = await firestore
      .collection("mindrest_results")
      .doc(userId)
      .collection("JobId")
      .doc(jobId)
      .get();

    if (!doc.exists) {
      return res.status(404).json({
        status: "processing",
        message: "Worker is still preparing your card.",
      });
    }

    res.json({
      //status: "completed",
      data: doc.data(),
    });
  } catch (error) {
    console.error("Error checking result:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

exports.Entry1 = app;
