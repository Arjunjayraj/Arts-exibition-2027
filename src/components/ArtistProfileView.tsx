import React, { useState } from 'react';
import { ArrowLeft, Palette } from 'lucide-react';
import {
  ARTIST_MILESTONES,
  ARTIST_PORTRAIT_IMAGE,
  STUDIO_WORKBENCH_IMAGE,
} from '../data/exhibitionData';
import { BespokeArtworkCanvas } from './BespokeArtworks';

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
    <main className="flex-1">
      {/* Artist Monograph Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20">
        <button
          type="button"
          onClick={onBackToExhibition}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#53433E] hover:text-[#8F4C33] transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Exhibition</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-[#D9C2BA] pb-4">
              <span className="w-6 h-px bg-[#C5A46D]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-widest text-[#755A2A]">
                Artist Monograph · Solo Debut 2026
              </span>
            </div>

            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252525] leading-[1.1] tracking-tight">
              Aarav Menon
            </h1>

            <p className="font-artwork italic text-2xl text-[#8F4C33] leading-snug">
              “I paint to hold onto the quiet light that lingers just before silence settles over the earth.”
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-[#53433E] max-w-prose">
              Working from a sunlit studio in Kala Ghoda, Mumbai, Aarav Menon creates tactile oil, cold-wax, and mineral-pigment works on raw Belgian linen—translating coastal monsoons, weathered walls, and moments of solitude into contemplative colour fields.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
              >
                Explore the Collection
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="bg-[#FFFBFB] p-3 sm:p-4 border border-[#D9C2BA]">
              <div className="overflow-hidden bg-[#EDE9E0]">
                {!portraitError ? (
                  <img
                    src={ARTIST_PORTRAIT_IMAGE}
                    alt="Portrait of Aarav Menon in his sunlit Mumbai painting studio beside raw Belgian linen canvases"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full aspect-[3/4] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] flex flex-col items-center justify-center bg-[#EDE9E0] p-8 text-center">
                    <Palette className="w-8 h-8 text-[#8F4C33] mb-2" />
                    <p className="font-artwork text-xl text-[#252525]">Aarav Menon in Studio</p>
                  </div>
                )}
              </div>
              <figcaption className="pt-4 px-1 flex items-center justify-between gap-4">
                <span className="font-artwork italic text-lg text-[#252525]">
                  Aarav Menon in Studio
                </span>
                <span className="text-xs uppercase tracking-widest text-[#53433E]">
                  Kala Ghoda, Mumbai
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Extended Biography & Philosophy */}
      <section className="bg-[#F3F0EF] border-y border-[#D9C2BA] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                The Journey
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-medium text-[#252525] leading-tight">
                Rooted in Earth &amp; Memory.
              </h2>
              <p className="font-artwork italic text-2xl text-[#53433E] pt-2">
                Aarav Menon · b. 1997
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-5">
                <p className="text-base leading-[1.8] text-[#252525] first-letter:text-5xl first-letter:font-headline first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#8F4C33]">
                  Born along the coastal backwaters of Kerala and now working out of a sunlit studio in South Mumbai, Aarav Menon spent six years sketching weathered architecture and monsoon landscapes before committing to large-scale oil and mineral pigment painting.
                </p>
                <p className="text-[15px] leading-relaxed text-[#53433E]">
                  Rather than working from photographs, each canvas begins as a memory—of terracotta walls warming at dusk, dry summer grasses, or the stillness of an empty room after rain.
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-base leading-[1.8] text-[#53433E]">
                  His debut solo exhibition, <em className="text-[#252525]">The Art Sanctuary</em>, brings together eighteen months of uninterrupted studio work. Every piece is stretched on raw Belgian linen and finished with hand-ground earth tones and beeswax glazes.
                </p>
                <p className="text-[15px] leading-relaxed text-[#53433E]">
                  For Aarav, a painting is complete only when a viewer stands before it and recognizes a quiet emotion of their own.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Process & Materials */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <figure className="bg-[#FFFBFB] p-3 sm:p-4 border border-[#D9C2BA]">
              <div className="overflow-hidden aspect-[4/3] bg-[#EDE9E0]">
                {!workbenchError ? (
                  <img
                    src={STUDIO_WORKBENCH_IMAGE}
                    alt="Sunlit wooden studio workbench with natural bristle brushes, mineral pigments, and Belgian linen canvas"
                    referrerPolicy="no-referrer"
                    onError={() => setWorkbenchError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <BespokeArtworkCanvas variant="studio-workbench" className="w-full h-full object-cover" />
                )}
              </div>
              <figcaption className="pt-3 flex items-center justify-between text-xs text-[#53433E]">
                <span className="font-artwork italic text-base text-[#252525]">
                  Fig. 2 — Mineral Pigment Palette &amp; Raw Linen Prep
                </span>
                <span className="uppercase tracking-widest">Studio Archive</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
              Studio &amp; Craft
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-medium text-[#252525] leading-tight">
              Raw Linen, Mineral Pigment, Unhurried Time.
            </h2>
            <div className="flex flex-col gap-5 border-t border-[#D9C2BA] pt-6">
              <div>
                <h3 className="text-base font-medium text-[#252525]">
                  01. Grounding the Canvas
                </h3>
                <p className="text-[15px] leading-relaxed text-[#53433E] mt-1">
                  Heavyweight Belgian linen is sized with archival rabbit-skin glue and warm ivory chalk gesso so the weave remains tactile beneath translucent paint.
                </p>
              </div>
              <div>
                <h3 className="text-base font-medium text-[#252525]">
                  02. Earth &amp; Botanical Pigments
                </h3>
                <p className="text-[15px] leading-relaxed text-[#53433E] mt-1">
                  Sienna, burnt terracotta, muted celadon, and raw umber are mixed with cold-pressed linseed oil and natural beeswax for a matte, velvety finish.
                </p>
              </div>
              <div>
                <h3 className="text-base font-medium text-[#252525]">
                  03. Layered Glazing
                </h3>
                <p className="text-[15px] leading-relaxed text-[#53433E] mt-1">
                  Up to twelve thin glazes are applied over weeks of drying time, allowing light to travel through the surface and glow from within.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Milestones */}
      <section className="bg-[#EDE9E0] border-y border-[#D9C2BA] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
                Path to the Solo Show
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-medium text-[#252525] mt-2">
                Artistic Milestones
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreCollection}
              className="inline-flex items-center justify-center bg-[#8F4C33] text-white px-7 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors self-start lg:self-auto cursor-pointer"
            >
              View Full Collection
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ARTIST_MILESTONES.map((item) => (
              <article
                key={item.title}
                className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[4px] p-7 flex flex-col gap-3 h-full"
              >
                <span className="text-xs uppercase tracking-widest text-[#755A2A]">
                  {item.kicker}
                </span>
                <h3 className="text-lg font-medium text-[#252525]">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#53433E]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
