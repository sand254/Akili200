import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Database from 'better-sqlite3';
import fs from 'fs';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'akili-secret-mombasa-2026';

// Initialize Database
const db = new Database('library.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'staff',
    avatar TEXT,
    is_verified INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cors());

  // --- AUTH ROUTES ---

  // Register
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, email, password } = req.body;
      
      const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
      if (existing) return res.status(400).json({ error: 'Email already registered' });

      const hashedPassword = await bcrypt.hash(password, 10);
      db.prepare('INSERT INTO users (name, email, password, avatar, is_verified) VALUES (?, ?, ?, ?, ?)')
        .run(name, email, hashedPassword, `https://picsum.photos/seed/${email}/100/100`, 1);

      res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Registration failed' });
    }
  });

  // Login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });
      
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ error: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
      
      res.json({
        token,
        user: {
          uid: user.id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          emailVerified: true
        }
      });
    } catch (err) {
      res.status(500).json({ error: 'Login failed' });
    }
  });

  // Login check (Get profile from JWT)
  app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).end();

    try {
      const token = authHeader.split(' ')[1];
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const user: any = db.prepare('SELECT * FROM users WHERE id = ?').get(decoded.id);
      
      if (!user) return res.status(404).end();

      res.json({
        uid: user.id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        emailVerified: true
      });
    } catch (err) {
      res.status(401).end();
    }
  });

  // Support
  app.post('/api/support', async (req, res) => {
    try {
      // Logic for Resend was removed as per user request (API key unavailable)
      res.status(200).json({ message: 'Message sent' });
    } catch (err) {
      console.error('Support error:', err);
      res.status(500).json({ error: 'Failed to send message' });
    }
  });

  // --- VITE MIDDLEWARE ---

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    console.log(`Serving static files from: ${distPath}`);
    if (!fs.existsSync(distPath)) {
      console.error('CRITICAL: dist directory missing. Did you run the build?');
    }
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
