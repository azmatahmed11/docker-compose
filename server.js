const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from App 2 🚀");
});

app.listen(8000, () => {
  console.log("App 2 running on port 8000");
});
