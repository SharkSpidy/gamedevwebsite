import PixelButton from "../components/PixelButton";
import PixelPanel from "../components/PixelPanel";
import PixelSprite from "../components/PixelSprite";
import { games } from "../data/games";

const TICKER_ITEMS = [
  "DUNGEON BYTES — OUT NOW ON PC & SWITCH",
  "NEON DRIFT — SEASON 2 LEADERBOARD IS LIVE",
  "STARFORGE LEGENDS — EARLY ACCESS PATCH 0.4",
  "PIXELFORGE IS HIRING — SEE OPEN ROLES",
];

const STATUS_STYLE: Record<string, string> = {
  "Out Now": "bg-crt text-void",
  "Early Access": "bg-amber text-void",
  "Coming Soon": "bg-purple-bright text-void",
};

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-4 border-crt">
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 text-center">
          <p className="font-display text-xs text-magenta mb-6 blink">
            &gt; PRESS START
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-crt text-shadow-pixel leading-relaxed">
            PIXELFORGE
            <br />
            STUDIOS
          </h1>
          <p className="font-body text-xl sm:text-2xl text-paper/90 mt-8 max-w-2xl mx-auto">
            We forge retro-styled games in a deep-purple workshop lit by one
            green CRT. No smooth gradients here — just sharp edges and
            sharper boss fights.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <PixelButton to="/store" variant="green">
              Enter the Store
            </PixelButton>
            <PixelButton to="/gallery" variant="purple">
              View Gallery
            </PixelButton>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="bg-purple border-b-4 border-crt overflow-hidden whitespace-nowrap py-3">
        <div className="inline-flex marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="font-display text-xs text-paper px-8">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* FLAGSHIP GAMES */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="font-display text-xl sm:text-2xl text-crt mb-2">
          FLAGSHIP TITLES
        </h2>
        <p className="font-body text-lg text-paper/70 mb-12 max-w-2xl">
          Three worlds, one forge. Every cover sprite below is generated
          straight from the game's own title.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {games.map((game) => (
            <PixelPanel key={game.id} className="p-6 flex flex-col">
              <PixelSprite seed={game.title} className="w-full h-40 mb-5" />

              <span
                className={`font-display text-[10px] px-2 py-1 self-start mb-3 ${STATUS_STYLE[game.status]}`}
              >
                {game.status}
              </span>

              <h3 className="font-display text-sm text-paper mb-2">
                {game.title}
              </h3>
              <p className="font-body text-lg text-crt mb-3">{game.tagline}</p>
              <p className="font-body text-base text-paper/80 mb-6 grow">
                {game.description}
              </p>

              <div className="flex gap-3">
                <PixelButton to="/store" variant="green" className="text-[10px]">
                  Play Now
                </PixelButton>
                <PixelButton to="/gallery" variant="purple" className="text-[10px]">
                  Learn More
                </PixelButton>
              </div>
            </PixelPanel>
          ))}
        </div>
      </section>

      {/* CAREERS CTA */}
      <section className="border-t-4 border-crt bg-void-soft">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="font-display text-lg sm:text-xl text-paper mb-4">
            JOIN THE QUEST
          </h2>
          <p className="font-body text-lg text-paper/80 mb-8 max-w-xl mx-auto">
            We're a small crew looking for pixel artists, engineers, and
            sound designers who'd rather ship something weird and good than
            something safe and forgettable.
          </p>
          <PixelButton to="/careers" variant="magenta">
            View Open Roles
          </PixelButton>
        </div>
      </section>
    </div>
  );
}
