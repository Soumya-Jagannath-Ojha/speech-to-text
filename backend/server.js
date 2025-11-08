const express = require('express')
const cors = require('cors')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Receive transcript data from frontend
app.post("/api/save-transcript", (req, res) => {
  const { transcript } = req.body;
  console.log("Received transcript:", transcript);

  // You could save to a database here
  res.json({ message: "Transcript received successfully", transcript });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
