import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { THEMES } from '../../utils/themes';
import { GANESH_SONGS } from '../../utils/songs';
import {
  Save,
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  Eye,
  Sparkles,
  Music,
  Check,
  Calendar,
  Clock,
  MapPin,
  Image as ImageIcon
} from 'lucide-react';

export default function InvitationEditor() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [weddingId, setWeddingId] = useState(id || null);
  const [activeTab, setActiveTab] = useState('couple');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Default initial invitation schema
  const [formData, setFormData] = useState({
    slug: '',
    status: 'draft',
    bride: {
      name: '',
      nickname: '',
      photo: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80',
      intro: '',
      father: '',
      mother: '',
      grandfather: '',
      grandmother: ''
    },
    groom: {
      name: '',
      nickname: '',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
      intro: '',
      father: '',
      mother: '',
      grandfather: '',
      grandmother: ''
    },
    weddingDetails: {
      date: '2026-12-12',
      time: '07:00 PM',
      muhurat: 'गोधूलि मुहूर्त (सायं ०६:४५ - ०७:३०)',
      pheraTime: 'रात्रि ११:१५ बजे',
      venueName: 'शाही विवाह मंडप एवं लॉन',
      venueAddress: 'हेरिटेज रोड, झील के पास',
      city: 'उदयपुर',
      state: 'राजस्थान',
      googleMapsUrl: '',
      contactNumber: '+91 98765 43210',
      whatsappNumber: '+91 98765 43210',
      invitationMessage: 'परमपिता परमेश्वर एवं विघ्नहर्ता श्री गणेश जी की असीम कृपा तथा पूज्यनीय बुजुर्गों के स्नेहाशीष से, हमारे प्रिय सुपुत्र एवं सुपुत्री के पावन विवाह के मंगल अवसर पर आप सपरिवार पधारने हेतु सादर आमंत्रित हैं।',
      familyBlessingMessage: 'आपका स्नेहमय आगमन एवं शुभाशीर्वाद हमारे इस पावन उत्सव की शोभा बढ़ाएगा।',
      ganeshVandana: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      tithi: 'मार्गशीर्ष शुक्ल पक्ष द्वितीया',
      nakshatra: 'रोहिणी नक्षत्र',
      religiousBlessing: 'मंगलम् भगवान विष्णुः, मंगलम् गरुडध्वजः।'
    },
    familyDetails: {
      brideFamily: {
        grandfather: '',
        grandmother: '',
        father: '',
        mother: '',
        others: []
      },
      groomFamily: {
        grandfather: '',
        grandmother: '',
        father: '',
        mother: '',
        others: []
      }
    },
    events: [],
    gallery: [],
    heroImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80',
    couplePhoto: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    themeSettings: {
      themeId: 'royal-maroon',
      language: 'hi',
      primaryColor: '#681C2D',
      secondaryColor: '#C5A15B',
      accentColor: '#FFF9EF',
      fontHeading: 'Cinzel',
      fontBody: 'Poppins',
      fontDecorative: 'Great Vibes',
      enableOpeningScreen: true,
      enableBackgroundMusic: true,
      enablePetalAnimation: true,
      musicUrl: '/audio/sukhkarta-dukhharta-aarti.mp3',
      playlist: GANESH_SONGS,
      openingTitle: 'Wedding Invitation',
      shloka: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      openingSubtitle: 'श्री गणेशाय नमः'
    }
  });

  // Load the dedicated wedding invitation
  useEffect(() => {
    async function loadData() {
      try {
        let targetId = id;
        if (!targetId) {
          const listRes = await fetch('/api/invitations', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const listData = await listRes.json();
          if (listRes.ok && listData.success && listData.invitations?.length > 0) {
            targetId = listData.invitations[0]._id;
          }
        }

        if (!targetId) {
          setLoading(false);
          return;
        }

        setWeddingId(targetId);
        const res = await fetch(`/api/invitations/${targetId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setFormData(data.invitation);
        } else {
          setErrorMessage(data.message || 'Failed to load wedding details');
        }
      } catch (err) {
        console.error('Error fetching wedding:', err);
        setErrorMessage('Server connection error');
      } finally {
        setLoading(false);
      }
    }

    if (token) loadData();
  }, [id, token]);

  // Handle nested object updates
  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Image Upload helper
  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const uploadFormData = new FormData();
    uploadFormData.append('image', file);

    try {
      const res = await fetch('/api/uploads/single', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: uploadFormData
      });
      const data = await res.json();
      if (res.ok && data.success) {
        callback(data.url);
      } else {
        alert(data.message || 'Image upload failed');
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload error');
    }
  };

  // Save / Submit
  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    setErrorMessage('');
    setSaveSuccess(false);

    try {
      const targetId = weddingId || formData._id;
      const endpoint = targetId ? `/api/invitations/${targetId}` : '/api/invitations';
      const method = targetId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        if (data.invitation?._id) {
          setWeddingId(data.invitation._id);
          setFormData(data.invitation);
        }
      } else {
        setErrorMessage(data.message || 'Failed to save wedding details');
      }
    } catch (err) {
      console.error('Save error:', err);
      setErrorMessage('Server connection error while saving');
    } finally {
      setSaving(false);
    }
  };

  // Events management helpers
  const handleAddEvent = () => {
    const newEvt = {
      id: 'evt_' + Date.now(),
      title: 'New Hindu Ceremony',
      subtitle: 'Auspicious Ritual',
      date: formData.weddingDetails?.date || '2026-12-12',
      time: '05:00 PM',
      venue: formData.weddingDetails?.venueName || 'Wedding Mandap',
      address: formData.weddingDetails?.venueAddress || '',
      dressCode: 'Traditional Indian Festive',
      description: 'Sacred blessings and joyous celebrations.',
      iconType: 'kalash',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      mapLink: '',
      order: (formData.events?.length || 0) + 1
    };

    setFormData(prev => ({
      ...prev,
      events: [...(prev.events || []), newEvt]
    }));
  };

  const handleUpdateEvent = (index, field, value) => {
    const updated = [...(formData.events || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData(prev => ({ ...prev, events: updated }));
  };

  const handleDeleteEvent = (index) => {
    const updated = formData.events.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, events: updated }));
  };

  const handleMoveEvent = (index, direction) => {
    const updated = [...formData.events];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= updated.length) return;
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    // update order
    updated.forEach((ev, i) => (ev.order = i + 1));
    setFormData(prev => ({ ...prev, events: updated }));
  };

  // Gallery management helpers
  const handleAddGalleryImage = (url) => {
    const newImage = {
      id: 'gal_' + Date.now(),
      url: url,
      caption: 'Engagement Celebration',
      category: 'Engagement'
    };
    setFormData(prev => ({
      ...prev,
      gallery: [...(prev.gallery || []), newImage]
    }));
  };

  const handleDeleteGalleryImage = (index) => {
    const updated = formData.gallery.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, gallery: updated }));
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-xs font-cinzel text-maroon">
        Loading Wedding Details...
      </div>
    );
  }

  const tabs = [
    { id: 'couple', label: '1. Couple & Families' },
    { id: 'wedding', label: '2. Auspicious Details & Muhurat' },
    { id: 'events', label: `3. Ceremonies (${formData.events?.length || 0})` },
    { id: 'venue', label: '4. Venue & Locations' },
    { id: 'theme', label: '5. Themes & Settings' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gold/30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin')}
            className="p-2 hover:bg-ivory rounded-xl text-brown/70 hover:text-maroon transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-playfair font-bold text-maroon">
              Edit Wedding: {formData.groom?.name || 'Groom'} &amp; {formData.bride?.name || 'Bride'}
            </h1>
            <p className="text-xs font-poppins text-brown/60">
              Dedicated Single-Wedding Website Editor
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/?preview=true"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-cinzel font-bold text-maroon hover:bg-gold/15 border border-gold/40 transition-colors"
          >
            <Eye className="w-4 h-4 text-gold-antique" />
            <span>Preview Live</span>
          </a>

          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-cinzel font-bold uppercase tracking-wider text-ivory bg-maroon hover:bg-maroon-dark transition-all shadow-md border border-gold/40"
          >
            {saving ? (
              <span>Saving...</span>
            ) : saveSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Saved Successfully!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-gold" />
                <span>Save Invitation</span>
              </>
            )}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-poppins">
          {errorMessage}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1.5 bg-white rounded-2xl border border-gold/25 shadow-sm scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-cinzel font-bold tracking-wider whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-maroon text-gold border border-gold/50 shadow-sm'
                : 'text-brown/70 hover:bg-ivory hover:text-maroon'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: COUPLE & FAMILIES */}
      {activeTab === 'couple' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* GROOM DETAILS */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-4">
            <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20 flex items-center justify-between">
              <span>Groom's Information</span>
              <span className="text-xs text-gold-antique uppercase">वर पक्ष</span>
            </h3>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Groom Full Name *
              </label>
              <input
                type="text"
                value={formData.groom?.name || ''}
                onChange={(e) => handleNestedChange('groom', 'name', e.target.value)}
                placeholder="e.g. Rahul Patel"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Nickname / Fondly Called
              </label>
              <input
                type="text"
                value={formData.groom?.nickname || ''}
                onChange={(e) => handleNestedChange('groom', 'nickname', e.target.value)}
                placeholder="e.g. Aman"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Groom Photograph (URL or Upload)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.groom?.photo || ''}
                  onChange={(e) => handleNestedChange('groom', 'photo', e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
                <label className="cursor-pointer px-3 py-2 bg-ivory hover:bg-gold/20 border border-gold/40 rounded-xl text-xs font-cinzel text-maroon flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e, (url) => handleNestedChange('groom', 'photo', url))}
                  />
                </label>
              </div>
              {formData.groom?.photo && (
                <div className="mt-3 p-3 rounded-xl bg-ivory/70 border border-gold/30 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-24 h-32 jharokha-frame border-2 border-gold overflow-hidden shrink-0 bg-white">
                    <img
                      src={formData.groom.photo}
                      alt="Groom Frame Preview"
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: `${formData.groom?.photoFrame?.x ?? 50}% ${formData.groom?.photoFrame?.y ?? 15}%`,
                        transform: `scale(${formData.groom?.photoFrame?.zoom ?? 1})`
                      }}
                    />
                  </div>
                  <div className="flex-1 w-full space-y-2 text-[11px] font-poppins">
                    <div className="flex items-center justify-between">
                      <span className="font-cinzel font-bold text-maroon">Adjust Face in Frame</span>
                      <div className="flex gap-1">
                        {[
                          { label: 'Face / Top', x: 50, y: 15 },
                          { label: 'Center', x: 50, y: 50 },
                          { label: 'Bottom', x: 50, y: 85 }
                        ].map(p => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => handleNestedChange('groom', 'photoFrame', { ...(formData.groom?.photoFrame || {}), x: p.x, y: p.y })}
                            className="px-2 py-0.5 rounded bg-white border border-gold/40 text-[10px] hover:bg-gold/20 text-maroon"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <label className="block">
                        <span>Left/Right ({formData.groom?.photoFrame?.x ?? 50}%)</span>
                        <input
                          type="range" min="0" max="100"
                          value={formData.groom?.photoFrame?.x ?? 50}
                          onChange={(e) => handleNestedChange('groom', 'photoFrame', { ...(formData.groom?.photoFrame || { y: 15, zoom: 1 }), x: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                      <label className="block">
                        <span>Up/Down ({formData.groom?.photoFrame?.y ?? 15}%)</span>
                        <input
                          type="range" min="0" max="100"
                          value={formData.groom?.photoFrame?.y ?? 15}
                          onChange={(e) => handleNestedChange('groom', 'photoFrame', { ...(formData.groom?.photoFrame || { x: 50, zoom: 1 }), y: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                      <label className="block">
                        <span>Zoom ({(formData.groom?.photoFrame?.zoom ?? 1).toFixed(1)}x)</span>
                        <input
                          type="range" min="1" max="1.8" step="0.05"
                          value={formData.groom?.photoFrame?.zoom ?? 1}
                          onChange={(e) => handleNestedChange('groom', 'photoFrame', { ...(formData.groom?.photoFrame || { x: 50, y: 15 }), zoom: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Father's Name
                </label>
                <input
                  type="text"
                  value={formData.groom?.father || ''}
                  onChange={(e) => handleNestedChange('groom', 'father', e.target.value)}
                  placeholder="Shri Rajesh Patel"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Mother's Name
                </label>
                <input
                  type="text"
                  value={formData.groom?.mother || ''}
                  onChange={(e) => handleNestedChange('groom', 'mother', e.target.value)}
                  placeholder="Smt. Geeta Patel"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Grandfather's Name
                </label>
                <input
                  type="text"
                  value={formData.groom?.grandfather || ''}
                  onChange={(e) => handleNestedChange('groom', 'grandfather', e.target.value)}
                  placeholder="Late Shri Hariprasad Patel"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Grandmother's Name
                </label>
                <input
                  type="text"
                  value={formData.groom?.grandmother || ''}
                  onChange={(e) => handleNestedChange('groom', 'grandmother', e.target.value)}
                  placeholder="Smt. Shanti Patel"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Short Biography / Introduction
              </label>
              <textarea
                rows="2"
                value={formData.groom?.intro || ''}
                onChange={(e) => handleNestedChange('groom', 'intro', e.target.value)}
                placeholder="Introduction about the groom..."
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins resize-none"
              />
            </div>
          </div>

          {/* BRIDE DETAILS */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-4">
            <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20 flex items-center justify-between">
              <span>Bride's Information</span>
              <span className="text-xs text-gold-antique uppercase">वधू पक्ष</span>
            </h3>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Bride Full Name *
              </label>
              <input
                type="text"
                value={formData.bride?.name || ''}
                onChange={(e) => handleNestedChange('bride', 'name', e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Nickname / Fondly Called
              </label>
              <input
                type="text"
                value={formData.bride?.nickname || ''}
                onChange={(e) => handleNestedChange('bride', 'nickname', e.target.value)}
                placeholder="e.g. Pihu"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Bride Photograph (URL or Upload)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.bride?.photo || ''}
                  onChange={(e) => handleNestedChange('bride', 'photo', e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
                <label className="cursor-pointer px-3 py-2 bg-ivory hover:bg-gold/20 border border-gold/40 rounded-xl text-xs font-cinzel text-maroon flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e, (url) => handleNestedChange('bride', 'photo', url))}
                  />
                </label>
              </div>
              {formData.bride?.photo && (
                <div className="mt-3 p-3 rounded-xl bg-ivory/70 border border-gold/30 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-24 h-32 jharokha-frame border-2 border-gold overflow-hidden shrink-0 bg-white">
                    <img
                      src={formData.bride.photo}
                      alt="Bride Frame Preview"
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: `${formData.bride?.photoFrame?.x ?? 50}% ${formData.bride?.photoFrame?.y ?? 15}%`,
                        transform: `scale(${formData.bride?.photoFrame?.zoom ?? 1})`
                      }}
                    />
                  </div>
                  <div className="flex-1 w-full space-y-2 text-[11px] font-poppins">
                    <div className="flex items-center justify-between">
                      <span className="font-cinzel font-bold text-maroon">Adjust Face in Frame</span>
                      <div className="flex gap-1">
                        {[
                          { label: 'Face / Top', x: 50, y: 15 },
                          { label: 'Center', x: 50, y: 50 },
                          { label: 'Bottom', x: 50, y: 85 }
                        ].map(p => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => handleNestedChange('bride', 'photoFrame', { ...(formData.bride?.photoFrame || {}), x: p.x, y: p.y })}
                            className="px-2 py-0.5 rounded bg-white border border-gold/40 text-[10px] hover:bg-gold/20 text-maroon"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <label className="block">
                        <span>Left/Right ({formData.bride?.photoFrame?.x ?? 50}%)</span>
                        <input
                          type="range" min="0" max="100"
                          value={formData.bride?.photoFrame?.x ?? 50}
                          onChange={(e) => handleNestedChange('bride', 'photoFrame', { ...(formData.bride?.photoFrame || { y: 15, zoom: 1 }), x: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                      <label className="block">
                        <span>Up/Down ({formData.bride?.photoFrame?.y ?? 15}%)</span>
                        <input
                          type="range" min="0" max="100"
                          value={formData.bride?.photoFrame?.y ?? 15}
                          onChange={(e) => handleNestedChange('bride', 'photoFrame', { ...(formData.bride?.photoFrame || { x: 50, zoom: 1 }), y: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                      <label className="block">
                        <span>Zoom ({(formData.bride?.photoFrame?.zoom ?? 1).toFixed(1)}x)</span>
                        <input
                          type="range" min="1" max="1.8" step="0.05"
                          value={formData.bride?.photoFrame?.zoom ?? 1}
                          onChange={(e) => handleNestedChange('bride', 'photoFrame', { ...(formData.bride?.photoFrame || { x: 50, y: 15 }), zoom: Number(e.target.value) })}
                          className="w-full accent-maroon"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Father's Name
                </label>
                <input
                  type="text"
                  value={formData.bride?.father || ''}
                  onChange={(e) => handleNestedChange('bride', 'father', e.target.value)}
                  placeholder="Shri Ramesh Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Mother's Name
                </label>
                <input
                  type="text"
                  value={formData.bride?.mother || ''}
                  onChange={(e) => handleNestedChange('bride', 'mother', e.target.value)}
                  placeholder="Smt. Sunita Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Grandfather's Name
                </label>
                <input
                  type="text"
                  value={formData.bride?.grandfather || ''}
                  onChange={(e) => handleNestedChange('bride', 'grandfather', e.target.value)}
                  placeholder="Late Shri Dinanath Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                  Grandmother's Name
                </label>
                <input
                  type="text"
                  value={formData.bride?.grandmother || ''}
                  onChange={(e) => handleNestedChange('bride', 'grandmother', e.target.value)}
                  placeholder="Smt. Kamla Devi Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Short Biography / Introduction
              </label>
              <textarea
                rows="2"
                value={formData.bride?.intro || ''}
                onChange={(e) => handleNestedChange('bride', 'intro', e.target.value)}
                placeholder="Introduction about the bride..."
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins resize-none"
              />
            </div>
          </div>

          {/* HERO COUPLE PHOTO & FRAME POSITIONER */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-4">
            <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20">
              Couple Hero Photograph &amp; Face Framing
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.couplePhoto || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, couplePhoto: e.target.value }))}
                placeholder="https://..."
                className="flex-1 px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
              <label className="cursor-pointer px-4 py-2 bg-ivory hover:bg-gold/20 border border-gold/40 rounded-xl text-xs font-cinzel text-maroon flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Couple Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleImageUpload(e, (url) => setFormData(prev => ({ ...prev, couplePhoto: url })))}
                />
              </label>
            </div>
            {formData.couplePhoto && (
              <div className="p-3 rounded-xl bg-ivory/70 border border-gold/30 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-40 aspect-[16/10] rounded-xl border-2 border-gold overflow-hidden shrink-0 bg-white">
                  <img
                    src={formData.couplePhoto}
                    alt="Couple Frame Preview"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: `${formData.couplePhotoFrame?.x ?? 50}% ${formData.couplePhotoFrame?.y ?? 20}%`,
                      transform: `scale(${formData.couplePhotoFrame?.zoom ?? 1})`
                    }}
                  />
                </div>
                <div className="flex-1 w-full space-y-2 text-[11px] font-poppins">
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel font-bold text-maroon">Adjust Couple Faces in Hero Frame</span>
                    <div className="flex gap-1">
                      {[
                        { label: 'Face / Top', x: 50, y: 15 },
                        { label: 'Center', x: 50, y: 50 },
                        { label: 'Bottom', x: 50, y: 85 }
                      ].map(p => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, couplePhotoFrame: { ...(prev.couplePhotoFrame || { zoom: 1 }), x: p.x, y: p.y } }))}
                          className="px-2 py-0.5 rounded bg-white border border-gold/40 text-[10px] hover:bg-gold/20 text-maroon"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="block">
                      <span>Left/Right ({formData.couplePhotoFrame?.x ?? 50}%)</span>
                      <input
                        type="range" min="0" max="100"
                        value={formData.couplePhotoFrame?.x ?? 50}
                        onChange={(e) => setFormData(prev => ({ ...prev, couplePhotoFrame: { ...(prev.couplePhotoFrame || { y: 20, zoom: 1 }), x: Number(e.target.value) } }))}
                        className="w-full accent-maroon"
                      />
                    </label>
                    <label className="block">
                      <span>Up/Down ({formData.couplePhotoFrame?.y ?? 20}%)</span>
                      <input
                        type="range" min="0" max="100"
                        value={formData.couplePhotoFrame?.y ?? 20}
                        onChange={(e) => setFormData(prev => ({ ...prev, couplePhotoFrame: { ...(prev.couplePhotoFrame || { x: 50, zoom: 1 }), y: Number(e.target.value) } }))}
                        className="w-full accent-maroon"
                      />
                    </label>
                    <label className="block">
                      <span>Zoom ({(formData.couplePhotoFrame?.zoom ?? 1).toFixed(1)}x)</span>
                      <input
                        type="range" min="1" max="1.8" step="0.05"
                        value={formData.couplePhotoFrame?.zoom ?? 1}
                        onChange={(e) => setFormData(prev => ({ ...prev, couplePhotoFrame: { ...(prev.couplePhotoFrame || { x: 50, y: 20 }), zoom: Number(e.target.value) } }))}
                        className="w-full accent-maroon"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: AUSPICIOUS DETAILS & MUHURAT */}
      {activeTab === 'wedding' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-6">
          <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20">
            Auspicious Wedding Timings & Vedic Alignments
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Wedding Date *
              </label>
              <input
                type="date"
                value={formData.weddingDetails?.date || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'date', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Ceremony / Reception Time *
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.time || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'time', e.target.value)}
                placeholder="e.g. 07:00 PM"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Shubh Muhurat
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.muhurat || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'muhurat', e.target.value)}
                placeholder="e.g. Goradhuli Muhurat (06:45 PM - 07:30 PM)"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Saat Phere Time
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.pheraTime || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'pheraTime', e.target.value)}
                placeholder="e.g. 11:15 PM"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Tithi (Vedic Calendar)
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.tithi || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'tithi', e.target.value)}
                placeholder="e.g. Shukla Paksha Dwitiya"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Nakshatra
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.nakshatra || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'nakshatra', e.target.value)}
                placeholder="e.g. Rohini Nakshatra"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Vedic Blessing / Shloka
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.religiousBlessing || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'religiousBlessing', e.target.value)}
                placeholder="मंगलम् भगवान विष्णुः..."
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
              Custom Wedding Invitation Message
            </label>
            <textarea
              rows="3"
              value={formData.weddingDetails?.invitationMessage || ''}
              onChange={(e) => handleNestedChange('weddingDetails', 'invitationMessage', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
            />
          </div>

          <div>
            <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
              Family Blessing Message (Elder's Note)
            </label>
            <input
              type="text"
              value={formData.weddingDetails?.familyBlessingMessage || ''}
              onChange={(e) => handleNestedChange('weddingDetails', 'familyBlessingMessage', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
            />
          </div>
        </div>
      )}

      {/* TAB 3: FUNCTIONS & CEREMONIES */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white p-5 rounded-2xl shadow-sm border border-gold/30">
            <div>
              <h3 className="text-base font-cinzel font-bold text-maroon">
                Hindu Wedding Functions & Ceremonies
              </h3>
              <p className="text-xs font-poppins text-brown/60">
                Add custom rituals, reorder them, set dress codes and venue maps
              </p>
            </div>
            <button
              onClick={handleAddEvent}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark transition-colors border border-gold/40 shadow-sm"
            >
              <Plus className="w-4 h-4 text-gold" />
              <span>Add Ceremony</span>
            </button>
          </div>

          <div className="space-y-4">
            {formData.events?.map((evt, idx) => (
              <div
                key={evt.id || idx}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gold/30 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-gold/20">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-maroon text-gold text-xs font-cinzel font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={evt.title}
                      onChange={(e) => handleUpdateEvent(idx, 'title', e.target.value)}
                      placeholder="Ceremony Title (e.g. Haldi Ceremony)"
                      className="font-playfair font-bold text-base text-maroon border-b border-gold/30 px-1 py-0.5 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleMoveEvent(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 text-brown/60 hover:text-maroon disabled:opacity-30"
                      title="Move Up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMoveEvent(idx, 1)}
                      disabled={idx === formData.events.length - 1}
                      className="p-1 text-brown/60 hover:text-maroon disabled:opacity-30"
                      title="Move Down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(idx)}
                      className="p-1 text-red-500 hover:text-red-700 ml-2"
                      title="Delete Ceremony"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      value={evt.date}
                      onChange={(e) => handleUpdateEvent(idx, 'date', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Time
                    </label>
                    <input
                      type="text"
                      value={evt.time}
                      onChange={(e) => handleUpdateEvent(idx, 'time', e.target.value)}
                      placeholder="e.g. 10:00 AM"
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Ritual Icon Type
                    </label>
                    <select
                      value={evt.iconType || 'lotus'}
                      onChange={(e) => handleUpdateEvent(idx, 'iconType', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins bg-white"
                    >
                      <option value="ganesha">Ganesha (Ganesh Puja / Sthapana)</option>
                      <option value="kalash">Kalash (Haldi / Mangalasnanam)</option>
                      <option value="fire">Sacred Agni (Pheras / Varmala)</option>
                      <option value="diya">Diya (Vidaai / Aarti)</option>
                      <option value="lotus">Lotus (Reception / Sangeet)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Dress Code / Attire
                    </label>
                    <input
                      type="text"
                      value={evt.dressCode || ''}
                      onChange={(e) => handleUpdateEvent(idx, 'dressCode', e.target.value)}
                      placeholder="e.g. Yellow Traditional"
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Venue Name
                    </label>
                    <input
                      type="text"
                      value={evt.venue || ''}
                      onChange={(e) => handleUpdateEvent(idx, 'venue', e.target.value)}
                      placeholder="e.g. Courtyard Mandap"
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                      Google Maps Redirect URL (for Grand Party)
                    </label>
                    <input
                      type="text"
                      value={evt.mapLink || ''}
                      onChange={(e) => handleUpdateEvent(idx, 'mapLink', e.target.value)}
                      placeholder="https://maps.google.com/?q=..."
                      className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-cinzel text-brown/80 mb-1">
                    Ceremony Description
                  </label>
                  <textarea
                    rows="2"
                    value={evt.description || ''}
                    onChange={(e) => handleUpdateEvent(idx, 'description', e.target.value)}
                    placeholder="Short description of the spiritual significance and celebration..."
                    className="w-full px-3 py-1.5 rounded-lg border border-gold/30 text-xs font-poppins resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: VENUE & LOCATIONS */}
      {activeTab === 'venue' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-4">
          <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20">
            Wedding Venue & Location Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Venue Name *
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.venueName || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'venueName', e.target.value)}
                placeholder="The Leela Palace"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                City & State
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={formData.weddingDetails?.city || ''}
                  onChange={(e) => handleNestedChange('weddingDetails', 'city', e.target.value)}
                  placeholder="Udaipur"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
                <input
                  type="text"
                  value={formData.weddingDetails?.state || ''}
                  onChange={(e) => handleNestedChange('weddingDetails', 'state', e.target.value)}
                  placeholder="Rajasthan"
                  className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
              Full Venue Address
            </label>
            <input
              type="text"
              value={formData.weddingDetails?.venueAddress || ''}
              onChange={(e) => handleNestedChange('weddingDetails', 'venueAddress', e.target.value)}
              placeholder="Lake Pichola Heritage Boulevard, Ambavgarh"
              className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Google Maps Link
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.googleMapsUrl || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'googleMapsUrl', e.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Contact Phone Number
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.contactNumber || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'contactNumber', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                WhatsApp Contact Number
              </label>
              <input
                type="text"
                value={formData.weddingDetails?.whatsappNumber || ''}
                onChange={(e) => handleNestedChange('weddingDetails', 'whatsappNumber', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>
          </div>

          {/* Family Contact List Manager */}
          <div className="border-t border-gold/20 pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-cinzel font-bold text-maroon">
                  Family Contact List
                </h4>
                <p className="text-[11px] font-poppins text-brown/60">
                  Add family members whom guests can call or message on WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const currentContacts = formData.weddingDetails?.contacts || [];
                  handleNestedChange('weddingDetails', 'contacts', [
                    ...currentContacts,
                    { name: '', relation: '', phone: '' }
                  ]);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark"
              >
                <Plus className="w-3.5 h-3.5 text-gold" />
                <span>Add Contact</span>
              </button>
            </div>

            <div className="space-y-3">
              {(formData.weddingDetails?.contacts || []).map((c, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-ivory/50 p-3 rounded-xl border border-gold/25">
                  <input
                    type="text"
                    value={c.name || ''}
                    onChange={(e) => {
                      const updated = [...(formData.weddingDetails?.contacts || [])];
                      updated[idx] = { ...updated[idx], name: e.target.value };
                      handleNestedChange('weddingDetails', 'contacts', updated);
                    }}
                    placeholder="Contact Name (e.g. श्री राजेश पटेल)"
                    className="sm:col-span-4 px-3 py-2 rounded-lg border border-gold/30 text-xs font-poppins bg-white"
                  />
                  <input
                    type="text"
                    value={c.relation || ''}
                    onChange={(e) => {
                      const updated = [...(formData.weddingDetails?.contacts || [])];
                      updated[idx] = { ...updated[idx], relation: e.target.value };
                      handleNestedChange('weddingDetails', 'contacts', updated);
                    }}
                    placeholder="Relation (e.g. Father / Brother)"
                    className="sm:col-span-4 px-3 py-2 rounded-lg border border-gold/30 text-xs font-poppins bg-white"
                  />
                  <input
                    type="text"
                    value={c.phone || ''}
                    onChange={(e) => {
                      const updated = [...(formData.weddingDetails?.contacts || [])];
                      updated[idx] = { ...updated[idx], phone: e.target.value };
                      handleNestedChange('weddingDetails', 'contacts', updated);
                    }}
                    placeholder="+91 98765 43210"
                    className="sm:col-span-3 px-3 py-2 rounded-lg border border-gold/30 text-xs font-poppins bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = (formData.weddingDetails?.contacts || []).filter((_, i) => i !== idx);
                      handleNestedChange('weddingDetails', 'contacts', updated);
                    }}
                    className="sm:col-span-1 p-2 text-red-500 hover:text-red-700 justify-self-center"
                    title="Remove Contact"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: THEMES & SETTINGS */}
      {activeTab === 'theme' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gold/30 space-y-8">
          <div>
            <h3 className="text-base font-cinzel font-bold text-maroon pb-2 border-b border-gold/20">
              Ready-Made Royal Hindu Themes
            </h3>
            <p className="text-xs font-poppins text-brown/60 mt-1">
              Select one of the authentic Hindu royal presets
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {Object.values(THEMES).map((th) => (
                <div
                  key={th.id}
                  onClick={() => {
                    setFormData(prev => ({
                      ...prev,
                      themeSettings: {
                        ...prev.themeSettings,
                        themeId: th.id,
                        primaryColor: th.primary,
                        secondaryColor: th.secondary,
                        accentColor: th.accent
                      }
                    }));
                  }}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    formData.themeSettings?.themeId === th.id
                      ? 'border-gold shadow-royal scale-[1.02]'
                      : 'border-gold/25 hover:border-gold/60'
                  }`}
                  style={{ backgroundColor: th.bg }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-4 h-4 rounded-full border border-white/50"
                      style={{ backgroundColor: th.primary }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-white/50"
                      style={{ backgroundColor: th.secondary }}
                    />
                    <span className="text-xs font-cinzel font-bold text-maroon ml-auto">
                      {formData.themeSettings?.themeId === th.id && '✓ Active'}
                    </span>
                  </div>
                  <h4 className="font-playfair font-bold text-sm text-maroon" style={{ color: th.primary }}>
                    {th.name}
                  </h4>
                  <p className="text-[11px] font-poppins text-brown/70 mt-1">
                    {th.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Toggles */}
          <div className="border-t border-gold/20 pt-6 space-y-4">
            <h4 className="text-sm font-cinzel font-bold text-maroon">
              Invitation Experience Controls
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex items-center gap-3 p-4 rounded-xl border border-gold/30 bg-ivory/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.themeSettings?.enableOpeningScreen !== false}
                  onChange={(e) => handleNestedChange('themeSettings', 'enableOpeningScreen', e.target.checked)}
                  className="rounded text-maroon focus:ring-gold"
                />
                <div>
                  <span className="text-xs font-cinzel font-bold block text-maroon">
                    Opening Envelope Animation
                  </span>
                  <span className="text-[10px] text-brown/60">
                    Animated traditional royal opening card
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 rounded-xl border border-gold/30 bg-ivory/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.themeSettings?.enablePetalAnimation !== false}
                  onChange={(e) => handleNestedChange('themeSettings', 'enablePetalAnimation', e.target.checked)}
                  className="rounded text-maroon focus:ring-gold"
                />
                <div>
                  <span className="text-xs font-cinzel font-bold block text-maroon">
                    Flower Petals Shower
                  </span>
                  <span className="text-[10px] text-brown/60">
                    Falling rose & marigold petals
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 rounded-xl border border-gold/30 bg-ivory/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.themeSettings?.enableBackgroundMusic !== false}
                  onChange={(e) => handleNestedChange('themeSettings', 'enableBackgroundMusic', e.target.checked)}
                  className="rounded text-maroon focus:ring-gold"
                />
                <div>
                  <span className="text-xs font-cinzel font-bold block text-maroon">
                    Shree Ganesh Ji Bhakti Songs
                  </span>
                  <span className="text-[10px] text-brown/60">
                    Devotional Ganesh Vandana & bhajan playlist
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Shree Ganesh Ji Song Selector & Language */}
          <div className="border-t border-gold/20 pt-6 space-y-4">
            <h4 className="text-sm font-cinzel font-bold text-maroon flex items-center gap-2">
              <Music className="w-4 h-4 text-vermilion" />
              <span>Shree Ganesh Ji Primary Song & Language</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {GANESH_SONGS.map((song) => {
                const isSelected = formData.themeSettings?.musicUrl === song.url;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => handleNestedChange('themeSettings', 'musicUrl', song.url)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-maroon text-gold border-gold shadow-sm'
                        : 'bg-ivory/50 text-brown border-gold/30 hover:bg-gold/15'
                    }`}
                  >
                    <p className="text-xs font-bold">{song.title}</p>
                    <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-ivory/80' : 'text-brown/60'}`}>
                      {song.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Music URL & Language settings */}
          <div className="border-t border-gold/20 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Default Invitation Language
              </label>
              <select
                value={formData.themeSettings?.language || 'hi'}
                onChange={(e) => handleNestedChange('themeSettings', 'language', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins bg-white"
              >
                <option value="hi">हिंदी (Hindi + English Headlines)</option>
                <option value="en">English</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-cinzel font-semibold text-brown mb-1">
                Primary Music Audio URL (MP3)
              </label>
              <input
                type="text"
                value={formData.themeSettings?.musicUrl || ''}
                onChange={(e) => handleNestedChange('themeSettings', 'musicUrl', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gold/30 text-xs font-poppins"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
