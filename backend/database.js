import { readFileSync, writeFileSync, existsSync } from 'fs';
import { v4 as uuidv4 } from 'uuid';

const isProd = process.env.NODE_ENV === 'production';
const DB_FILE = process.env.DATABASE_PATH || (isProd ? '/tmp/database.json' : './database.json');

let memoryData = null;

const initialData = {
  sessions: []
};

function loadDatabase() {
  if (isProd && memoryData) {
    return memoryData;
  }
  
  try {
    if (existsSync(DB_FILE)) {
      const data = readFileSync(DB_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Database file not accessible, using memory');
  }
  
  return { ...initialData };
}

function saveDatabase(data) {
  if (isProd) {
    memoryData = JSON.parse(JSON.stringify(data));
    return true;
  }
  
  try {
    writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    memoryData = JSON.parse(JSON.stringify(data));
    return true;
  }
}

function seedData() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const nextWeek = new Date(now);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return {
    sessions: [
      {
        id: uuidv4(),
        magic_token: 'demo-token-12345',
        pin_code: '1234',
        start_date: now.toISOString(),
        end_date: nextWeek.toISOString(),
        is_active: true,
        created_at: now.toISOString()
      }
    ]
  };
}

class Database {
  constructor() {
    this.data = loadDatabase();
    
    if (!this.data.sessions || this.data.sessions.length === 0) {
      this.data = seedData();
      this.save();
      console.log('Database seeded with demo data');
      console.log('Demo PIN: 1234');
    }
  }

  createSession({ startDate, endDate }) {
    const session = {
      id: uuidv4(),
      magic_token: uuidv4(),
      pin_code: Math.floor(1000 + Math.random() * 9000).toString(),
      start_date: startDate,
      end_date: endDate,
      is_active: true,
      created_at: new Date().toISOString()
    };

    this.data.sessions.push(session);
    this.save();
    return session;
  }

  findByMagicToken(token) {
    return this.data.sessions.find(
      s => s.magic_token === token && s.is_active
    );
  }

  findByPin(pin) {
    return this.data.sessions.find(
      s => s.pin_code === pin && s.is_active
    );
  }

  isSessionValid(session) {
    const now = new Date();
    const start = new Date(session.start_date);
    const end = new Date(session.end_date);
    return now >= start && now <= end;
  }

  deactivateSession(id) {
    const session = this.data.sessions.find(s => s.id === id);
    if (session) {
      session.is_active = false;
      this.save();
      return true;
    }
    return false;
  }

  getActiveSessions() {
    return this.data.sessions.filter(s => s.is_active);
  }

  save() {
    return saveDatabase(this.data);
  }
}

let dbInstance = null;

export function getDatabase() {
  if (!dbInstance) {
    dbInstance = new Database();
  }
  return dbInstance;
}

export default Database;
