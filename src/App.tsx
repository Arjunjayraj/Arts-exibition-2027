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
import { useReveal } from './hooks/useReveal';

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

  const artistReveal = useReveal(0.08);
  const galleryReveal = useReveal(0.05);
  const masterpieceReveal = useReveal(0.08);
  const reviewsReveal = useReveal(0.08);
  const contactReveal = useReveal(0.08);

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
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1D1E1C]">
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
          <div className="border-b border-[#C8A25A]/20 bg-[#182921] text-[#F8F5EE]/85">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>
                The Courtyard Gallery · Kala Ghoda, Mumbai · March 14 – April 12, 2026
              </span>
              <span className="tabular-nums text-[#C8A25A]">
                Tue–Sun 10:30 AM – 6:30 PM IST · Timed Entry Passes Open
              </span>
            </div>
          </div>

          {/* HERO SECTION — Dramatic Nocturnal Obsidian Museum Room */}
          <section
            id="home"
            className="relative overflow-hidden bg-[#121513] text-[#F8F5EE] border-b border-[#C8A25A]/25"
          >
            {/* Ambient Museum Spotlight Glow (Opacity-only animation) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 right-[12%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(200,162,90,0.16)_0%,rgba(24,41,33,0.1)_45%,transparent_72%)] animate-spotlight-breath"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
                {/* Left Editorial Column */}
                <div className="lg:col-span-5 flex flex-col gap-6 animate-fade-up">
                  <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                    <span className="w-6 h-px bg-[#C8A25A]" aria-hidden="true" />
                    <span className="text-xs uppercase tracking-widest text-[#C8A25A]">
                      First Solo Show · 12 Originals · 2026
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-medium uppercase tracking-widest text-[#8B9682]">
                      Aarav Menon · Debut Monograph
                    </p>
                    <h1 className="font-headline text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.08] tracking-tight text-[#F8F5EE]">
                      Art Beyond Imagination.
                    </h1>
                  </div>

                  <p className="text-base sm:text-[17px] leading-relaxed text-[#F8F5EE]/80 max-w-prose">
                    “An intimate collection of colours, emotions and stories, brought to life through the eyes of an emerging artist.”
                  </p>

                  <div className="border-y border-white/15 py-3.5 flex flex-col gap-1">
                    <span className="font-artwork italic text-lg text-[#C8A25A]">
                      Where Every Canvas Tells a Story.
                    </span>
                    <span className="text-xs uppercase tracking-widest text-white/65">
                      Oil, Cold Wax &amp; Mineral Pigments on Belgian Linen
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => handleNavigateSection('gallery')}
                      className="inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-7 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] transition-colors cursor-pointer"
                    >
                      Explore the Collection
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigateSection('tickets')}
                      className="inline-flex items-center justify-center bg-transparent text-[#F8F5EE] border border-[#C8A25A]/60 px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#C8A25A] hover:text-[#121513] transition-colors cursor-pointer"
                    >
                      Book Tickets
                    </button>
                  </div>
                </div>

                {/* Right Featured Centerpiece Painting */}
                <div className="lg:col-span-7 animate-hero-canvas">
                  <figure className="bg-[#1B201D] p-3.5 sm:p-5 border border-[#C8A25A]/35 shadow-2xl">
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(HERO_ARTWORK.id)}
                      aria-label="Inspect Dawn Over Stillness in full-screen gallery view"
                      className="block w-full overflow-hidden group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A25A]"
                    >
                      <ArtworkMedia
                        artwork={HERO_ARTWORK}
                        imgClassName="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-4 px-1">
                      <span className="font-artwork italic text-lg text-[#F8F5EE]">
                        Dawn Over Stillness — Oil on Raw Linen
                      </span>
                      <span className="text-xs uppercase tracking-widest text-[#C8A25A] tabular-nums">
                        Exhibition Centerpiece · 46 × 34 in
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY WINGS CURATORIAL STRIP */}
          <section className="border-b border-[#D6CEC0] bg-white">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#D6CEC0]">
              {GALLERY_WINGS.map((wing) => (
                <div
                  key={wing.wing}
                  className="pt-6 md:pt-0 md:pl-8 first:pt-0 first:pl-0 flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-[#182921] font-medium">
                      <span>{wing.wing}</span>
                      <span className="text-[#9A3D24] tabular-nums">{wing.works}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4C4942] mt-2">
                      {wing.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter(wing.filter);
                      handleNavigateSection('gallery');
                    }}
                    className="self-start inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#1D1E1C] hover:text-[#9A3D24] transition-colors cursor-pointer"
                  >
                    <span>Explore Wing</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* THE ARTIST SECTION — 20x24 Archival Portrait Frame */}
          <section
            id="artist"
            ref={artistReveal.ref}
            className="bg-[#EBE5DA] border-b border-[#D6CEC0] py-20 lg:py-24"
          >
            <div
              className={`max-w-7xl mx-auto px-5 sm:px-8 transition-all duration-700 ease-out ${
                artistReveal.isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Artist Portrait in 20x24 Ratio */}
                <div className="lg:col-span-5 flex justify-center lg:justify-start">
                  <figure className="bg-white p-3.5 sm:p-4 border border-[#D6CEC0] shadow-sm w-full max-w-[440px] group">
                    <div className="overflow-hidden bg-[#182921]">
                      {!portraitError ? (
                        <img
                          src={ARTIST_PORTRAIT_IMAGE}
                          alt="Portrait of emerging painter Aarav Menon in a sunlit studio beside linen canvases"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="w-full aspect-[20/24] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full aspect-[20/24] flex flex-col items-center justify-center p-8 text-center">
                          <Palette className="w-8 h-8 text-[#C8A25A] mb-2" />
                          <span className="font-artwork text-xl text-[#F8F5EE]">
                            Aarav Menon
                          </span>
                        </div>
                      )}
                    </div>
                    <figcaption className="pt-3 flex items-center justify-between text-xs text-[#4C4942]">
                      <span className="font-artwork italic text-base text-[#1D1E1C]">
                        Aarav Menon in Studio
                      </span>
                      <span className="uppercase tracking-widest tabular-nums">
                        20 × 24 Portrait
                      </span>
                    </figcaption>
                  </figure>
                </div>

                {/* Artist Story */}
                <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-6">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-px bg-[#9A3D24]" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-widest text-[#9A3D24]">
                      The Artist
                    </span>
                  </div>

                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1E1C] leading-tight">
                    Behind Every Masterpiece Is a Story.
                  </h2>

                  <p className="text-base sm:text-[17px] leading-relaxed text-[#4C4942] max-w-prose">
                    “Every brushstroke carries a feeling. Every colour holds a memory. This exhibition marks the beginning of an artistic journey, bringing together original creations inspired by life, nature, emotions and imagination.”
                  </p>

                  <p className="text-[15px] leading-relaxed text-[#4C4942] max-w-prose">
                    Working primarily with raw linen, natural mineral pigments, and unhurried palette-knife layering, each canvas is composed over months of quiet observation—capturing fleeting light, weathered earth, and the stillness between seasons.
                  </p>

                  <div className="pt-5 border-t border-[#D6CEC0] flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="font-artwork italic text-2xl text-[#1D1E1C]">
                        Aarav Menon
                      </p>
                      <p className="text-xs text-[#4C4942] mt-0.5">
                        Emerging Contemporary Painter · Debut Solo Exhibition
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('artist');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[#182921] hover:text-[#9A3D24] transition-colors cursor-pointer"
                    >
                      <span>Read Full Studio Biography</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURED ARTWORK GALLERY — 11 Originals */}
          <section
            id="gallery"
            ref={galleryReveal.ref}
            className="py-20 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8"
          >
            <div
              className={`transition-all duration-700 ease-out ${
                galleryReveal.isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 border-b border-[#D6CEC0] pb-8">
                <div className="flex flex-col gap-2 max-w-2xl">
                  <span className="text-xs font-medium uppercase tracking-widest text-[#1F3B5C]">
                    Curated Collection
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1E1C]">
                    A World Through My Canvas
                  </h2>
                  <p className="text-base sm:text-[17px] text-[#4C4942] mt-1">
                    “Explore the collection. Discover the stories hidden within every brushstroke.”
                  </p>
                </div>
                <p className="text-xs text-[#4C4942]">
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
                            ? 'bg-[#182921] text-[#F8F5EE]'
                            : 'border border-[#D6CEC0] text-[#4C4942] hover:border-[#182921] hover:text-[#1D1E1C]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-[#4C4942] tabular-nums">
                  Showing {filteredArtworks.length} of {GALLERY_ARTWORKS.length} originals
                </span>
              </div>

              {/* Asymmetric Masonry Gallery Grid */}
              <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {filteredArtworks.map((art, index) => (
                  <article
                    key={art.id}
                    style={{ transitionDelay: `${Math.min(index * 45, 270)}ms` }}
                    className="break-inside-avoid mb-8 bg-white border border-[#D6CEC0] p-4 flex flex-col gap-3.5 group transition-transform duration-300 ease-out hover:-translate-y-1.5 shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(art.id)}
                      aria-label={`Open ${art.title} in full-screen lightbox`}
                      className="block w-full overflow-hidden bg-[#EBE5DA] border border-[#D6CEC0]/80 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182921]"
                    >
                      <div className={`w-full ${art.aspectClass} overflow-hidden relative`}>
                        <ArtworkMedia
                          artwork={art}
                          imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                        />
                      </div>
                    </button>

                    <header className="flex flex-col gap-1 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-widest text-[#9A3D24] tabular-nums">
                          {art.plateNo} · {art.accessionNo}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-[#C8A25A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                        />
                      </div>
                      <h3 className="font-artwork text-2xl font-semibold text-[#1D1E1C] uppercase tracking-wide">
                        {art.title}
                      </h3>
                      <p className="text-xs text-[#4C4942]">
                        {art.medium} · {art.year} · {art.dimensions}
                      </p>
                    </header>

                    <div className="flex items-center justify-between border-t border-[#D6CEC0] pt-2.5 text-sm">
                      <span className="font-medium text-[#1D1E1C] tabular-nums">
                        {art.price}
                      </span>
                      <span
                        className={`text-xs uppercase tracking-widest font-medium ${
                          art.status === 'Available' ? 'text-[#182921]' : 'text-[#9A3D24]'
                        }`}
                      >
                        {art.status}
                      </span>
                    </div>

                    <footer>
                      <button
                        type="button"
                        onClick={() => openArtworkInLightbox(art.id)}
                        className="w-full inline-flex items-center justify-center border border-[#1D1E1C] text-[#1D1E1C] py-2.5 px-4 rounded-[2px] text-xs font-medium uppercase tracking-widest transition-colors hover:bg-[#182921] hover:border-[#182921] hover:text-[#F8F5EE] cursor-pointer"
                      >
                        View Artwork
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURED MASTERPIECE SPOTLIGHT — Deep Botanical Forest Gallery Room */}
          <section
            ref={masterpieceReveal.ref}
            className="bg-[#182921] text-[#F8F5EE] border-y border-[#C8A25A]/30 py-20 lg:py-24"
          >
            <div
              className={`max-w-7xl mx-auto px-5 sm:px-8 transition-all duration-700 ease-out ${
                masterpieceReveal.isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6">
                  <figure className="bg-[#121513] p-3.5 sm:p-4 border border-[#C8A25A]/40 shadow-2xl group">
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(FEATURED_MASTERPIECE.id)}
                      aria-label="Inspect Solstice Reverie in full-screen lightbox"
                      className="block w-full overflow-hidden text-left cursor-pointer"
                    >
                      <ArtworkMedia
                        artwork={FEATURED_MASTERPIECE}
                        imgClassName="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                    <figcaption className="pt-3 flex items-center justify-between text-xs text-white/75">
                      <span className="font-artwork italic text-base text-[#F8F5EE]">
                        Solstice Reverie — Gallery Spotlight
                      </span>
                      <span className="uppercase tracking-widest text-[#C8A25A] tabular-nums">
                        48 × 36 in
                      </span>
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-6">
                  <span className="text-xs font-medium uppercase tracking-widest text-[#C8A25A]">
                    Featured Masterpiece
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F8F5EE] leading-tight">
                    More Than Just a Painting.
                  </h2>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-artwork text-2xl font-semibold text-[#C8A25A] uppercase tracking-wide">
                      {FEATURED_MASTERPIECE.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#F8F5EE]/80">
                      {FEATURED_MASTERPIECE.description}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-6 border-y border-white/15 py-6">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/60">
                        Materials
                      </dt>
                      <dd className="text-[15px] text-[#F8F5EE] mt-1">
                        {FEATURED_MASTERPIECE.medium}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/60">
                        Dimensions
                      </dt>
                      <dd className="text-[15px] text-[#F8F5EE] mt-1 tabular-nums">
                        {FEATURED_MASTERPIECE.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/60">
                        Inspiration
                      </dt>
                      <dd className="text-[15px] text-[#F8F5EE] mt-1">
                        Monsoon Horizon, Deccan
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/60">
                        Acquisition Price
                      </dt>
                      <dd className="text-lg font-medium text-[#C8A25A] mt-1 tabular-nums">
                        {FEATURED_MASTERPIECE.price}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleEnquireForArtwork(FEATURED_MASTERPIECE)}
                      className="inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-7 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] transition-colors cursor-pointer"
                    >
                      Enquire About This Artwork
                    </button>
                    <button
                      type="button"
                      onClick={() => openArtworkInLightbox(FEATURED_MASTERPIECE.id)}
                      className="inline-flex items-center justify-center border border-[#C8A25A]/60 text-[#F8F5EE] px-6 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#C8A25A] hover:text-[#121513] transition-colors cursor-pointer"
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
          <section
            id="reviews"
            ref={reviewsReveal.ref}
            className="py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8"
          >
            <div
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 transition-all duration-700 ease-out ${
                reviewsReveal.isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="text-xs font-medium uppercase tracking-widest text-[#1F3B5C]">
                  Visitor Impressions
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1E1C] leading-tight">
                  Every Perspective Matters.
                </h2>
                <p className="text-base sm:text-[17px] text-[#4C4942]">
                  “Art is meant to be experienced. Share how these creations make you feel.”
                </p>

                <div className="bg-[#EBE5DA] border border-[#D6CEC0] rounded-[4px] p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#4C4942]">
                      Overall Exhibition Rating
                    </p>
                    <p className="font-headline text-4xl font-medium text-[#1D1E1C] tabular-nums mt-1">
                      {averageRating}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <div
                      className="flex items-center gap-1 text-[#C8A25A]"
                      aria-label={`${averageRating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-4 h-4 fill-[#C8A25A] text-[#C8A25A]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#4C4942] tabular-nums">
                      Based on {reviews.length} visitor reviews
                    </span>
                  </div>
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 flex flex-col gap-4"
                >
                  <h3 className="font-headline text-xl font-medium text-[#1D1E1C]">
                    Leave Your Impression
                  </h3>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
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
                          className="p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#182921]"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              starValue <= selectedStars
                                ? 'fill-[#C8A25A] text-[#C8A25A]'
                                : 'text-[#D6CEC0]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                      Visitor Name
                    </span>
                    <input
                      type="text"
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Meera Krishnan"
                      className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 focus:border-[#182921] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                      Your Reflection
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={reviewerText}
                      onChange={(e) => setReviewerText(e.target.value)}
                      placeholder="Share which painting spoke to you most..."
                      className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 focus:border-[#182921] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-[#182921] text-[#F8F5EE] px-6 py-3 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#9A3D24] transition-colors cursor-pointer"
                  >
                    Publish Review
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-7 flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <header className="flex items-center justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="text-base font-medium text-[#1D1E1C]">{rev.name}</h3>
                        <p className="text-xs text-[#4C4942]">{rev.date}</p>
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
                                ? 'fill-[#C8A25A] text-[#C8A25A]'
                                : 'text-[#D6CEC0]'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </header>
                    <p className="text-[15px] leading-relaxed text-[#4C4942]">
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
            className="bg-[#1F3B5C] text-[#F8F5EE] border-y border-[#C8A25A]/25 py-20"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div>
                  <span className="text-xs font-medium uppercase tracking-widest text-[#C8A25A]">
                    Exhibition Details
                  </span>
                  <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F8F5EE] mt-2">
                    Come Experience the Art.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigateSection('tickets')}
                  className="inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-7 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] transition-colors self-start lg:self-auto cursor-pointer"
                >
                  Reserve Timed Entry
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                <article className="bg-[#121513]/45 border border-white/15 rounded-[4px] p-6 flex flex-col gap-3 h-full transition-transform duration-300 hover:-translate-y-1">
                  <Palette className="w-5 h-5 text-[#C8A25A]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#F8F5EE]">Exhibition Title</h3>
                  <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
                    The Art Sanctuary — First Solo Exhibition: Where Every Canvas Tells a Story.
                  </p>
                </article>

                <article className="bg-[#121513]/45 border border-white/15 rounded-[4px] p-6 flex flex-col gap-3 h-full transition-transform duration-300 hover:-translate-y-1">
                  <Calendar className="w-5 h-5 text-[#C8A25A]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#F8F5EE]">Dates &amp; Hours</h3>
                  <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
                    March 14 – April 12, 2026. Open Tuesday to Sunday, 10:30 AM – 6:30 PM IST.
                  </p>
                </article>

                <article className="bg-[#121513]/45 border border-white/15 rounded-[4px] p-6 flex flex-col gap-3 h-full transition-transform duration-300 hover:-translate-y-1">
                  <MapPin className="w-5 h-5 text-[#C8A25A]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#F8F5EE]">Venue &amp; Location</h3>
                  <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
                    The Courtyard Gallery, Kala Ghoda, Fort, Mumbai, Maharashtra 400001.
                  </p>
                </article>

                <article className="bg-[#121513]/45 border border-white/15 rounded-[4px] p-6 flex flex-col gap-3 h-full transition-transform duration-300 hover:-translate-y-1">
                  <Mail className="w-5 h-5 text-[#C8A25A]" aria-hidden="true" />
                  <h3 className="text-base font-medium text-[#F8F5EE]">Gallery Desk</h3>
                  <p className="text-sm leading-relaxed text-[#F8F5EE]/75 break-words">
                    curator@theartsanctuary.in
                    <br />
                    +91 98204 51290
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* CONTACT & ACQUISITIONS */}
          <section
            id="contact"
            ref={contactReveal.ref}
            className="py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8"
          >
            <div
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 transition-all duration-700 ease-out ${
                contactReveal.isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="lg:col-span-5 flex flex-col gap-6">
                <span className="text-xs font-medium uppercase tracking-widest text-[#9A3D24]">
                  Acquisitions &amp; Studio
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1E1C] leading-tight">
                  Let’s Talk About Art.
                </h2>
                <p className="text-base leading-relaxed text-[#4C4942]">
                  Whether you wish to acquire an original canvas, request high-resolution studio views, or arrange a private collector walkthrough, we welcome your note.
                </p>

                <div className="flex flex-col gap-4 border-t border-[#D6CEC0] pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#4C4942]">
                      Artist Studio &amp; Curatorial Desk
                    </p>
                    <p className="text-sm text-[#1D1E1C] mt-1">
                      curator@theartsanctuary.in · +91 98204 51290
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#4C4942]">
                      Instagram
                    </p>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-[#1F3B5C] hover:text-[#9A3D24] mt-1 transition-colors"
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
                  className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-10 flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                        Name
                      </span>
                      <input
                        ref={enquiryNameRef}
                        type="text"
                        required
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 focus:border-[#182921] focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="you@domain.in"
                        className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 focus:border-[#182921] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                      Message
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={enquiryMessage}
                      onChange={(e) => setEnquiryMessage(e.target.value)}
                      placeholder="Tell us which artwork caught your eye or when you would like to visit..."
                      className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 focus:border-[#182921] focus:outline-none"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#182921] text-[#F8F5EE] px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#9A3D24] transition-colors cursor-pointer"
                    >
                      Send Enquiry
                    </button>
                    {enquirySubmitted && (
                      <p role="status" className="text-sm text-[#182921] font-medium">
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
      <footer className="bg-[#121513] text-[#F8F5EE] py-14 border-t border-[#C8A25A]/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-headline text-2xl tracking-wide uppercase text-[#F8F5EE]">
                THE ART SANCTUARY
              </span>
              <p className="font-artwork italic text-lg text-[#C8A25A]">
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
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('artist');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                The Artist
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('gallery')}
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('tickets')}
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                Tickets
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('reviews')}
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('contact')}
                className="text-[#F8F5EE] hover:text-[#C8A25A] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/60">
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
