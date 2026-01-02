const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// --- Config
const ADMIN_PASSWORD = "mysecret123"; // <--- set your password here

// Friendly homepage
app.get("/", (req, res) => {
  res.send("Love Calculator API is running ❤️");
});

// POST /calculate route
app.post("/calculate", (req, res) => {
  const { name1, name2 } = req.body;

  const percentage = Math.floor(Math.random() * 101);

  // Log to entries.txt
  const log = `${new Date().toISOString()} | ${name1} ❤️ ${name2}\n`;
  fs.appendFileSync("entries.txt", log);

  console.log(`New entry: ${name1} ❤️ ${name2}`);

  res.json({ percentage });
});

// --- Admin page with password protection
app.get("/entries", (req, res) => {
  const password = req.query.password;

  if (password !== ADMIN_PASSWORD) {
    res.status(401).send("❌ Unauthorized. Please provide the correct password as ?password=YOUR_PASSWORD");
    return;
  }

  try {
    const data = fs.readFileSync("entries.txt", "utf-8");

    const html = `
      <html>
      <head>
        <title>Love Calculator Entries</title>
        <style>
          body { font-family: sans-serif; padding: 2rem; background: #ffe6f0; color: #333; }
          h1 { color: #ff3399; }
          pre { background: #fff0f5; padding: 1rem; border-radius: 8px; }
        </style>
      </head>
      <body>
        <h1>All Love Calculator Entries ❤️</h1>
        <pre>${data}</pre>
      </body>
      </html>
    `;
    res.send(html);
  } catch (err) {
    res.send("No entries yet!");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
