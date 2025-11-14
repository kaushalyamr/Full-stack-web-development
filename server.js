const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let feedbackList = [];

app.post("/api/feedback", (req, res) => {
  feedbackList.push(req.body);
  res.json({ message: "Feedback saved!" });
});


app.get("/api/feedback", (req, res) => {
  res.json(feedbackList);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
