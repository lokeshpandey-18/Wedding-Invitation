import React, { useState } from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const ALLOWED_CATEGORIES = ['Engagement', 'Bride', 'Groom'];

export default function WeddingGallery({ invitation, theme, t }) {
  const gallery = invitation?.gallery || [];
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  if (!gallery || gallery.length === 0) return null;

  // Normalize any legacy categories into Engagement / Bride / Groom
  const normalizedGallery = gallery.map(img => ({
    ...img,
    category: ALLOWED_CATEGORIES.includes(img.category) ? img.category : 'Engagement'
  }));

  const categories = ['All', ...ALLOWED_CATEGORIES.filter(cat => normalizedGallery.some(img => img.category === cat))];

  const filteredImages = activeCategory === 'All'
    ? normalizedGallery
    : normalizedGallery.filter(img => img.category === activeCategory);

  const openLightbox = (index) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);

  const showNext = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex + 1) % filteredImages.length);
  };

  const showPrev = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((selectedImageIndex - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            Sacred Moments
          </span>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            Glimpses of Ring Ceremony
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-cinzel font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-maroon text-gold border border-gold shadow-md'
                    : 'bg-white/80 text-brown hover:bg-gold/20 border border-gold/30'
                }`}
                style={activeCategory === cat ? { backgroundColor: theme.primary, borderColor: theme.secondary } : {}}
              >
                {cat === 'All' ? 'All Photos' : cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {filteredImages.map((img, index) => (
            <div
              key={img.id || index}
              onClick={() => openLightbox(index)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-maroon/10 shadow-royal cursor-pointer border border-gold/40 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-subtle"
            >
                <img
                  src={img.url}
                  alt={img.caption || 'Wedding memory'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: '50% 20%' }}
                  loading="lazy"
                />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div className="text-ivory">
                  {img.category && (
                    <span className="text-[10px] font-cinzel text-gold uppercase tracking-widest block">
                      {img.category}
                    </span>
                  )}
                  <p className="text-xs font-poppins font-medium">
                    {img.caption || 'Royal Celebration'}
                  </p>
                </div>
              </div>
              <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm p-1.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5 text-gold" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImageIndex !== null && filteredImages[selectedImageIndex] && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            title="Close"
          >
            <X className="w-6 h-6 text-gold" />
          </button>

          <button
            onClick={showPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            title="Previous"
          >
            <ChevronLeft className="w-6 h-6 text-gold" />
          </button>

          <button
            onClick={showNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            title="Next"
          >
            <ChevronRight className="w-6 h-6 text-gold" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredImages[selectedImageIndex].url}
              alt="Wedding photo"
              className="max-h-[75vh] max-w-full object-contain rounded-xl border-2 border-gold/40 shadow-2xl"
            />
            {filteredImages[selectedImageIndex].caption && (
              <p className="text-sm font-poppins text-ivory/90 mt-3 text-center">
                {filteredImages[selectedImageIndex].caption}
              </p>
            )}
            <span className="text-xs font-poppins text-gold/70 mt-1">
              {selectedImageIndex + 1} / {filteredImages.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
