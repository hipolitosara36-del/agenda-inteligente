// =====================================================
// backend/src/config/firebase.js
// Configuración de Firebase Admin SDK
// =====================================================

const admin = require('firebase-admin');
require('dotenv').config();

// Verificar que las variables de entorno estén configuradas
if (!process.env.FIREBASE_PROJECT_ID || 
    !process.env.FIREBASE_CLIENT_EMAIL || 
    !process.env.FIREBASE_PRIVATE_KEY) {
  console.error('❌ Error: Faltan variables de entorno de Firebase');
  console.error('Asegúrate de tener configurado el archivo .env con:');
  console.error('- FIREBASE_PROJECT_ID');
  console.error('- FIREBASE_CLIENT_EMAIL');
  console.error('- FIREBASE_PRIVATE_KEY');
  process.exit(1);
}

try {
  // Inicializar Firebase Admin
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // Reemplazar \n en la clave privada
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    })
  });

  console.log('✅ Firebase Admin inicializado correctamente');
} catch (error) {
  console.error('❌ Error al inicializar Firebase Admin:', error);
  process.exit(1);
}

// Exportar instancias de Firestore y Auth
const db = admin.firestore();
const auth = admin.auth();

module.exports = { 
  admin, 
  db, 
  auth 
};

// =====================================================
// backend/.env.example
// Ejemplo de archivo de variables de entorno
// =====================================================

/*
# Copiar este archivo como .env y llenar con tus datos

PORT=5000

# Firebase Admin SDK
FIREBASE_PROJECT_ID=tu-proyecto-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@tu-proyecto.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nTU_CLAVE_PRIVADA_AQUI\n-----END PRIVATE KEY-----\n"

# Nota: Para obtener estas credenciales:
# 1. Ve a Firebase Console → Configuración del proyecto (⚙️)
# 2. Pestaña "Cuentas de servicio"
# 3. Click en "Generar nueva clave privada"
# 4. Se descargará un archivo JSON con todas las credenciales
*/