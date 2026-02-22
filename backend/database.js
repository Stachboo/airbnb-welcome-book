import { readFileSync, writeFileSync, existsSync } from 'fs';
import { v4 as uuidv4 } from 'uuid';

const DB_FILE = './database.json';

// Structure initiale de la base de données
const initialData = {
  sessions: []
};

// Charger la base de données
function loadDatabase() {
  try {
    if (existsSync(DB_FILE)) {
      const data = readFileSync(DB_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Erreur lors du chargement de la base de données:', error);
  }
  return { ...initialData };
}

// Sauvegarder la base de données
function saveDatabase(data) {
  try {
    writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Erreur lors de la sauvegarde de la base de données:', error);
    return false;
  }
}

// Classe Database pour gérer les sessions
class Database {
  constructor() {
    this.data = loadDatabase();
    // S'assurer que la structure existe
    if (!this.data.sessions) {
      this.data.sessions = [];
    }
  }

  // Créer une nouvelle session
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

  // Trouver une session par magic token
  findByMagicToken(token) {
    return this.data.sessions.find(
      s => s.magic_token === token && s.is_active
    );
  }

  // Trouver une session par PIN
  findByPin(pin) {
    return this.data.sessions.find(
      s => s.pin_code === pin && s.is_active
    );
  }

  // Vérifier si une session est valide (dates)
  isSessionValid(session) {
    const now = new Date();
    const start = new Date(session.start_date);
    const end = new Date(session.end_date);
    return now >= start && now <= end;
  }

  // Désactiver une session
  deactivateSession(id) {
    const session = this.data.sessions.find(s => s.id === id);
    if (session) {
      session.is_active = false;
      this.save();
      return true;
    }
    return false;
  }

  // Obtenir toutes les sessions actives
  getActiveSessions() {
    return this.data.sessions.filter(s => s.is_active);
  }

  // Sauvegarder les modifications
  save() {
    return saveDatabase(this.data);
  }
}

// Singleton instance
let dbInstance = null;

export function getDatabase() {
  if (!dbInstance) {
    dbInstance = new Database();
  }
  return dbInstance;
}

export default Database;
