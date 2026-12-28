import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Edit3,
  MessageSquareHeart,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle,
  Image as ImageIcon,
  Sparkles,
  Copy,
  Check,
  Heart
} from 'lucide-react';

export default function DashboardOverview() {
  const { token } = useAuth();
  const [wedding, setWedding] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const fetchOverview = async () => {
    try {
      const res = await fetch('/api/invitations/stats/overview', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setWedding(data.wedding);
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load wedding overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchOverview();
  }, [token]);

  const handleTogglePublish = async () => {
    if (!wedding?._id) return;
    try {
      const res = await fetch(`/api/invitations/${wedding._id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setWedding(prev => ({ ...prev, status: data.status }));
        setStats(prev => ({ ...prev, status: data.status }));
      }
    } catch (err) {
      console.error('Failed to toggle publish status:', err);
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.origin + '/');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-xs font-cinzel text-maroon">
        Loading Royal Wedding Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Dedicated Couple Banner */}
      <div className="bg-gradient-to-r from-maroon to-maroon-dark text-ivory rounded-3xl p-6 sm:p-8 shadow-xl border border-gold/40 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={wedding?.couplePhoto || '/images/couple-enhanced.jpg'}
            alt="Couple"
            className="w-20 h-20 rounded-2xl object-cover border-2 border-gold shadow-lg shrink-0"
          />
          <div>
            <span className="text-xs font-cinzel uppercase tracking-[0.25em] text-gold block">
              || शुभ विवाह प्रबंधन ||
            </span>
            <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-white mt-1">
              {wedding?.groom?.name || 'चिरंजीवी राहुल पटेल'} &amp; {wedding?.bride?.name || 'आयुष्मती प्रिया शर्मा'}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs font-poppins text-ivory/80 mt-1.5">
              {wedding?.weddingDetails?.date && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  {wedding.weddingDetails.date}
                </span>
              )}
              {wedding?.weddingDetails?.venueName && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  {wedding.weddingDetails.venueName}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/admin/edit"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-cinzel font-bold uppercase tracking-wider text-maroon bg-gold hover:bg-gold-light transition-all shadow-md"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Wedding</span>
          </Link>

          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-cinzel font-bold uppercase tracking-wider text-ivory border border-gold/60 hover:bg-white/10 transition-all"
          >
            <ExternalLink className="w-4 h-4 text-gold" />
            <span>View Live Card</span>
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gold/30 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-cinzel font-semibold text-brown/70">Website Status</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-center justify-between">
            <span className={`text-lg font-playfair font-bold uppercase ${wedding?.status === 'published' ? 'text-emerald-700' : 'text-amber-700'}`}>
              {wedding?.status || 'draft'}
            </span>
            <button
              onClick={handleTogglePublish}
              className="text-[11px] font-cinzel font-bold px-2.5 py-1 rounded-full border border-gold/50 hover:bg-gold/15 text-maroon"
            >
              Toggle
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gold/30 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-cinzel font-semibold text-brown/70">Ashirwaads Sent</span>
            <Heart className="w-4 h-4 text-vermilion fill-vermilion" />
          </div>
          <span className="text-3xl font-playfair font-bold text-maroon">
            {stats?.totalBlessings || 0}
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gold/30 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-cinzel font-semibold text-brown/70">Wedding Ceremonies</span>
            <Sparkles className="w-4 h-4 text-gold-antique" />
          </div>
          <span className="text-3xl font-playfair font-bold text-gold-antique">
            {stats?.totalEvents || 0}
          </span>
        </div>
      </div>

      {/* Share Link Box */}
      <div className="bg-white rounded-2xl p-5 border border-gold/30 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-cinzel font-bold text-maroon">Dedicated Wedding Public Link</h3>
          <p className="text-xs font-poppins text-brown/65">Share this single link on WhatsApp with family and guests</p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <code className="px-3 py-2 bg-ivory rounded-xl border border-gold/30 text-xs text-maroon flex-1 sm:flex-initial">
            {window.location.origin}/
          </code>
          <button
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-maroon text-gold text-xs font-cinzel font-bold hover:bg-maroon-dark transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Recent Online Blessings */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold/30">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gold/20">
          <div>
            <h2 className="text-lg font-playfair font-bold text-maroon">
              Recent Online Blessings (शुभाशीर्वाद)
            </h2>
            <p className="text-xs font-poppins text-brown/60">
              Latest heartfelt wishes from family & guests
            </p>
          </div>
          <Link
            to="/admin/blessings"
            className="text-xs font-cinzel font-bold text-gold-antique hover:text-maroon"
          >
            Manage All Blessings →
          </Link>
        </div>

        {stats?.recentBlessings && stats.recentBlessings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.recentBlessings.map((b) => (
              <div key={b._id} className="p-4 rounded-xl bg-ivory/60 border border-gold/25 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-poppins font-bold text-maroon">
                    <Heart className="w-3 h-3 text-vermilion fill-vermilion" />
                    {b.blessingTag}
                  </span>
                  <span className="text-[10px] font-poppins text-brown/50">
                    {new Date(b.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <p className="text-xs font-poppins text-brown/85 italic">"{b.message}"</p>
                <p className="text-xs font-poppins font-semibold text-maroon">
                  — {b.guestName} {b.relationOrCity ? `(${b.relationOrCity})` : ''}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-6 text-center text-xs font-poppins text-brown/50">
            No online blessings received yet.
          </p>
        )}
      </div>
    </div>
  );
}
