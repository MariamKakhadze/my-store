import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

function getProducts() {
  return JSON.parse(readFileSync(join(__dirname, 'products.json'), 'utf-8'));
}

function getCounter() {
  return JSON.parse(readFileSync(join(__dirname, 'counter.json'), 'utf-8'));
}

function saveCounter(data) {
  writeFileSync(join(__dirname, 'counter.json'), JSON.stringify(data, null, 2));
}

app.get('/products', (_req, res) => {
  res.json(getProducts());
});

app.get('/products/:id', (req, res) => {
  const products = getProducts();
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

app.get('/counter', (_req, res) => {
  res.json(getCounter());
});

app.post('/counter/visit', (_req, res) => {
  const counter = getCounter();
  counter.visits += 1;
  saveCounter(counter);
  res.json(counter);
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password || password.length < 4) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const name = email.split('@')[0];
  res.json({
    user: { email, name },
    token: `fake-token-${Date.now()}`,
  });
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
