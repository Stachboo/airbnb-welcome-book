import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getDatabase } from './database.js';
import { verifyAdminKey, verifyJWT, generateJWT } from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const db = getDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// Logger simple
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================
// ROUTES API
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'API Digital Welcome Book - Marrakech',
    timestamp: new Date().toISOString()
  });
});

// Configuration Wi-Fi (publique)
app.get('/api/config/wifi', (req, res) => {
  res.json({
    success: true,
    data: {
      ssid: process.env.WIFI_SSID || 'Riad_Marrakech',
      password: process.env.WIFI_PASSWORD || 'Bienvenue2024!'
    }
  });
});

// ============================================
// ROUTES ADMIN (Protégées par x-admin-key)
// ============================================

// Générer une nouvelle session (Magic Link + PIN)
app.post('/api/admin/generate', verifyAdminKey, (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    // Validation des dates
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Les dates de début et de fin sont requises'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const now = new Date();

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Format de date invalide'
      });
    }

    if (end < now) {
      return res.status(400).json({
        success: false,
        message: 'La date de fin doit être dans le futur'
      });
    }

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message: 'La date de fin doit être après la date de début'
      });
    }

    // Créer la session
    const session = db.createSession({
      startDate: start.toISOString(),
      endDate: end.toISOString()
    });

    // Construire le Magic Link
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    const magicLink = `${frontendUrl}/login?t=${session.magic_token}`;

    res.json({
      success: true,
      data: {
        sessionId: session.id,
        magicLink,
        pinCode: session.pin_code,
        startDate: session.start_date,
        endDate: session.end_date,
        expiresAt: session.end_date
      }
    });

  } catch (error) {
    console.error('Erreur lors de la génération de la session:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la création de la session'
    });
  }
});

// Lister toutes les sessions actives
app.get('/api/admin/sessions', verifyAdminKey, (req, res) => {
  try {
    const sessions = db.getActiveSessions();
    res.json({
      success: true,
      data: sessions.map(s => ({
        id: s.id,
        startDate: s.start_date,
        endDate: s.end_date,
        isActive: s.is_active,
        createdAt: s.created_at
      }))
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des sessions:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
});

// Désactiver une session
app.delete('/api/admin/sessions/:id', verifyAdminKey, (req, res) => {
  try {
    const { id } = req.params;
    const success = db.deactivateSession(id);
    
    if (success) {
      res.json({
        success: true,
        message: 'Session désactivée avec succès'
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Session non trouvée'
      });
    }
  } catch (error) {
    console.error('Erreur lors de la désactivation de la session:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
});

// ============================================
// ROUTES AUTHENTIFICATION CLIENT
// ============================================

// Vérifier token ou PIN et retourner JWT
app.post('/api/auth/verify', (req, res) => {
  try {
    const { token, pin } = req.body;

    if (!token && !pin) {
      return res.status(400).json({
        success: false,
        message: 'Token ou PIN requis'
      });
    }

    let session = null;

    // Recherche par token magique
    if (token) {
      session = db.findByMagicToken(token);
    }
    // Recherche par PIN
    else if (pin) {
      session = db.findByPin(pin);
    }

    // Vérifier si la session existe
    if (!session) {
      return res.status(401).json({
        success: false,
        message: 'Token ou PIN invalide'
      });
    }

    // Vérifier si la session est encore valide (dates)
    if (!db.isSessionValid(session)) {
      return res.status(403).json({
        success: false,
        message: 'Session expirée ou non encore active'
      });
    }

    // Générer le JWT
    const jwt = generateJWT(session);

    res.json({
      success: true,
      data: {
        token: jwt,
        expiresAt: session.end_date,
        sessionId: session.id
      }
    });

  } catch (error) {
    console.error('Erreur lors de la vérification:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de l\'authentification'
    });
  }
});

// Vérifier la validité du JWT (endpoint protégé de test)
app.get('/api/auth/verify-token', verifyJWT, (req, res) => {
  res.json({
    success: true,
    data: {
      sessionId: req.user.sessionId,
      message: 'Token valide'
    }
  });
});

// ============================================
// ROUTES PROTÉGÉES (Nécessitent JWT)
// ============================================

// Obtenir les infos de la session courante
app.get('/api/me', verifyJWT, (req, res) => {
  res.json({
    success: true,
    data: {
      sessionId: req.user.sessionId,
      authenticated: true
    }
  });
});

// ============================================
// GESTION DES ERREURS
// ============================================

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint non trouvé'
  });
});

// Erreur globale
app.use((err, req, res, next) => {
  console.error('Erreur globale:', err);
  res.status(500).json({
    success: false,
    message: 'Erreur serveur interne'
  });
});

// ============================================
// DÉMARRAGE DU SERVEUR
// ============================================

app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║    Digital Welcome Book - Backend API                  ║');
  console.log('║    Riad Marrakech - Airbnb Premium                     ║');
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log(`║    Serveur démarré sur le port ${PORT}                    ║`);
  console.log(`║    URL: http://localhost:${PORT}                        ║`);
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('Endpoints disponibles:');
  console.log('  GET  /api/health           - Health check');
  console.log('  GET  /api/config/wifi      - Configuration Wi-Fi');
  console.log('  POST /api/admin/generate   - Générer session (admin)');
  console.log('  GET  /api/admin/sessions   - Lister sessions (admin)');
  console.log('  POST /api/auth/verify      - Vérifier token/PIN');
  console.log('');
});

export default app;
