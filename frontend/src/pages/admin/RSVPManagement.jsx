import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Download,
  Search,
  Filter,
  Trash2,
  UserCheck,
  CheckCircle,
  HelpCircle,
  XCircle,
  MessageSquare
} from 'lucide-react';

export default function RSVPManagement() {
  const { token } = useAuth();
  const [invitations, setInvitations] = useState([]);
  const [selectedInvId, setSelectedInvId] = useState('');
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Load all invitations to select from
  useEffect(() => {
    async function loadInvitations() {
      try {
        const res = await fetch('/api/invitations', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.success && data.invitations.length > 0) {
          setInvitations(data.invitations);
          setSelectedInvId(data.invitations[0]._id);
        }
      } catch (err) {
        console.error('Failed to load invitations:', err);
      }
    }
    if (token) loadInvitations();
  }, [token]);

  // Load RSVPs for selected invitation
  const fetchRsvps = async () => {
    if (!selectedInvId) return;
    try {
      setLoading(true);
      const query = new URLSearchParams();
      if (statusFilter !== 'all') query.append('status', statusFilter);
      if (search) query.append('search', search);

      const res = await fetch(`/api/invitations/${selectedInvId}/rsvps?${query.toString()}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRsvps(data.rsvps);
      }
    } catch (err) {
      console.error('Failed to fetch RSVPs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && selectedInvId) {
      fetchRsvps();
    }
  }, [token, selectedInvId, statusFilter, search]);

  // Delete an RSVP
  const handleDeleteRsvp = async (rsvpId) => {
    if (!window.confirm('Are you sure you want to delete this RSVP response?')) return;
    try {
      const res = await fetch(`/api/rsvps/${rsvpId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRsvps(prev => prev.filter(r => (r._id !== rsvpId && r.id !== rsvpId)));
      }
    } catch (err) {
      console.error('Failed to delete RSVP:', err);
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (!selectedInvId) return;
    window.open(`/api/invitations/${selectedInvId}/rsvps/export?token=${token}`, '_blank');
  };

  const totalConfirmed = rsvps
    .filter(r => r.attendingStatus === 'yes')
    .reduce((sum, r) => sum + (parseInt(r.attendeesCount) || 1), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header and Invitation Selection */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gold/30">
        <div>
          <h1 className="text-xl font-playfair font-bold text-maroon">
            Guest RSVP Confirmations
          </h1>
          <p className="text-xs font-poppins text-brown/60">
            Real-time guest tracking and attendee calculations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Select Wedding Invitation */}
          <select
            value={selectedInvId}
            onChange={(e) => setSelectedInvId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gold/30 bg-ivory text-xs font-cinzel font-semibold text-maroon"
          >
            {invitations.map((inv) => (
              <option key={inv._id} value={inv._id}>
                {inv.groomName} & {inv.brideName}
              </option>
            ))}
          </select>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark transition-all border border-gold/40 shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-gold" />
            <span>Export CSV / Excel</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gold/30 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-cinzel text-brown/60 uppercase">Total Responses</span>
            <p className="text-2xl font-playfair font-bold text-maroon">{rsvps.length}</p>
          </div>
          <UserCheck className="w-8 h-8 text-gold-antique" />
        </div>

        <div className="bg-white p-4 rounded-xl border border-gold/30 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-cinzel text-brown/60 uppercase">Confirmed Guests</span>
            <p className="text-2xl font-playfair font-bold text-emerald-600">{totalConfirmed}</p>
          </div>
          <CheckCircle className="w-8 h-8 text-emerald-500" />
        </div>

        <div className="bg-white p-4 rounded-xl border border-gold/30 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-cinzel text-brown/60 uppercase">Tentative / Maybe</span>
            <p className="text-2xl font-playfair font-bold text-amber-600">
              {rsvps.filter(r => r.attendingStatus === 'maybe').length}
            </p>
          </div>
          <HelpCircle className="w-8 h-8 text-amber-500" />
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-4 rounded-xl border border-gold/25 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gold-antique absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest name, phone or message..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gold/30 text-xs font-poppins"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gold-antique" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gold/30 text-xs font-cinzel bg-ivory text-brown w-full sm:w-auto"
          >
            <option value="all">All Statuses</option>
            <option value="yes">Attending (Yes)</option>
            <option value="maybe">Tentative (Maybe)</option>
            <option value="no">Declined (No)</option>
          </select>
        </div>
      </div>

      {/* RSVPs Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gold/30 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs font-cinzel text-maroon">
            Loading RSVPs...
          </div>
        ) : rsvps.length === 0 ? (
          <div className="py-12 text-center text-xs font-poppins text-brown/50">
            No RSVP responses match the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ivory/60 border-b border-gold/20 text-[11px] font-cinzel font-bold text-brown uppercase tracking-wider">
                  <th className="py-3 px-4">Guest Name</th>
                  <th className="py-3 px-4">Phone Number</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Attendees</th>
                  <th className="py-3 px-4">Personal Message</th>
                  <th className="py-3 px-4">Submitted Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15 text-xs font-poppins">
                {rsvps.map((rsvp) => (
                  <tr key={rsvp._id || rsvp.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-brown">
                      {rsvp.guestName}
                    </td>

                    <td className="py-3 px-4 text-brown/80 font-mono">
                      {rsvp.phoneNumber}
                    </td>

                    <td className="py-3 px-4">
                      {rsvp.attendingStatus === 'yes' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-cinzel font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <CheckCircle className="w-3 h-3" /> Yes
                        </span>
                      )}
                      {rsvp.attendingStatus === 'maybe' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-cinzel font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                          <HelpCircle className="w-3 h-3" /> Maybe
                        </span>
                      )}
                      {rsvp.attendingStatus === 'no' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-cinzel font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200">
                          <XCircle className="w-3 h-3" /> No
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 font-medium">
                      {rsvp.attendingStatus === 'no' ? '0' : rsvp.attendeesCount}
                    </td>

                    <td className="py-3 px-4 text-brown/70 max-w-xs truncate" title={rsvp.message}>
                      {rsvp.message ? (
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3 text-gold-antique shrink-0" />
                          <span>{rsvp.message}</span>
                        </span>
                      ) : (
                        <span className="text-brown/30 italic">None</span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-brown/60 text-[11px] whitespace-nowrap">
                      {new Date(rsvp.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDeleteRsvp(rsvp._id || rsvp.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete RSVP"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
