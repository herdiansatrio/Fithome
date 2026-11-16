// adminService.js — CRUD services untuk admin FitHome
// Menggunakan Firebase Firestore sebagai database backend

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from './firebase';

// ─── COLLECTION NAMES ────────────────────────────────────────
const COLLECTIONS = {
  EXERCISES: 'exercises',
  PROGRAMS: 'programs',
  ARTICLES: 'articles',
  USERS: 'users',
};

// ─── HELPER ──────────────────────────────────────────────────
function ensureDb() {
  if (!db) throw new Error('Firebase Firestore tidak terkonfigurasi.');
}

// ═══════════════════════════════════════════════════════════════
// EXERCISES CRUD
// ═══════════════════════════════════════════════════════════════

/** Ambil semua exercises dari Firestore */
export async function getExercises() {
  ensureDb();
  const q = query(collection(db, COLLECTIONS.EXERCISES), orderBy('name'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Ambil satu exercise berdasarkan ID */
export async function getExerciseById(id) {
  ensureDb();
  const snap = await getDoc(doc(db, COLLECTIONS.EXERCISES, id));
  if (!snap.exists()) throw new Error('Latihan tidak ditemukan.');
  return { id: snap.id, ...snap.data() };
}

/** Tambah exercise baru */
export async function createExercise(data) {
  ensureDb();
  const ref = await addDoc(collection(db, COLLECTIONS.EXERCISES), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Update exercise yang sudah ada */
export async function updateExercise(id, data) {
  ensureDb();
  await updateDoc(doc(db, COLLECTIONS.EXERCISES, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Hapus exercise */
export async function deleteExercise(id) {
  ensureDb();
  await deleteDoc(doc(db, COLLECTIONS.EXERCISES, id));
}

// ═══════════════════════════════════════════════════════════════
// PROGRAMS CRUD
// ═══════════════════════════════════════════════════════════════

/** Ambil semua programs dari Firestore */
export async function getPrograms() {
  ensureDb();
  const q = query(collection(db, COLLECTIONS.PROGRAMS), orderBy('name'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Tambah program baru */
export async function createProgram(data) {
  ensureDb();
  const ref = await addDoc(collection(db, COLLECTIONS.PROGRAMS), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Update program */
export async function updateProgram(id, data) {
  ensureDb();
  await updateDoc(doc(db, COLLECTIONS.PROGRAMS, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Hapus program */
export async function deleteProgram(id) {
  ensureDb();
  await deleteDoc(doc(db, COLLECTIONS.PROGRAMS, id));
}

// ═══════════════════════════════════════════════════════════════
// ARTICLES CRUD
// ═══════════════════════════════════════════════════════════════

/** Ambil semua artikel */
export async function getArticles() {
  ensureDb();
  const q = query(collection(db, COLLECTIONS.ARTICLES), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Tambah artikel baru */
export async function createArticle(data) {
  ensureDb();
  const ref = await addDoc(collection(db, COLLECTIONS.ARTICLES), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Update artikel */
export async function updateArticle(id, data) {
  ensureDb();
  await updateDoc(doc(db, COLLECTIONS.ARTICLES, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/** Hapus artikel */
export async function deleteArticle(id) {
  ensureDb();
  await deleteDoc(doc(db, COLLECTIONS.ARTICLES, id));
}

// ═══════════════════════════════════════════════════════════════
// USER MANAGEMENT
// ═══════════════════════════════════════════════════════════════

/** Simpan / update profil user di Firestore setelah register */
export async function upsertUserProfile(uid, data) {
  if (!db) return;
  await setDoc(
    doc(db, COLLECTIONS.USERS, uid),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

/** Ambil semua users */
export async function getUsers() {
  ensureDb();
  const q = query(collection(db, COLLECTIONS.USERS), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Set user sebagai admin */
export async function setAdminRole(uid, isAdmin) {
  ensureDb();
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), {
    isAdmin,
    updatedAt: serverTimestamp(),
  });
}

/** Ambil profil user dari Firestore */
export async function getUserProfile(uid) {
  if (!db) return null;
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/** Dapatkan statistik dashboard admin */
export async function getDashboardStats() {
  ensureDb();
  const [exercisesSnap, programsSnap, articlesSnap, usersSnap] = await Promise.all([
    getDocs(collection(db, COLLECTIONS.EXERCISES)),
    getDocs(collection(db, COLLECTIONS.PROGRAMS)),
    getDocs(collection(db, COLLECTIONS.ARTICLES)),
    getDocs(collection(db, COLLECTIONS.USERS)),
  ]);

  const adminCount = usersSnap.docs.filter((d) => d.data().isAdmin).length;

  return {
    exercises: exercisesSnap.size,
    programs: programsSnap.size,
    articles: articlesSnap.size,
    users: usersSnap.size,
    admins: adminCount,
  };
}

