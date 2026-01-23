const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Signal Backend is running 🚀");
});

app.post("/predict", (req, res) => {
  res.json({
    result: "AI கணிப்பின் படி இன்று சிறிய உயர்வு இருக்கலாம்."
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
