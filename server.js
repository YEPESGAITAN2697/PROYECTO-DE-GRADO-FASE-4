const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ===== Static Frontend =====
app.use(express.static(path.join(__dirname, "../frontend")));

const DATA_DIR = path.join(__dirname, "data");

// Ensure data files exist
const ensureFile = (file) => {
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "[]");
  }
};

const usersFile = path.join(DATA_DIR, "users.json");
const productsFile = path.join(DATA_DIR, "products.json");
const culturalFile = path.join(DATA_DIR, "cultural.json");

[usersFile, productsFile, culturalFile].forEach(ensureFile);

const readData = (file) => JSON.parse(fs.readFileSync(file));
const writeData = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// ===== API =====
app.post("/api/register", (req, res) => {
  const users = readData(usersFile);
  users.push(req.body);
  writeData(usersFile, users);
  res.json({ success: true });
});

app.post("/api/login", (req, res) => {
  const users = readData(usersFile);
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) res.json({ success: true, user });
  else res.status(401).json({ success: false, message: "Credenciales inválidas" });
});

app.get("/api/products", (req, res) => {
  res.json(readData(productsFile));
});

app.post("/api/products", (req, res) => {
  const products = readData(productsFile);
  products.push(req.body);
  writeData(productsFile, products);
  res.json({ success: true });
});

app.get("/api/cultural", (req, res) => {
  res.json(readData(culturalFile));
});

app.post("/api/cultural", (req, res) => {
  const data = readData(culturalFile);
  data.push(req.body);
  writeData(culturalFile, data);
  res.json({ success: true });
});

// ===== SPA fallback =====
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor PRO en http://localhost:${PORT}`);
});
