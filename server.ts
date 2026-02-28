import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('vetdiag.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL,
    category TEXT,
    image_url TEXT,
    qualifications TEXT
  )
`);

// Seed initial data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare('INSERT INTO products (name, description, price, category, image_url, qualifications) VALUES (?, ?, ?, ?, ?, ?)');
  insert.run('犬瘟热病毒(CDV)快速检测试纸', '用于犬瘟热病毒抗原的定性检测', 120.0, '犬类检测', 'https://picsum.photos/seed/cdv/400/300', 'ISO9001, CE认证');
  insert.run('猫瘟病毒(FPV)快速检测试纸', '用于猫瘟病毒抗原的定性检测', 110.0, '猫类检测', 'https://picsum.photos/seed/fpv/400/300', 'ISO9001, CE认证');
  insert.run('禽流感病毒(AIV)快速检测试纸', '用于禽类流感病毒抗原的定性检测', 150.0, '禽类检测', 'https://picsum.photos/seed/aiv/400/300', 'ISO9001, 农业部认证');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products').all();
    res.json(products);
  });

  app.post('/api/products', (req, res) => {
    const { name, description, price, category, image_url, qualifications } = req.body;
    const info = db.prepare('INSERT INTO products (name, description, price, category, image_url, qualifications) VALUES (?, ?, ?, ?, ?, ?)').run(name, description, price, category, image_url, qualifications);
    res.json({ id: info.lastInsertRowid });
  });

  app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const { name, description, price, category, image_url, qualifications } = req.body;
    db.prepare('UPDATE products SET name = ?, description = ?, price = ?, category = ?, image_url = ?, qualifications = ? WHERE id = ?').run(name, description, price, category, image_url, qualifications, id);
    res.json({ success: true });
  });

  app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM products WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
