import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Download,
  Search,
  Filter,
  Trash2,
  MessageSquareHeart,
  Heart
} from 'lucide-react';

export default function BlessingsManagement() {
  const { token } = useAuth();
  const [blessings, setBlessings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tagFilter, setTagFilter] = useState('all');

  const fetchBlessings = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams();
      if (tagFilter !== 'all') query.append('tag', tagFilter);
      if (search) query.append('search', search);

      const res = await fetch(`/api/blessings?${query.toString()}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBlessings(data.blessings);
      }
    } catch (err) {
      console.error('Failed to fetch blessings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchBlessings();
  }, [token, tagFilter, search]);

  const handleDelete = async (blessingId) => {
    if (!window.confirm('Are you sure you want to delete this blessing?')) return;
    try {
      const res = await fetch(`/api/blessings/${blessingId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBlessings(prev => prev.filter(b => b._id !== blessingId && b.id !== blessingId));
      }
    } catch (err) {
      console.error('Failed to delete blessing:', err);
    }
  };

  const handleExportCSV = async () => {
    try {
      const res = await fetch('/api/blessings/export', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Online_Blessings_${Date.now()}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('CSV export failed:', err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gold/30">
        <div>
          <h1 className="text-xl font-playfair font-bold text-maroon">
            Online Blessings &amp; Ashirwad Wall
          </h1>
          <p className="text-xs font-poppins text-brown/60">
            Manage heartfelt online blessings received for the wedding
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark transition-all border border-gold/40 shadow-sm"
        >
          <Download className="w-3.5 h-3.5 text-gold" />
          <span>Export Blessings CSV</span>
        </button>
      </div>

      {/* Total Blessings Card */}
      <div className="bg-white p-4 rounded-xl border border-gold/30 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[11px] font-cinzel text-brown/60 uppercase">Total Online Blessings Received</span>
          <p className="text-2xl font-playfair font-bold text-maroon">{blessings.length}</p>
        </div>
        <MessageSquareHeart className="w-8 h-8 text-vermilion" />
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white p-4 rounded-xl border border-gold/25 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gold-antique absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest name, city, or blessing message..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gold/30 text-xs font-poppins"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gold-antique" />
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gold/30 text-xs font-poppins bg-ivory text-brown w-full sm:w-auto"
          >
            <option value="all">All Wishes</option>
            <option value="सदा सुखी भवः">सदा सुखी भवः</option>
            <option value="अखंड सौभाग्यवती भवः">अखंड सौभाग्यवती भवः</option>
            <option value="शुभ विवाह बधाई">शुभ विवाह बधाई</option>
            <option value="श्री गणेश कृपा सदैव बनी रहे">श्री गणेश कृपा सदैव बनी रहे</option>
          </select>
        </div>
      </div>

      {/* Blessings Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gold/30 overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs font-cinzel text-maroon">
            Loading Online Blessings...
          </div>
        ) : blessings.length === 0 ? (
          <div className="py-12 text-center text-xs font-poppins text-brown/50">
            No blessings found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ivory/60 border-b border-gold/20 text-[11px] font-cinzel font-bold text-brown uppercase tracking-wider">
                  <th className="py-3 px-4">Sender Name</th>
                  <th className="py-3 px-4">City / Relation</th>
                  <th className="py-3 px-4">Blessing Wish</th>
                  <th className="py-3 px-4">Blessing Message</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15 text-xs font-poppins">
                {blessings.map((b) => (
                  <tr key={b._id || b.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-brown">{b.guestName}</td>
                    <td className="py-3 px-4 text-brown/75">{b.relationOrCity || '—'}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gold/15 text-maroon border border-gold/40">
                        <Heart className="w-3 h-3 text-vermilion fill-vermilion" />
                        {b.blessingTag}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-brown/85 max-w-md">{b.message}</td>
                    <td className="py-3 px-4 text-brown/60 text-[11px] whitespace-nowrap">
                      {new Date(b.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDelete(b._id || b.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Blessing"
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
