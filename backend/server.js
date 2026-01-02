const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/calculate", (req, res) => {
  const { name1, name2 } = req.body;

  const percentage = Math.floor(Math.random() * 101);

  const log = `${new Date().toISOString()} | ${name1} ❤️ ${name2}\n`;

  fs.appendFileSync("entries.txt", log);

  res.json({ percentage });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
