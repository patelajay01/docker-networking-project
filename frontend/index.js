const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://backend:5000/api");
    res.send(`Frontend received → ${response.data.message}`);
  } catch (err) {
    res.send("Backend not reachable ❌");
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
