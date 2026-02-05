import initSqlJs from 'sql.js';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'waste_management.db');

let db = null;

// Initialize database
export async function initDatabase() {
  const SQL = await initSqlJs();

  // Load existing database or create new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Create tables
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT CHECK(role IN ('citizen','worker','champion','admin')) DEFAULT 'citizen',
      points INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS schedules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id),
      waste_type TEXT CHECK(waste_type IN ('organic','recyclable','non_recyclable')),
      pickup_date DATE NOT NULL,
      pickup_time TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS violations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      area TEXT NOT NULL,
      type TEXT NOT NULL,
      severity TEXT CHECK(severity IN ('low','medium','high')) DEFAULT 'medium',
      reported_by INTEGER REFERENCES users(id),
      status TEXT DEFAULT 'open',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS safety_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      worker_id INTEGER REFERENCES users(id),
      gloves INTEGER DEFAULT 0,
      vest INTEGER DEFAULT 0,
      boots INTEGER DEFAULT 0,
      mask INTEGER DEFAULT 0,
      checked_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed database
  await seedDatabase();

  // Save to file
  saveDatabase();

  return db;
}

// Save database to file
export function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

// Seed data
async function seedDatabase() {
  const result = db.exec('SELECT COUNT(*) as count FROM users');
  const count = result[0]?.values[0]?.[0] || 0;

  if (count === 0) {
    console.log('Seeding database...');

    const hashedPassword = bcrypt.hashSync('password123', 10);

    // Seed users
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES (?, ?, ?, ?, ?)`,
      ['John Citizen', 'citizen@example.com', hashedPassword, 'citizen', 1250]);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES (?, ?, ?, ?, ?)`,
      ['Jane Worker', 'worker@example.com', hashedPassword, 'worker', 500]);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES (?, ?, ?, ?, ?)`,
      ['Bob Champion', 'champion@example.com', hashedPassword, 'champion', 2000]);
    db.run(`INSERT INTO users (name, email, password, role, points) VALUES (?, ?, ?, ?, ?)`,
      ['Admin User', 'admin@example.com', hashedPassword, 'admin', 0]);

    // Seed schedules
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    const dayAfterStr = dayAfter.toISOString().split('T')[0];

    const friday = new Date();
    friday.setDate(friday.getDate() + 4);
    const fridayStr = friday.toISOString().split('T')[0];

    db.run(`INSERT INTO schedules (user_id, waste_type, pickup_date, pickup_time, status) VALUES (?, ?, ?, ?, ?)`,
      [1, 'organic', tomorrowStr, '08:00', 'pending']);
    db.run(`INSERT INTO schedules (user_id, waste_type, pickup_date, pickup_time, status) VALUES (?, ?, ?, ?, ?)`,
      [1, 'recyclable', dayAfterStr, '08:00', 'pending']);
    db.run(`INSERT INTO schedules (user_id, waste_type, pickup_date, pickup_time, status) VALUES (?, ?, ?, ?, ?)`,
      [1, 'non_recyclable', fridayStr, '08:00', 'pending']);

    // Seed violations
    const now = new Date();
    const twoMinsAgo = new Date(now - 2 * 60 * 1000).toISOString();
    const fifteenMinsAgo = new Date(now - 15 * 60 * 1000).toISOString();
    const oneHourAgo = new Date(now - 60 * 60 * 1000).toISOString();

    db.run(`INSERT INTO violations (area, type, severity, reported_by, created_at) VALUES (?, ?, ?, ?, ?)`,
      ['Sector 12', 'Mixed Waste', 'high', 3, twoMinsAgo]);
    db.run(`INSERT INTO violations (area, type, severity, reported_by, created_at) VALUES (?, ?, ?, ?, ?)`,
      ['Block C', 'Improper Disposal', 'medium', 3, fifteenMinsAgo]);
    db.run(`INSERT INTO violations (area, type, severity, reported_by, created_at) VALUES (?, ?, ?, ?, ?)`,
      ['Green Park', 'Littering', 'low', 3, oneHourAgo]);

    // Seed safety check
    db.run(`INSERT INTO safety_checks (worker_id, gloves, vest, boots, mask) VALUES (?, ?, ?, ?, ?)`,
      [2, 1, 1, 1, 1]);

    console.log('Database seeded successfully!');
  }
}

// Helper functions for querying
export function query(sql, params = []) {
  try {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const results = [];
    while (stmt.step()) {
      results.push(stmt.getAsObject());
    }
    stmt.free();
    return results;
  } catch (error) {
    console.error('Query error:', error);
    return [];
  }
}

export function queryOne(sql, params = []) {
  const results = query(sql, params);
  return results[0] || null;
}

export function run(sql, params = []) {
  try {
    db.run(sql, params);
    saveDatabase();
    return { lastInsertRowid: db.exec('SELECT last_insert_rowid()')[0]?.values[0]?.[0] };
  } catch (error) {
    console.error('Run error:', error);
    throw error;
  }
}

export function getDb() {
  return db;
}

export default { initDatabase, query, queryOne, run, saveDatabase, getDb };
