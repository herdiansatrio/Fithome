import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { getUserProfile, upsertUserProfile } from '../utils/adminService';

const AuthContext = createContext(null);

// Daftar UID atau Email Admin Utama (Super Admin)
const SUPER_ADMIN_EMAILS = ['akhsankeduaa@gmail.com'];
const SUPER_ADMIN_UIDS = ['eXf6ZKTYthMo3hi059ElzcYZwqx2'];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = masih loading
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!auth) {
      setUser(null);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);

        const isSuperAdmin =
          SUPER_ADMIN_UIDS.includes(firebaseUser.uid) ||
          SUPER_ADMIN_EMAILS.includes(firebaseUser.email?.toLowerCase());

        let adminStatus = isSuperAdmin;

        // Sinkronkan akun Firebase ke database PHP backend agar selalu tercatat di Dashboard Admin
        try {
          const syncRes = await fetch('http://localhost:8000/api/auth/sync_user.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: firebaseUser.displayName || '',
              email: firebaseUser.email,
              role: isSuperAdmin ? 'admin' : undefined,
            }),
          });
          const syncJson = await syncRes.json();
          if (syncJson?.data?.isAdmin === true || syncJson?.data?.user?.role === 'admin') {
            adminStatus = true;
          }
        } catch (syncErr) {
          console.warn('Gagal sinkron akun ke PHP backend:', syncErr);
        }

        if (isSuperAdmin) {
          setIsAdmin(true);
          // Sinkronkan ke Firestore di background agar data user rapi
          try {
            await upsertUserProfile(firebaseUser.uid, {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'Super Admin',
              email: firebaseUser.email,
              isAdmin: true,
            });
          } catch (e) {
            console.warn('Gagal sinkron super admin ke Firestore:', e);
          }
        } else {
            // Jika status admin belum true dari PHP sync, cek fallback ke Firestore
            if (!adminStatus) {
              try {
                const profile = await getUserProfile(firebaseUser.uid);
                adminStatus = profile?.isAdmin === true;
              } catch {
                adminStatus = false;
              }
            }
            setIsAdmin(adminStatus);
          }
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading: user === undefined, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
