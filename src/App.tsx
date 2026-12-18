/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Mail,
  MapPin,
  Palette,
  Star,
} from 'lucide-react';
import {
  ALL_INSPECTABLE_ARTWORKS,
  ARTIST_PORTRAIT_IMAGE,
  ArtworkItem,
  FEATURED_MASTERPIECE,
  GALLERY_ARTWORKS,
  GALLERY_WINGS,
  HERO_ARTWORK,
  INITIAL_REVIEWS,
  VisitorReview,
} from './data/exhibitionData';
import { ArtworkMedia } from './components/BespokeArtworks';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { ArtistProfileView } from './components/ArtistProfileView';
import { TicketBookingSection } from './components/TicketBookingSection';

type FilterKey = 'all' | 'oil' | 'acrylic' | 'watercolour' | 'available';

export default function App() {
  const [activeView, setActiveView] = useState<'exhibition' | 'artist'>('exhibition');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [reviews, setReviews] = useState<VisitorReview[]>(INITIAL_REVIEWS);
  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerText, setReviewerText] = useState('');

  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const [portraitError, setPortraitError] = useState(false);
  const enquiryNameRef = useRef<HTMLInputElement | null>(null);

  const filteredArtworks = useMemo(() => {
    return GALLERY_ARTWORKS.filter((art) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'available') return art.status === 'Available';
      return art.category === activeFilter;
    });
  }, [activeFilter]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleNavigateSection = (sectionId: string) => {
    if (activeView !== 'exhibition') {
      setActiveView('exhibition');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openArtworkInLightbox = (artworkId: string) => {
    const idx = ALL_INSPECTABLE_ARTWORKS.findIndex((item) => item.id === artworkId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handleEnquireForArtwork = (artwork: ArtworkItem) => {
    setLightboxIndex(null);
    setEnquirySubmitted(false);
    setEnquiryMessage(
      `I would like to enquire about acquiring "${artwork.title}" (${artwork.medium}, ${artwork.dimensions}, ${artwork.price}).`
    );
    handleNavigateSection('contact');
    setTimeout(() => {
      enquiryNameRef.current?.focus();
    }, 350);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = reviewerName.trim();
    const text = reviewerText.trim();
    if (!name || !text) return;

    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        name,
        date: todayLabel,
        rating: selectedStars,
        text,
      },
      ...prev,
    ]);
    setReviewerName('');
    setReviewerText('');
    setSelectedStars(5);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim() || !enquiryEmail.trim() || !enquiryMessage.trim()) return;
    setEnquirySubmitted(true);
    setEnquiryName('');
    setEnquiryEmail('');
    setEnquiryMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#252525]">
      <Header
        activeView={activeView}
        onNavigateSection={handleNavigateSection}
        onOpenArtistView={() => {
          setActiveView('artist');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {activeView === 'artist' ? (
        <ArtistProfileView
          onBackToExhibition={() => {
            setActiveView('exhibition');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExploreCollection={() => handleNavigateSection('gallery')}
        />
      ) : (
        <main className="flex-1">
          {/* Operational Utility Ribbon */}
          <div className="border-b border-[#D9C2BA] bg-[#F3F0EF]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#53433E]">
              <span>
                The Courtyard Gallery · Kala Ghoda, Mumbai · March 14 – April 12, 2026
              </span>
              <span className="tabular-nums">
                Tue–Sun 10:30 AM – 6:30 PM IST · Timed Entry Passes Available
              </span>
            </div>
          </div>

          {/* HERO SECTION */}
          <section
            id="home"
            className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20 lg:py-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
              {/* Left Editorial Column */}
              <div className="lg:col-span-5 relative z-20 lg:pr-10 flex flex-col gap-6 bg-[#F7F4ED] lg:py-8 lg:-mr-10">
                <div className="flex items-center gap-3 border-b border-[#D9C2BA] pb-4">
                  <span className="w-6 h-px bg-[#C5A46D]" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest text-[#755A2A]">
                    First Solo Show · Original Artwork · 2026
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                    A First Solo Exhibition
                  </p>
                  <h1 className="font-headline text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.08] tracking-tight text-[#252525]">
                    Art Beyond Imagination.
                  </h1>
                </div>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#53433E] max-w-prose">
                  “An intimate collection of colours, emotions and stories, brought to life through the eyes of an emerging artist.”
                </p>

                <div className="border-y border-[#D9C2BA] py-3.5 flex flex-col gap-1">
                  <span className="font-artwork italic text-lg text-[#252525]">
                    Where Every Canvas Tells a Story.
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#53433E]">
                    Artist: Aarav Menon · Debut Monograph
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('gallery')}
                    className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
                  >
                    Explore the Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('tickets')}
                    className="inline-flex items-center justify-center bg-transparent text-[#252525] border border-[#252525] px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] hover:text-[#F7F4ED] transition-colors cursor-pointer"
                  >
                    Book Tickets
                  </button>
                </div>
              </div>

              {/* Right Featured Centerpiece Painting */}
              <div className="lg:col-span-7 relative z-10 lg:pl-8">
                <figure className="bg-[#FFFBFB] p-3.5 sm:p-5 border border-[#D9C2BA] shadow-sm">
                  <button
                    type="button"
                    onClick={() => openArtworkInLightbox(HERO_ARTWORK.id)}
                    aria-label="Inspect Dawn Over Stillness in full-screen gallery view"
                    className="block w-full overflow-hidden group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F4C33]"
                  >
                    <ArtworkMedia
                      artwork={HERO_ARTWORK}
                      imgClassName="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-4 px-1">
                    <span className="font-artwork italic text-lg text-[#252525]">
                      Dawn Over Stillness — Oil on Raw Linen
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[#53433E]">
                      Exhibition Centerpiece · 46 × 34 in
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* GALLERY WINGS CURATORIAL STRIP */}
          <section className="border-y border-[#D9C2BA] bg-[#FFFBFB]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#D9C2BA]">
              {GALLERY_WINGS.map((wing) => (
                <div
                  key={wing.wing}
                  className="pt-6 md:pt-0 md:pl-8 first:pt-0 first:pl-0 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-[#8F4C33]">
                      <span>{wing.wing}</span>
                      <span className="text-[#53433E] tabular-nums">{wing.works}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#53433E] mt-2">
                      {wing.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter(wing.filter);
                      handleNavigateSection('gallery');
                    }}
                    className="self-start inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#252525] hover:text-[#8F4C33] transition-colors cursor-pointer"
                  >
                    <span>View Wing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* THE ARTIST SECTION */}
          <section
            id="artist"
            className="bg-[#F3F0EF] border-b border-[#D9C2BA] py-20 lg:py-24"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Artist Portrait */}
                <div className="lg:col-span-5">
                  <figure className="bg-[#FFFBFB] p-3.5 sm:p-4 border border-[#D9C2BA]">
                    <div className="overflow-hidden bg-[#EDE9E0]">
                      {!portraitError ? (
                        <img
                          src={ARTIST_PORTRAIT_IMAGE}
                          alt="Portrait of emerging painter Aarav Menon in a sunlit studio beside linen canvases"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="w-full aspect-[3/4] object-cover"
                        />
                      ) : (
                        <div className="w-full aspect-[3/4] flex flex-col items-center justify-center p-8 text-center">
                          <Palette className="w-8 h-8 text-[#8F4C33] mb-2" />
                          <span className="font-artwork text-xl text-[#252525]">
                            Aarav Menon
                          </span>
                        </div>
                      )}
                    </div>
                    <figcaption className="pt-3 flex items-center justify-between text-xs text-[#53433E]">
                      <span className="font-artwork italic text-base text-[#252525]">
                        Aarav Menon in Studio
                      </span>
                      <span className="uppercase tracking-widest">Kala Ghoda, Mumbai</span>
                    </figcaption>
                  </figure>
                </div>

                {/* Artist Story */}
                <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-px bg-[#B66B50]" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                      The Artist
                    </span>
                  </div>

                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] leading-tight">
                    Behind Every Masterpiece Is a Story.
                  </h2>

                  <p className="text-base sm:text-[17px] leading-relaxed text-[#53433E] max-w-prose">
                    “Every brushstroke carries a feeling. Every colour holds a memory. This exhibition marks the beginning of an artistic journey, bringing together original creations inspired by life, nature, emotions and imagination.”
                  </p>

                  <p className="text-[15px] leading-relaxed text-[#53433E] max-w-prose">
                    Working primarily with raw linen, natural mineral pigments, and unhurried palette-knife layering, each canvas is composed over months of quiet observation—capturing fleeting light, weathered earth, and the stillness between seasons.
                  </p>

                  <div className="pt-5 border-t border-[#D9C2BA] flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="font-artwork italic text-2xl text-[#252525]">
                        Aarav Menon
                      </p>
                      <p className="text-xs text-[#53433E] mt-0.5">
                        Emerging Contemporary Painter · Debut Solo Exhibition
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('artist');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#8F4C33] hover:text-[#252525] transition-colors cursor-pointer"
                    >
                      <span>Read Full Studio Biography</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURED ARTWORK GALLERY */}
          <section
            id="gallery"
            className="py-20 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 border-b border-[#D9C2BA] pb-8">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                  Curated Collection
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525]">
                  A World Through My Canvas
                </h2>
                <p className="text-base sm:text-[17px] text-[#53433E] mt-1">
                  “Explore the collection. Discover the stories hidden within every brushstroke.”
                </p>
              </div>
              <p className="text-xs text-[#53433E]">
                Select any exhibition plate to inspect brushwork and room scale.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter artworks by medium or availability"
              >
                {(
                  [
                    { key: 'all', label: 'All Works' },
                    { key: 'oil', label: 'Oil' },
                    { key: 'acrylic', label: 'Acrylic' },
                    { key: 'watercolour', label: 'Watercolour' },
                    { key: 'available', label: 'Available Only' },
                  ] as const
                ).map((item) => {
                  const active = activeFilter === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveFilter(item.key)}
                      className={`px-4 py-2 rounded-[2px] text-xs font-medium uppercase tracking-widest transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#252525] text-[#F7F4ED]'
                          : 'border border-[#D9C2BA] text-[#53433E] hover:border-[#252525] hover:text-[#252525]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#53433E] tabular-nums">
                Showing {filteredArtworks.length} of {GALLERY_ARTWORKS.length} originals
              </span>
            </div>

            {/* Asymmetric Masonry Gallery Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {filteredArtworks.map((art) => (
                <article
                  key={art.id}
                  className="break-inside-avoid mb-8 bg-[#FFFBFB] border border-[#D9C2BA] p-4 flex flex-col gap-3.5 group"
                >
                  <button
                    type="button"
                    onClick={() => openArtworkInLightbox(art.id)}
                    aria-label={`Open ${art.title} in full-screen lightbox`}
                    className="block w-full overflow-hidden bg-[#EDE9E0] border border-[#D9C2BA]/80 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F4C33]"
                  >
                    <div className={`w-full ${art.aspectClass} overflow-hidden relative`}>
                      <ArtworkMedia
                        artwork={art}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <header className="flex flex-col gap-1 pt-1">
                    <span className="text-[11px] uppercase tracking-widest text-[#755A2A] tabular-nums">
                      {art.plateNo} · {art.accessionNo}
                    </span>
                    <h3 className="font-artwork text-2xl font-semibold text-[#252525] uppercase tracking-wide">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#53433E]">
                      {art.medium} · {art.year} · {art.dimensions}
                    </p>
                  </header>

                  <div className="flex items-center justify-between border-t border-[#D9C2BA] pt-2.5 text-sm">
                    <span className="font-medium text-[#252525] tabular-nums">
                      {art.price}
                    </span>
                    <span
                      className={`text-xs uppercase tracking-widest font-medium ${
                        art.status === 'Available' ? 'text-[#444939]' : 'text-[#8F4C33]'
                      }`}
                    >
                      {art.status}
                    </span>
                  </div>

                  <footer>
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(art.id)}
                      className="w-full inline-flex items-center justify-center border border-[#252525] text-[#252525] py-2.5 px-4 rounded-[2px] text-xs font-medium uppercase tracking-widest transition-colors hover:bg-[#252525] hover:text-[#F7F4ED] cursor-pointer"
                    >
                      View Artwork
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </section>

          {/* FEATURED MASTERPIECE SPOTLIGHT */}
          <section className="bg-[#F3F0EF] border-y border-[#D9C2BA] py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6">
                  <figure className="bg-[#FFFBFB] p-3.5 sm:p-4 border border-[#D9C2BA]">
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(FEATURED_MASTERPIECE.id)}
                      aria-label="Inspect Solstice Reverie in full-screen lightbox"
                      className="block w-full overflow-hidden group text-left cursor-pointer"
                    >
                      <ArtworkMedia
                        artwork={FEATURED_MASTERPIECE}
                        imgClassName="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="pt-3 flex items-center justify-between text-xs text-[#53433E]">
                      <span className="font-artwork italic text-base text-[#252525]">
                        Solstice Reverie — Gallery Spotlight
                      </span>
                      <span className="uppercase tracking-widest tabular-nums">48 × 36 in</span>
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-6">
                  <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                    Featured Masterpiece
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] leading-tight">
                    More Than Just a Painting.
                  </h2>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-artwork text-2xl font-semibold text-[#252525] uppercase tracking-wide">
                      {FEATURED_MASTERPIECE.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#53433E]">
                      {FEATURED_MASTERPIECE.description}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-6 border-y border-[#D9C2BA] py-6">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-[#53433E]">
                        Materials
                      </dt>
                      <dd className="text-[15px] text-[#252525] mt-1">
                        {FEATURED_MASTERPIECE.medium}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-[#53433E]">
                        Dimensions
                      </dt>
                      <dd className="text-[15px] text-[#252525] mt-1 tabular-nums">
                        {FEATURED_MASTERPIECE.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-[#53433E]">
                        Inspiration
                      </dt>
                      <dd className="text-[15px] text-[#252525] mt-1">
                        Monsoon Horizon, Deccan
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-[#53433E]">
                        Acquisition Price
                      </dt>
                      <dd className="text-lg font-medium text-[#252525] mt-1 tabular-nums">
                        {FEATURED_MASTERPIECE.price}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleEnquireForArtwork(FEATURED_MASTERPIECE)}
                      className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
                    >
                      Enquire About This Artwork
                    </button>
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(FEATURED_MASTERPIECE.id)}
                      className="inline-flex items-center justify-center border border-[#252525] text-[#252525] px-6 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] hover:text-[#F7F4ED] transition-colors cursor-pointer"
                    >
                      Inspect Canvas
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TIMED-ENTRY TICKET BOOKING SECTION */}
          <TicketBookingSection />

          {/* VISITOR REVIEWS AND STAR RATINGS */}
          <section id="reviews" className="py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                  Visitor Impressions
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] leading-tight">
                  Every Perspective Matters.
                </h2>
                <p className="text-base sm:text-[17px] text-[#53433E]">
                  “Art is meant to be experienced. Share how these creations make you feel.”
                </p>

                {/* Overall Rating Summary */}
                <div className="bg-[#F3F0EF] border border-[#D9C2BA] rounded-[4px] p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#53433E]">
                      Overall Exhibition Rating
                    </p>
                    <p className="font-headline text-4xl font-medium text-[#252525] tabular-nums mt-1">
                      {averageRating}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <div
                      className="flex items-center gap-1 text-[#C5A46D]"
                      aria-label={`${averageRating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-4 h-4 fill-[#C5A46D] text-[#C5A46D]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#53433E] tabular-nums">
                      Based on {reviews.length} visitor reviews
                    </span>
                  </div>
                </div>

                {/* Review Submission Form */}
                <form
                  onSubmit={handleReviewSubmit}
                  className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 flex flex-col gap-4"
                >
                  <h3 className="font-headline text-xl font-medium text-[#252525]">
                    Leave Your Impression
                  </h3>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#252525]">
                      Your Rating
                    </span>
                    <div
                      className="flex items-center gap-1"
                      role="radiogroup"
                      aria-label="Select star rating from 1 to 5"
                    >
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setSelectedStars(starValue)}
                          aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                          className="p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8F4C33]"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              starValue <= selectedStars
                                ? 'fill-[#C5A46D] text-[#C5A46D]'
                                : 'text-[#D9C2BA]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#252525]">
                      Visitor Name
                    </span>
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Meera Krishnan"
                      className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#252525]">
                      Your Reflection
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={reviewerText}
                      onChange={(e) => setReviewerText(e.target.value)}
                      placeholder="Share which painting spoke to you most..."
                      className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-6 py-3 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
                  >
                    Publish Review
                  </button>
                </form>
              </div>

              {/* Reviews Feed */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-7 flex flex-col gap-3"
                  >
                    <header className="flex items-center justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="text-base font-medium text-[#252525]">{rev.name}</h3>
                        <p className="text-xs text-[#53433E]">{rev.date}</p>
                      </div>
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${rev.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i <= rev.rating
                                ? 'fill-[#C5A46D] text-[#C5A46D]'
                                : 'text-[#D9C2BA]'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </header>
                    <p className="text-[15px] leading-relaxed text-[#53433E]">
                      “{rev.text}”
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* EXHIBITION DETAILS */}
          <section
            id="exhibition"
            className="bg-[#F3F0EF] border-y border-[#D9C2BA] py-20"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div>
                  <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                    Exhibition Details
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] mt-2">
                    Come Experience the Art.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('tickets')}
                  className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors self-start lg:self-auto cursor-pointer"
                >
                  Reserve Timed Entry
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                <article className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[4px] p-6 flex flex-col gap-3 h-full">
                  <Palette className="w-5 h-5 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#252525]">Exhibition Title</h3>
                  <p className="text-sm leading-relaxed text-[#53433E]">
                    The Art Sanctuary — First Solo Exhibition: Where Every Canvas Tells a Story.
                  </p>
                </article>

                <article className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[4px] p-6 flex flex-col gap-3 h-full">
                  <Calendar className="w-5 h-5 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#252525]">Dates &amp; Hours</h3>
                  <p className="text-sm leading-relaxed text-[#53433E]">
                    March 14 – April 12, 2026. Open Tuesday to Sunday, 10:30 AM – 6:30 PM IST.
                  </p>
                </article>

                <article className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[4px] p-6 flex flex-col gap-3 h-full">
                  <MapPin className="w-5 h-5 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#252525]">Venue &amp; Location</h3>
                  <p className="text-sm leading-relaxed text-[#53433E]">
                    The Courtyard Gallery, Kala Ghoda, Fort, Mumbai, Maharashtra 400001.
                  </p>
                </article>

                <article className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[4px] p-6 flex flex-col gap-3 h-full">
                  <Mail className="w-5 h-5 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#252525]">Gallery Desk</h3>
                  <p className="text-sm leading-relaxed text-[#53433E] break-words">
                    curator@theartsanctuary.in
                    <br />
                    +91 98204 51290
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* CONTACT & ACQUISITIONS */}
          <section id="contact" className="py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                  Acquisitions &amp; Studio
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525] leading-tight">
                  Let’s Talk About Art.
                </h2>
                <p className="text-base leading-relaxed text-[#53433E]">
                  Whether you wish to acquire an original canvas, request high-resolution studio views, or arrange a private collector walkthrough, we welcome your note.
                </p>

                <div className="flex flex-col gap-4 border-t border-[#D9C2BA] pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#53433E]">
                      Artist Studio &amp; Curatorial Desk
                    </p>
                    <p className="text-sm text-[#252525] mt-1">
                      curator@theartsanctuary.in · +91 98204 51290
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#53433E]">
                      Instagram
                    </p>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-[#8F4C33] hover:text-[#252525] mt-1 transition-colors"
                    >
                      <span>@theartsanctuary.art</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleEnquirySubmit}
                  className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-10 flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs uppercase tracking-widest text-[#252525]">
                        Name
                      </span>
                      <input
                        ref={enquiryNameRef}
                        type="text"
                        required
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs uppercase tracking-widest text-[#252525]">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="you@domain.in"
                        className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#252525]">
                      Message
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      placeholder="Tell us which artwork caught your eye or when you would like to visit..."
                      className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
                    >
                      Send Enquiry
                    </button>
                    {enquirySubmitted && (
                      <p role="status" className="text-sm text-[#444939] font-medium">
                        Thank you. Your enquiry has been received by the gallery desk.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer className="bg-[#252525] text-[#F7F4ED] py-14 border-t border-[#D9C2BA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#86736D]/50 pb-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-headline text-2xl tracking-wide uppercase text-[#F7F4ED]">
                THE ART SANCTUARY
              </span>
              <p className="font-artwork italic text-lg text-[#C5A46D]">
                “Art is not what you see, but what you make others see.”
              </p>
            </div>
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-widest"
            >
              <button
                type="button"
                onClick={() => handleNavigateSection('home')}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('artist');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                The Artist
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('gallery')}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('tickets')}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                Tickets
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('reviews')}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('contact')}
                className="text-[#F7F4ED] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#A4A995]">
            <p>© 2026 THE ART SANCTUARY. All Rights Reserved.</p>
            <p>First Solo Exhibition · Kala Ghoda, Mumbai</p>
          </div>
        </div>
      </footer>

      <LightboxModal
        artworks={ALL_INSPECTABLE_ARTWORKS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        onEnquire={handleEnquireForArtwork}
      />
    </div>
  );
}
