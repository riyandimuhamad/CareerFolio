import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Lock, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/common/SEO';

const Login = () => {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  if (isAuthenticated) return <Navigate to={from} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
      setPassword('');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center py-12 px-4">
      <SEO title="Login Admin | CareerFolio" noindex />
      <div className="max-w-md w-full rounded-2xl bg-white shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gray-900 px-6 py-8 text-center">
          <div className="mx-auto w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-4">
            <Lock className="h-7 w-7 text-white" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Login Admin</h1>
          <p className="mt-2 text-gray-300 text-sm">Khusus pengelola CareerFolio</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2 text-sm">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-gray-800 mb-2">Password</label>
            <div className="relative">
              <input
                id="admin-password"
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tech-blue focus:border-tech-blue outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                className="absolute inset-y-0 right-0 px-3 text-gray-600 hover:text-gray-900"
                aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-600">Lupa password? Ubah nilai <code>ADMIN_PASSWORD</code> di pengaturan hosting.</p>
          </div>
          <button type="submit" disabled={busy} className="w-full h-12 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 disabled:opacity-60">
            {busy ? 'Memeriksa…' : 'Masuk'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
