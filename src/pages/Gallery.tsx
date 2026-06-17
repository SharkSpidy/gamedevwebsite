import { useMemo, useState } from "react";
import PixelSprite from "../components/PixelSprite";
import { galleryItems, type GalleryCategory } from "../data/gallery";

type Filter = "All" | GalleryCategory;

const FILTERS: Filter[] = ["All", "Concept Art", "Screenshot", "Character Sprite"];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");

  const visibleItems = useMemo(
    () =>
      filter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-display text-2xl text-crt mb-2">GALLERY</h1>
      <p className="font-body text-lg text-paper/70 mb-10 max-w-2xl">
        Concept art, in-engine screenshots, and the sprites that walk, drift,
        and fly through them. Hover a frame to inspect it.
      </p>

      <div className="flex gap-3 mb-10 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`font-display text-[10px] px-4 py-2 border-2 ${
              filter === f
                ? "bg-crt text-void border-crt"
                : "bg-transparent text-paper border-paper/40 hover:border-crt hover:text-crt"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="group relative border-4 border-crt bg-void-soft pixel-shadow overflow-hidden aspect-square"
          >
            <PixelSprite
              seed={item.id}
              gridSize={14}
              className="w-full h-full transition-transform duration-150 group-hover:scale-110 group-hover:hue-rotate-15"
            />

            {/* Scanline flicker on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.12)_0px,rgba(255,255,255,0.12)_1px,transparent_2px,transparent_4px)] pointer-events-none transition-opacity duration-150" />

            {/* Caption slide-up */}
            <div className="absolute inset-x-0 bottom-0 bg-void/95 border-t-4 border-crt translate-y-full group-hover:translate-y-0 transition-transform duration-150 p-4">
              <span className="font-display text-[9px] text-magenta block mb-1">
                {item.category.toUpperCase()}
              </span>
              <h3 className="font-display text-[10px] text-paper mb-1">
                {item.title}
              </h3>
              <p className="font-body text-base text-paper/70">{item.game}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
