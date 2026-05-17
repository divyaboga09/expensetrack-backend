const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, 'db.json');

const readDB = () => {
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(DB_FILE));
};

const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data));

app.get('/', (req, res) => {
  res.json({ message: 'ExpenseTrack API is running!' });
});

app.get('/api/v1/transactions', (req, res) => {
  const data = readDB();
  res.json({ success: true, data: data.reverse() });
});

app.post('/api/v1/transactions', (req, res) => {
  const data = readDB();
  const newItem = {
    _id: Date.now().toString(),
    text: req.body.text,
    amount: req.body.amount,
    createdAt: new Date()
  };
  data.push(newItem);
  writeDB(data);
  res.status(201).json({ success: true, data: newItem });
});

app.delete('/api/v1/transactions/:id', (req, res) => {
  const data = readDB();
  const filtered = data.filter(t => t._id !== req.params.id);
  writeDB(filtered);
  res.json({ success: true, data: {} });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));