// setup-admin.js
// Script untuk mengatur admin pertama FitHome.
// Jalankan sekali di browser console setelah login sebagai user yang ingin dijadikan admin.
//
// CARA PENGGUNAAN:
// 1. Login ke akun yang ingin dijadikan admin di website FitHome
// 2. Buka DevTools browser (F12) → Console
// 3. Copy-paste seluruh kode ini dan tekan Enter
// 4. Script akan otomatis menyimpan role admin ke Firestore

import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './src/utils/firebase';

async function setupAdmin() {
  const user = auth.currentUser;
  if (!user) {
    console.error('❌ Kamu belum login. Login dulu baru jalankan script ini.');
    return;
  }

  console.log('🔄 Mengatur admin untuk:', user.email);

  await setDoc(
    doc(db, 'users', user.uid),
    {
      uid: user.uid,
      displayName: user.displayName || '',
      email: user.email,
      isAdmin: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  console.log('✅ Berhasil! Akun', user.email, 'sekarang adalah admin.');
  console.log('🔄 Silakan refresh halaman untuk melihat perubahan.');
}

setupAdmin();

