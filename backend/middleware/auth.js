import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// Middleware pour vérifier le header admin
export function verifyAdminKey(req, res, next) {
  const adminKey = req.headers['x-admin-key'];
  
  if (!adminKey) {
    return res.status(401).json({ 
      success: false, 
      message: 'Clé admin manquante' 
    });
  }

  if (adminKey !== ADMIN_PASSWORD) {
    return res.status(403).json({ 
      success: false, 
      message: 'Clé admin invalide' 
    });
  }

  next();
}

// Middleware pour vérifier le JWT
export function verifyJWT(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Token JWT manquant' 
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ 
      success: false, 
      message: 'Token JWT invalide ou expiré' 
    });
  }
}

// Générer un JWT pour une session
export function generateJWT(session) {
  const payload = {
    sessionId: session.id,
    magicToken: session.magic_token,
    iat: Math.floor(Date.now() / 1000)
  };

  // Token valide pendant 15 jours
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '15d' });
}
