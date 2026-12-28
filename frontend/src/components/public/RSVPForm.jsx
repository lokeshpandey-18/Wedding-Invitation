import React, { useState } from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import { Send, CheckCircle2, User, Phone, Users, MessageSquare } from 'lucide-react';

export default function RSVPForm({ invitation, theme, t }) {
  const [formData, setFormData] = useState({
    guestName: '',
    phoneNumber: '',
    attendeesCount: 2,
    attendingStatus: 'yes',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.guestName.trim()) {
      setErrorMessage(t.errNameRequired);
      return;
    }
    if (!formData.phoneNumber.trim()) {
      setErrorMessage(t.errPhoneRequired);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/public/invite/${invitation.slug}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.message || t.errServer);
      }
    } catch (err) {
      console.error('RSVP submission error:', err);
      setErrorMessage(t.errServer);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp-section" className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            {t.yourPresence}
          </span>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.rsvpTitle}
          </h2>
          <p className="text-xs sm:text-sm font-poppins text-brown/75 max-w-md mx-auto mt-2">
            {t.rsvpSubtitle}
          </p>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        <div className="bg-white/95 rounded-3xl p-6 sm:p-10 shadow-royal border-2 border-gold/40 relative">
          {submitted ? (
            <div className="text-center py-10 px-4 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
                {t.rsvpSuccessTitle}
              </h3>
              <p className="text-sm font-poppins text-brown max-w-md mx-auto">
                {t.rsvpSuccessDesc}
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    guestName: '',
                    phoneNumber: '',
                    attendeesCount: 2,
                    attendingStatus: 'yes',
                    message: ''
                  });
                }}
                className="mt-4 px-6 py-2 rounded-full text-xs font-poppins font-bold text-maroon border border-gold hover:bg-gold/10 transition-colors"
              >
                {t.rsvpAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-poppins text-center">
                  {errorMessage}
                </div>
              )}

              <div>
                <label className="block text-xs font-poppins font-bold text-brown mb-1.5">
                  {t.guestNameLabel} <span className="text-vermilion">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gold-antique absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="guestName"
                    value={formData.guestName}
                    onChange={handleChange}
                    placeholder={t.guestNamePlaceholder}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold/30 bg-ivory/40 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-poppins font-bold text-brown mb-1.5">
                  {t.phoneLabel} <span className="text-vermilion">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gold-antique absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder={t.phonePlaceholder}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold/30 bg-ivory/40 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-poppins font-bold text-brown mb-2">
                  {t.attendingQuestion} <span className="text-vermilion">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { value: 'yes', label: t.attendYes },
                    { value: 'maybe', label: t.attendMaybe },
                    { value: 'no', label: t.attendNo }
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border cursor-pointer text-center transition-all ${
                        formData.attendingStatus === opt.value
                          ? 'bg-maroon text-gold border-gold font-semibold shadow-md'
                          : 'bg-ivory/60 text-brown/80 border-gold/30 hover:bg-gold/10'
                      }`}
                      style={formData.attendingStatus === opt.value ? { backgroundColor: theme.primary, borderColor: theme.secondary } : {}}
                    >
                      <input
                        type="radio"
                        name="attendingStatus"
                        value={opt.value}
                        checked={formData.attendingStatus === opt.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span className="text-xs font-poppins leading-snug">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.attendingStatus !== 'no' && (
                <div>
                  <label className="block text-xs font-poppins font-bold text-brown mb-1.5">
                    {t.guestsCountLabel}
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-gold-antique absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      name="attendeesCount"
                      value={formData.attendeesCount}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold/30 bg-ivory/40 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? t.guestSingle : t.guestPlural}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-poppins font-bold text-brown mb-1.5">
                  {t.blessingMsgLabel}
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-gold-antique absolute left-3.5 top-3.5" />
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.blessingMsgPlaceholder}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold/30 bg-ivory/40 text-brown font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full text-sm sm:text-base font-poppins font-bold tracking-wider text-ivory transition-all duration-300 hover:shadow-gold-glow flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary} 0%, #42121F 100%)`,
                  border: `1.5px solid ${theme.secondary}`
                }}
              >
                {loading ? (
                  <span>{t.submittingRsvp}</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-gold" />
                    <span>{t.submitRsvpBtn}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
