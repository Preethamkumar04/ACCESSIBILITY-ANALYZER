const express = require("express");
const cors = require("cors");
const scanAccessibility = require("./scanner");
const { admin, db } = require("./firebase");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json());

// REMOVE this line 👇
// app.options("*", cors());

app.post("/scan", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    const results = await scanAccessibility(url);

    const docRef = db.collection("scans").doc();
    await docRef.set({
      url,
      results,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.json({ id: docRef.id, results });
  } catch (error) {
    console.error("Error scanning:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
