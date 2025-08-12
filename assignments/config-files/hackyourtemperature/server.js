import express from "express";
import exphbs from "express-handlebars";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /
app.get("/", (req, res) => {
  res.type("text").send("hello from backend to frontend!");
});

// POST /weather
app.post("/weather", (req, res) => {
  const { cityName } = req.body ?? {};
  if (!cityName) return res.status(400).json({ error: "cityName is required" });
  return res.json({ youSent: cityName });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
