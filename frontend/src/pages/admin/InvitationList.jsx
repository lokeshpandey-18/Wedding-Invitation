import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  PlusCircle,
  Copy,
  ExternalLink,
  Edit3,
  Trash2,
  CopyPlus,
  Check,
  Eye,
  Calendar,
  UserCheck
} from 'lucide-react';

export default function InvitationList() {
  const { token } = useAuth();
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [deleteModalId, setDeleteModalId] = useState(null);

  const fetchInvitations = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/invitations', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setInvitations(data.invitations);
      }
    } catch (err) {
      console.error('Failed to fetch invitations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchInvitations();
  }, [token]);

  // Toggle publish / unpublish
  const handleTogglePublish = async (id) => {
    try {
      const res = await fetch(`/api/invitations/${id}/status`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setInvitations(prev =>
          prev.map(inv => inv._id === id ? { ...inv, status: data.status } : inv)
        );
      }
    } catch (err) {
      console.error('Failed to toggle status:', err);
    }
  };

  // Duplicate
  const handleDuplicate = async (id) => {
    try {
      const res = await fetch(`/api/invitations/${id}/duplicate`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchInvitations();
      }
    } catch (err) {
      console.error('Failed to duplicate:', err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/invitations/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setInvitations(prev => prev.filter(inv => inv._id !== id));
        setDeleteModalId(null);
      }
    } catch (err) {
      console.error('Failed to delete invitation:', err);
    }
  };

  // Copy URL
  const handleCopyUrl = (slug) => {
    const fullUrl = `${window.location.origin}/invite/${slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-playfair font-bold text-maroon">
            Wedding Invitations
          </h1>
          <p className="text-xs font-poppins text-brown/70 mt-0.5">
            Create, customize and publish distinct Hindu royal wedding invitations
          </p>
        </div>

        <Link
          to="/admin/invitations/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark transition-all shadow-sm border border-gold/40 hover:scale-105"
        >
          <PlusCircle className="w-4 h-4 text-gold" />
          <span>New Invitation</span>
        </Link>
      </div>

      {/* Invitations Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gold/30 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs font-cinzel text-maroon">
            Loading invitations...
          </div>
        ) : invitations.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm font-poppins text-brown/60">
              No wedding invitations found.
            </p>
            <Link
              to="/admin/invitations/create"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-cinzel font-bold text-maroon border border-gold"
            >
              Create your first invitation
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ivory/60 border-b border-gold/20 text-[11px] font-cinzel font-bold text-brown uppercase tracking-wider">
                  <th className="py-3.5 px-4">Couple</th>
                  <th className="py-3.5 px-4">Date & Muhurat</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">RSVP Count</th>
                  <th className="py-3.5 px-4">Public URL</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15 text-xs font-poppins">
                {invitations.map((inv) => (
                  <tr key={inv._id} className="hover:bg-ivory/40 transition-colors">
                    {/* Couple */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={inv.couplePhoto || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=150&q=80'}
                          alt="Couple"
                          className="w-10 h-10 rounded-full object-cover border border-gold/40 shadow-sm"
                        />
                        <div>
                          <p className="font-playfair font-bold text-sm text-maroon">
                            {inv.groomName} & {inv.brideName}
                          </p>
                          <span className="text-[10px] text-brown/60 font-cinzel">
                            Theme: {inv.themeId}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-brown/80 whitespace-nowrap">
                      {inv.weddingDate ? (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-vermilion" />
                          <span>{inv.weddingDate}</span>
                        </div>
                      ) : (
                        <span className="text-brown/40 italic">Not set</span>
                      )}
                    </td>

                    {/* Status Toggle */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleTogglePublish(inv._id)}
                        className={`px-3 py-1 rounded-full text-[10px] font-cinzel font-bold uppercase tracking-wider transition-colors ${
                          inv.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                            : 'bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-200'
                        }`}
                        title="Click to toggle publish status"
                      >
                        {inv.status}
                      </button>
                    </td>

                    {/* RSVP */}
                    <td className="py-4 px-4">
                      <Link
                        to={`/admin/invitations/${inv._id}/rsvps`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gold/15 text-brown font-medium hover:bg-gold/30 transition-colors"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-gold-antique" />
                        <span>{inv.rsvpCount} ({inv.confirmedGuests} guests)</span>
                      </Link>
                    </td>

                    {/* Public URL Slug */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono text-brown/70 bg-ivory px-2 py-0.5 rounded border border-gold/20 max-w-[140px] truncate">
                          /invite/{inv.slug}
                        </span>
                        <button
                          onClick={() => handleCopyUrl(inv.slug)}
                          className="p-1 hover:text-maroon text-gold-antique transition-colors"
                          title="Copy Public Link"
                        >
                          {copiedSlug === inv.slug ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/invite/${inv.slug}`}
                          target="_blank"
                          className="p-1.5 hover:bg-gold/20 rounded-lg text-brown/70 hover:text-maroon transition-colors"
                          title="Open Live Public Invitation"
                        >
                          <Eye className="w-4 h-4 text-gold-antique" />
                        </Link>

                        <Link
                          to={`/admin/invitations/${inv._id}/edit`}
                          className="p-1.5 hover:bg-gold/20 rounded-lg text-brown/70 hover:text-maroon transition-colors"
                          title="Edit Invitation"
                        >
                          <Edit3 className="w-4 h-4 text-maroon" />
                        </Link>

                        <button
                          onClick={() => handleDuplicate(inv._id)}
                          className="p-1.5 hover:bg-gold/20 rounded-lg text-brown/70 hover:text-maroon transition-colors"
                          title="Duplicate Invitation"
                        >
                          <CopyPlus className="w-4 h-4 text-brown/80" />
                        </button>

                        <button
                          onClick={() => setDeleteModalId(inv._id)}
                          className="p-1.5 hover:bg-red-50 rounded-lg text-red-500 hover:text-red-700 transition-colors"
                          title="Delete Invitation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Delete */}
      {deleteModalId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gold/40 text-center space-y-4">
            <h3 className="text-lg font-playfair font-bold text-maroon">
              Confirm Deletion
            </h3>
            <p className="text-xs font-poppins text-brown/80">
              Are you sure you want to permanently delete this royal wedding invitation and all of its associated RSVP records?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteModalId(null)}
                className="px-4 py-2 rounded-full text-xs font-cinzel font-semibold text-brown border border-gold/40 hover:bg-ivory"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteModalId)}
                className="px-4 py-2 rounded-full text-xs font-cinzel font-bold text-white bg-red-600 hover:bg-red-700 shadow-md"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
