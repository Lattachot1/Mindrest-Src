const { Firestore } = require("@google-cloud/firestore");
const firestore = new Firestore({
  projectId: "stellar-forest-488212-i2",
  databaseId: "dbcloud1",
});

const optionToState = {
  // stressed
  stressed: "stressed",
  racing: "stressed",
  "high but tense": "stressed",
  relief: "stressed",
  stressful: "stressed",
  anxious: "stressed",
  distracted: "stressed",
  tense: "stressed",
  push: "stressed",

  // calm
  calm: "calm",
  clear: "calm",
  balanced: "calm",
  peace: "calm",
  smooth: "calm",
  sharp: "calm",
  relaxed: "calm",
  nature: "calm",

  // tired
  tired: "tired",
  foggy: "tired",
  low: "tired",
  rest: "tired",
  exhausting: "tired",
  shutdown: "tired",
  slow: "tired",
  heavy: "tired",
  sleep: "tired",

  // overwhelmed
  overwhelmed: "overwhelmed",
  scattered: "overwhelmed",
  drained: "overwhelmed",
  clarity: "overwhelmed",
  chaotic: "overwhelmed",
  overthinking: "overwhelmed",
  unstable: "overwhelmed",
  restless: "overwhelmed",
  stuck: "overwhelmed",
  escape: "overwhelmed",
};

// ฟังก์ชันวิเคราะห์หา State ที่เด่นที่สุด
const analyzeState = (answers) => {
  const score = { stressed: 0, calm: 0, tired: 0, overwhelmed: 0 };

  if (!Array.isArray(answers)) return "calm";

  answers.forEach((a) => {
    if (typeof a !== "string") return;
    const key = a.toLowerCase().trim();
    const state = optionToState[key];
    if (state && score[state] !== undefined) {
      score[state]++;
    }
  });

  let max = -1;
  let result = "calm"; // ค่าเริ่มต้นถ้าคะแนนเท่ากันหรือไม่มีข้อมูล

  for (const key in score) {
    if (score[key] > max) {
      max = score[key];
      result = key;
    }
  }
  return result;
};

exports.WorkerEntry = async (req, res) => {
  try {
    // pub/sub ส่งมาให้ ช้อมูลยุใน req.body
    console.log("ได้รับ Request Body:", JSON.stringify(req.body));

    // ข้อมูลอยู่ที่ req.body.message.data
    const base64Data = req.body?.message?.data;

    if (!base64Data) {
      console.error("❌ ไม่พบข้อมูลใน req.body.message.data");
      return res.status(204).send(); //ถ้าไม่มีช้อมูลไรเลย
    }

    //แปลง เป็นเเพทเทิน
    const payloadString = Buffer.from(base64Data, "base64").toString();
    const payload = JSON.parse(payloadString);
    const { jobId, userId, answers } = payload;

    console.log(`🚀 เริ่มประมวลผลให้ User: ${userId}`);

    //logic Mindrest +เลข
    //default value
    let state = "stressed";
    let message =
      "You may be feeling overwhelmed by pressure and constant thoughts. Your mind is trying to keep up with too many things at once.";
    let suggestions = [
      "Take a slow deep breath for 1 minute",
      "Step away from your screen for a short break",
      "Focus on just one small task",
    ];
    let image =
      "https://storage.googleapis.com/mindrest-assets-cloudproject/Images/stressed.jpg";
    //userAnswers: answers,
    let sound =
      "https://storage.googleapis.com/mindrest-assets-cloudproject/Sounds/stressed.mp3";
    const result = analyzeState(answers);
    if (result === "calm") {
      state = "calm";
      message =
        "You are in a balanced and steady state. Your mind feels clear and at ease.";
      suggestions = [
        "Maintain this state with mindful breathing",
        "Enjoy a peaceful moment without distractions",
        "Continue what you’re doing at a comfortable pace",
      ];
      image =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Images/clam.jpg";
      sound =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Sounds/calm.mp3";
    } else if (result === "tired") {
      state = "tired";
      message =
        "Your body and mind may be low on energy. You might need rest more than anything else right now.";
      suggestions = [
        "Take a short nap or lie down",
        "Drink water and stretch your body",
        "Allow yourself to slow down",
      ];
      image =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Images/tired.jpg";
      sound =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Sounds/tired.mp3";
    } else if (result === "overwhelmed") {
      state = "overwhelmed";
      message =
        "Your thoughts may feel scattered and difficult to control. It might seem like everything is happening all at once.";
      suggestions = [
        "Close your eyes and pause for a moment",
        "Write down one thing you can do next",
        "Reduce distractions around you",
      ];
      image =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Images/overwhelmed.jpg";
      sound =
        "https://storage.googleapis.com/mindrest-assets-cloudproject/Sounds/overwhelmed.mp3";
    }
    // 4. เขียนลง Firestore
    await firestore
      .collection("mindrest_results")
      .doc(userId)
      .collection("JobId")
      .doc(jobId)
      .set({
        status: "done",
        state: state,
        message: message,
        suggestions: suggestions,
        image: image,
        //userAnswers: answers,
        sound: sound,
        generatedAt: new Date().toISOString(),
      });

    console.log(`✅ บันทึกข้อมูลของ ${userId} ลง Firestore สำเร็จ!`);

    res.status(200).send(`Success: ${userId}`);
  } catch (error) {
    console.error("❌ Worker Error:", error.message);
    res.status(500).send(error.message);
  }
};
