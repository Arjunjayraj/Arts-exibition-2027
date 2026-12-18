import React, { useState } from 'react';
import { ArrowLeft, Palette } from 'lucide-react';
import {
  ARTIST_MILESTONES,
  ARTIST_PORTRAIT_IMAGE,
  STUDIO_WORKBENCH_IMAGE,
} from '../data/exhibitionData';
import { BespokeArtworkCanvas } from './BespokeArtworks';
import { RevealBlock, RevealText } from './MotionPrimitives';

interface ArtistProfileViewProps {
  onBackToExhibition: () => void;
  onExploreCollection: () => void;
}

export const ArtistProfileView: React.FC<ArtistProfileViewProps> = ({
  onBackToExhibition,
  onExploreCollection,
}) => {
  const [portraitError, setPortraitError] = useState(false);
  const [workbenchError, setWorkbenchError] = useState(false);

  return (
    <main className="flex-1 bg-[#F8F5EE]">
      {/* Artist Monograph Hero in Obsidian & Gold */}
      <section className="bg-[#121513] text-[#F8F5EE] border-b border-[#C8A25A]/25 pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackToExhibition}
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#C8A25A] hover:text-[#F8F5EE] transition-colors mb-10 cursor-pointer active:scale-95"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Exhibition</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <RevealText delay={0}>
                <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                  <span className="w-6 h-px bg-[#C8A25A]" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest text-[#C8A25A]">
                    Artist Monograph · Solo Debut 2026
                  </span>
                </div>
              </RevealText>

              <RevealText
                delay={80}
                as="h1"
                className="font-headline text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F8F5EE] leading-[1.1] tracking-tight"
              >
                Aarav Menon
              </RevealText>

              <RevealText
                delay={160}
                as="p"
                className="font-artwork italic text-2xl text-[#C8A25A] leading-snug"
              >
                “I paint to hold onto the quiet light that lingers just before silence settles over the earth.”
              </RevealText>

              <RevealText
                delay={230}
                as="p"
                className="text-base sm:text-lg leading-relaxed text-[#F8F5EE]/80 max-w-prose"
              >
                Working from a sunlit studio in Kala Ghoda, Mumbai, Aarav Menon creates tactile oil, cold-wax, and mineral-pigment works on raw Belgian linen—translating coastal monsoons, weathered walls, and moments of solitude into contemplative colour fields.
              </RevealText>

              <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-up" style={{ animationDelay: '280ms' }}>
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-7 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] motion-press btn-sheen cursor-pointer"
                >
                  Explore the Collection
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <figure className="bg-[#1B211D] p-3.5 sm:p-4 border border-[#C8A25A]/35 w-full max-w-[480px] animate-hero-canvas group">
                <div className="overflow-hidden bg-[#121513]">
                  {!portraitError ? (
                    <img
                      src={ARTIST_PORTRAIT_IMAGE}
                      alt="Portrait of Aarav Menon in his sunlit Mumbai painting studio beside raw Belgian linen canvases"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full aspect-[20/24] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full aspect-[20/24] flex flex-col items-center justify-center bg-[#182921] p-8 text-center">
                      <Palette className="w-8 h-8 text-[#C8A25A] mb-2" />
                      <p className="font-artwork text-xl text-[#F8F5EE]">Aarav Menon in Studio</p>
                    </div>
                  )}
                </div>
                <figcaption className="pt-4 px-1 flex items-center justify-between gap-4">
                  <span className="font-artwork italic text-lg text-[#F8F5EE]">
                    Aarav Menon in Studio
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#C8A25A] tabular-nums">
                    20 × 24 Portrait · Mumbai
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Extended Biography & Philosophy */}
      <section className="bg-[#EBE5DA] border-b border-[#D6CEC0] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <RevealText delay={0}>
                <span className="text-xs font-medium uppercase tracking-widest text-[#182921]">
                  The Journey
                </span>
              </RevealText>
              <RevealText
                delay={80}
                as="h2"
                className="font-headline text-3xl sm:text-4xl font-medium text-[#1D1E1C] leading-tight"
              >
                Rooted in Earth &amp; Memory.
              </RevealText>
              <RevealText
                delay={150}
                as="p"
                className="font-artwork italic text-2xl text-[#53433E] pt-2"
              >
                Aarav Menon · b. 1997
              </RevealText>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <RevealBlock delay={80} className="flex flex-col gap-5">
                <p className="text-base leading-[1.8] text-[#1D1E1C] first-letter:text-5xl first-letter:font-headline first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#9A3D24]">
                  Born along the coastal backwaters of Kerala and now working out of a sunlit studio in South Mumbai, Aarav Menon spent six years sketching weathered architecture and monsoon landscapes before committing to large-scale oil and mineral pigment painting.
                </p>
                <p className="text-[15px] leading-relaxed text-[#4C4942]">
                  Rather than working from photographs, each canvas begins as a memory—of terracotta walls warming at dusk, dry summer grasses, or the stillness of an empty room after rain.
                </p>
              </RevealBlock>
              <RevealBlock delay={170} className="flex flex-col gap-5">
                <p className="text-base leading-[1.8] text-[#4C4942]">
                  His debut solo exhibition, <em className="text-[#1D1E1C]">The Art Sanctuary</em>, brings together eighteen months of uninterrupted studio work. Every piece is stretched on raw Belgian linen and finished with hand-ground earth tones and beeswax glazes.
                </p>
                <p className="text-[15px] leading-relaxed text-[#4C4942]">
                  For Aarav, a painting is complete only when a viewer stands before it and recognizes a quiet emotion of their own.
                </p>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Process & Materials */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <RevealBlock delay={60} direction="scale">
              <figure className="bg-white p-3.5 sm:p-4 border border-[#D6CEC0] shadow-sm group">
                <div className="overflow-hidden aspect-[4/3] bg-[#EBE5DA]">
                  {!workbenchError ? (
                    <img
                      src={STUDIO_WORKBENCH_IMAGE}
                      alt="Sunlit wooden studio workbench with natural bristle brushes, mineral pigments, and Belgian linen canvas"
                      referrerPolicy="no-referrer"
                      onError={() => setWorkbenchError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <BespokeArtworkCanvas variant="studio-workbench" className="w-full h-full object-cover" />
                  )}
                </div>
                <figcaption className="pt-3 flex items-center justify-between text-xs text-[#4C4942]">
                  <span className="font-artwork italic text-base text-[#1D1E1C]">
                    Fig. 2 — Mineral Pigment Palette &amp; Raw Linen Prep
                  </span>
                  <span className="uppercase tracking-widest">Studio Archive</span>
                </figcaption>
              </figure>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <RevealText delay={0}>
              <span className="text-xs font-medium uppercase tracking-widest text-[#9A3D24]">
                Studio &amp; Craft
              </span>
            </RevealText>
            <RevealText
              delay={80}
              as="h2"
              className="font-headline text-3xl sm:text-4xl font-medium text-[#1D1E1C] leading-tight"
            >
              Raw Linen, Mineral Pigment, Unhurried Time.
            </RevealText>
            <div className="flex flex-col gap-5 border-t border-[#D6CEC0] pt-6">
              <RevealBlock delay={100}>
                <h3 className="text-base font-medium text-[#1D1E1C]">
                  01. Grounding the Canvas
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4C4942] mt-1">
                  Heavyweight Belgian linen is sized with archival rabbit-skin glue and warm ivory chalk gesso so the weave remains tactile beneath translucent paint.
                </p>
              </RevealBlock>
              <RevealBlock delay={170}>
                <h3 className="text-base font-medium text-[#1D1E1C]">
                  02. Earth &amp; Botanical Pigments
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4C4942] mt-1">
                  Sienna, burnt terracotta, muted celadon, and raw umber are mixed with cold-pressed linseed oil and natural beeswax for a matte, velvety finish.
                </p>
              </RevealBlock>
              <RevealBlock delay={240}>
                <h3 className="text-base font-medium text-[#1D1E1C]">
                  03. Layered Glazing
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4C4942] mt-1">
                  Up to twelve thin glazes are applied over weeks of drying time, allowing light to travel through the surface and glow from within.
                </p>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Milestones */}
      <section className="bg-[#182921] text-[#F8F5EE] border-y border-[#C8A25A]/25 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <RevealText delay={0}>
                <span className="text-xs font-medium uppercase tracking-widest text-[#C8A25A]">
                  Path to the Solo Show
                </span>
              </RevealText>
              <RevealText
                delay={80}
                as="h2"
                className="font-headline text-3xl sm:text-4xl font-medium text-[#F8F5EE] mt-2"
              >
                Artistic Milestones
              </RevealText>
            </div>
            <button
              type="button"
              onClick={onExploreCollection}
              className="inline-flex items-center justify-center bg-[#C8A25A] text-[#121513] px-7 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-widest hover:bg-[#F8F5EE] motion-press btn-sheen self-start lg:self-auto cursor-pointer"
            >
              View Full Collection
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ARTIST_MILESTONES.map((item, idx) => (
              <RevealBlock key={item.title} delay={idx * 90} className="h-full">
                <article className="bg-[#121513]/70 border border-[#C8A25A]/25 rounded-[4px] p-7 flex flex-col gap-3 h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8A25A]/60">
                  <span className="text-xs uppercase tracking-widest text-[#C8A25A]">
                    {item.kicker}
                  </span>
                  <h3 className="text-lg font-medium text-[#F8F5EE]">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#F8F5EE]/75">
                    {item.description}
                  </p>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
