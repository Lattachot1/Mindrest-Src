export const analyzeAnswersAPI = async ({ userId, answers }) => {
  console.log("API CALL: analyzeAnswersAPI", { userId, answers });
  // 🔥 1. submit job
  const submitRes = await fetch(
    "https://miderest-api-562720230370.asia-southeast1.run.app/api/generate-card",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        answers
      })
    }
  );

  if (!submitRes.ok) {
    throw new Error(`SUBMIT ERROR: ${submitRes.status}`);
  }

  const submitData = await submitRes.json();
  console.log("SUBMIT:", submitData);

  const jobId = submitData.jobId;
  if (!jobId) {
    throw new Error("No jobId returned from API");
  }

  // 🔥 2. polling result
  let attempts = 0;
  const maxAttempts = 15;

  while (attempts < maxAttempts) {
    await new Promise((r) => setTimeout(r, 2000));

    const checkRes = await fetch(
      `https://miderest-api-562720230370.asia-southeast1.run.app/api/check-result?jobId=${jobId}&userId=${userId}`
    );

    if (!checkRes.ok) {
      throw new Error(`CHECK ERROR: ${checkRes.status}`);
    }

    const checkData = await checkRes.json();
    console.log("POLL:", checkData);

    // 🔥 normalize response (รองรับหลาย format)
    const result = checkData.data || checkData;

    if (result.status === "done") {
      return result;
    }

    attempts++;
  }

  throw new Error("Timeout: result not ready");
};