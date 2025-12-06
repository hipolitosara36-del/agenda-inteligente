import { initializeApp } from 'firebase/app';
import { 
  getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy 
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// CREDENCIALES DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDmqqUORgNcadSNmuGOseUWRdx0rRb_gFc",
  authDomain: "agenda-inteligente-28df3.firebaseapp.com",
  projectId: "agenda-inteligente-28df3",
  storageBucket: "agenda-inteligente-28df3.appspot.com", // 🔧 corregido
  messagingSenderId: "743030700204",
  appId: "1:743030700204:web:749d79f18f2f27361b0709"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// ===== TAREAS =====
export const crearTarea = async (tarea) => {
  try {
    const docRef = await addDoc(collection(db, 'tareas'), {
      ...tarea,
      estatus: 'pendiente',
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error al crear tarea:", error);
    return { success: false, error: error.message };
  }
};

export const obtenerTareas = async () => {
  try {
    const q = query(collection(db, 'tareas'), orderBy('fecha', 'asc'));
    const querySnapshot = await getDocs(q);
    const tareas = [];
    querySnapshot.forEach((doc) => {
      tareas.push({ id: doc.id, ...doc.data() });
    });
    return tareas;
  } catch (error) {
    console.error("Error al obtener tareas:", error);
    return [];
  }
};

export const actualizarTarea = async (id, cambios) => {
  try {
    await updateDoc(doc(db, 'tareas', id), cambios);
    return { success: true };
  } catch (error) {
    console.error("Error al actualizar tarea:", error);
    return { success: false, error: error.message };
  }
};

export const eliminarTarea = async (id) => {
  try {
    await deleteDoc(doc(db, 'tareas', id));
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar tarea:", error);
    return { success: false, error: error.message };
  }
};

// ===== RECORDATORIOS =====
export const crearRecordatorio = async (recordatorio) => {
  try {
    const docRef = await addDoc(collection(db, 'recordatorios'), {
      ...recordatorio,
      notificado: false,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error al crear recordatorio:", error);
    return { success: false, error: error.message };
  }
};

export const obtenerRecordatorios = async () => {
  try {
    const q = query(collection(db, 'recordatorios'), orderBy('fechaHora', 'asc'));
    const querySnapshot = await getDocs(q);
    const recordatorios = [];
    querySnapshot.forEach((doc) => {
      recordatorios.push({ id: doc.id, ...doc.data() });
    });
    return recordatorios;
  } catch (error) {
    console.error("Error al obtener recordatorios:", error);
    return [];
  }
};

export const actualizarRecordatorio = async (id, cambios) => {
  try {
    await updateDoc(doc(db, 'recordatorios', id), cambios);
    return { success: true };
  } catch (error) {
    console.error("Error al actualizar recordatorio:", error);
    return { success: false, error: error.message };
  }
};

export const eliminarRecordatorio = async (id) => {
  try {
    await deleteDoc(doc(db, 'recordatorios', id));
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar recordatorio:", error);
    return { success: false, error: error.message };
  }
};

// ===== NOTAS =====
export const crearNota = async (nota) => {
  try {
    const docRef = await addDoc(collection(db, 'notas'), {
      ...nota,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error al crear nota:", error);
    return { success: false, error: error.message };
  }
};

export const obtenerNotas = async () => {
  try {
    const q = query(collection(db, 'notas'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const notas = [];
    querySnapshot.forEach((doc) => {
      notas.push({ id: doc.id, ...doc.data() });
    });
    return notas;
  } catch (error) {
    console.error("Error al obtener notas:", error);
    return [];
  }
};

export const actualizarNota = async (id, cambios) => {
  try {
    await updateDoc(doc(db, 'notas', id), cambios);
    return { success: true };
  } catch (error) {
    console.error("Error al actualizar nota:", error);
    return { success: false, error: error.message };
  }
};

export const eliminarNota = async (id) => {
  try {
    await deleteDoc(doc(db, 'notas', id));
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar nota:", error);
    return { success: false, error: error.message };
  }
};

// ===== EVENTOS =====
export const crearEvento = async (evento) => {
  try {
    const docRef = await addDoc(collection(db, 'eventos'), {
      ...evento,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error al crear evento:", error);
    return { success: false, error: error.message };
  }
};

export const obtenerEventos = async () => {
  try {
    const q = query(collection(db, 'eventos'), orderBy('fecha', 'asc'));
    const querySnapshot = await getDocs(q);
    const eventos = [];
    querySnapshot.forEach((doc) => {
      eventos.push({ id: doc.id, ...doc.data() });
    });
    return eventos;
  } catch (error) {
    console.error("Error al obtener eventos:", error);
    return [];
  }
};

export const actualizarEvento = async (id, cambios) => {
  try {
    await updateDoc(doc(db, 'eventos', id), cambios);
    return { success: true };
  } catch (error) {
    console.error("Error al actualizar evento:", error);
    return { success: false, error: error.message };
  }
};

export const eliminarEvento = async (id) => {
  try {
    await deleteDoc(doc(db, 'eventos', id));
    return { success: true };
  } catch (error) {
    console.error("Error al eliminar evento:", error);
    return { success: false, error: error.message };
  }
};