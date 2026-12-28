import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import GaneshaMotif from '../../components/motifs/GaneshaMotif';
import MandalaDivider from '../../components/motifs/MandalaDivider';
import CornerOrnaments from '../../components/motifs/CornerOrnaments';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@royalwedding.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await login(email, password);
    if (res.success) {
      navigate('/admin');
    } else {
      setError(res.message || 'Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A15B_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

      <div className="relative w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-gold/50 text-center">
        <CornerOrnaments color="#C5A15B" />

        {/* Lord Ganesha Top Motif */}
        <GaneshaMotif className="w-16 h-16 mx-auto mb-2 text-gold" color="#C5A15B" />

        <p className="text-xs font-cinzel font-bold text-gold-antique uppercase tracking-widest">
          || श्री गणेशाय नमः ||
        </p>

        <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-maroon mt-1">
          Admin Portal
        </h1>

        <p className="text-xs font-poppins text-brown/70 mt-1">
          Royal Hindu Wedding Management Console
        </p>

        <MandalaDivider color="#C5A15B" className="my-4" />

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-poppins">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Email */}
          <div>
            <label className="block text-xs font-cinzel font-bold uppercase tracking-wider text-brown mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold-antique absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/30 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-cinzel font-bold uppercase tracking-wider text-brown mb-1.5">
              Secure Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold-antique absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/30 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 rounded-full text-xs font-cinzel font-bold tracking-widest uppercase text-ivory bg-maroon hover:bg-maroon-dark transition-all duration-300 shadow-md hover:shadow-gold-glow flex items-center justify-center gap-2 border border-gold/40"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </>
            )}
          </button>
        </form>

        {/* Demo credentials hint box */}
        <div className="mt-6 pt-4 border-t border-gold/20 text-center">
          <span className="text-[11px] font-poppins text-brown/60 block">
            Default Admin Credentials:
          </span>
          <p className="text-xs font-poppins font-medium text-maroon mt-0.5">
            <span className="text-gold-antique">Email:</span> admin@royalwedding.com •{' '}
            <span className="text-gold-antique">Pass:</span> admin123
          </p>
        </div>
      </div>
    </div>
  );
}
