import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../utils/firebase';
import { ShieldCheck, Mail, Lock, Loader2, ArrowLeft, CheckCircle, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SetupAdmin() {
  const { user: currentUser } = useAuth();
  const [email, setEmail] = useState(currentUser?.email || '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusStep, setStatusStep] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Helper fungsi dengan timeout agar tidak macet selamanya jika Firestore belum aktif
  const withTimeout = (promise, ms = 10000, errorMsg = 'Operasi timeout.') => {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(errorMsg)), ms)),
    ]);
  };

  const handleSetup = async (e) => {
    e.preventDefault();
    if (!auth) {
      setError('Firebase Auth belum terkonfigurasi. Periksa file .env Anda.');
      return;
    }
    if (!db) {
      setError('Firebase Firestore belum terkonfigurasi. Periksa file .env Anda.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let targetUser = auth.currentUser;

      // Jika user belum login atau email yang dimasukkan berbeda, login dulu
      if (!targetUser || targetUser.email !== email.trim()) {
        setStatusStep('1/2 Memeriksa akun dan login...');
        const credential = await withTimeout(
          signInWithEmailAndPassword(auth, email.trim(), password),
          10000,
          'Koneksi Auth gagal atau timeout. Periksa koneksi internet.'
        );
        targetUser = credential.user;
      }

      setStatusStep('2/2 Menyimpan status Admin ke Firestore...');

      // Simpan dokumen ke koleksi 'users' dengan timeout 8 detik
      await withTimeout(
        setDoc(
          doc(db, 'users', targetUser.uid),
          {
            uid: targetUser.uid,
            displayName: targetUser.displayName || email.split('@')[0],
            email: targetUser.email,
            isAdmin: true,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        ),
        8000,
        'Firestore tidak merespons (Timeout). Kemungkinan Cloud Firestore Database belum diaktifkan (Create Database) di Firebase Console!'
      );

      setStatusStep('');
      setSuccess(`Selamat! Akun ${targetUser.email} sekarang adalah ADMIN.`);

      // Refresh status dan arahkan ke admin dashboard
      setTimeout(() => {
        window.location.href = '/admin';
      }, 1500);
    } catch (err) {
      console.error('Setup Admin Error:', err);
      setStatusStep('');
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
      ) {
        setError('Email atau kata sandi salah. Jika belum punya akun, daftar dulu di menu "Daftar Akun".');
      } else if (err.code === 'permission-denied') {
        setError(
          'Izin ditolak (Permission Denied) oleh Firestore Security Rules. Buka Firebase Console > Firestore > Rules, dan izinkan penulisan.'
        );
      } else {
        setError(err.message || 'Terjadi kesalahan tidak terduga.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85dvh] flex items-center justify-center py-12 px-4">
      <div className="card w-full max-w-md p-6 sm:p-8 border border-border shadow-xl">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-text-muted hover:text-text-primary mb-6 transition-colors">
          <ArrowLeft size={14} /> Kembali ke Beranda
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center border border-accent/20">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h1 className="font-heading font-black text-xl text-text-primary">
              Aktivasi Admin
            </h1>
            <p className="text-xs text-text-muted">Setup Hak Akses Administrator</p>
          </div>
        </div>

        {currentUser && (
          <div className="mb-4 rounded-xl border border-accent/20 bg-accent/5 p-3 text-xs text-text-secondary">
            Saat ini Anda sedang login sebagai: <strong className="text-accent">{currentUser.email}</strong>
          </div>
        )}

        <p className="text-xs text-text-secondary mb-5 leading-relaxed">
          Masukkan email dan kata sandi akun Anda untuk mengaktifkan mode Admin pada akun tersebut.
        </p>

        {error && (
          <div className="mb-4 rounded-xl border border-error/30 bg-error/10 p-3.5 text-xs text-error flex items-start gap-2.5">
            <AlertTriangle size={16} className="shrink-0 mt-0.5 text-error" />
            <div>
              <p className="font-semibold mb-1">Gagal Mengaktifkan Admin</p>
              <p className="leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-xl border border-accent/30 bg-accent/10 p-3.5 text-xs text-accent flex items-start gap-2.5">
            <CheckCircle size={16} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-0.5">{success}</p>
              <p className="text-text-secondary">Mengarahkan ke Dashboard Admin...</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSetup} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5">
              Email Akun
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kata sandi akun Anda"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          {statusStep && (
            <p className="text-xs text-accent animate-pulse font-mono flex items-center gap-1.5">
              <Loader2 size={13} className="animate-spin" /> {statusStep}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-2.5 text-sm mt-2 shadow-glow disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sedang Memproses...
              </>
            ) : (
              'Jadikan Akun Ini Admin'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
