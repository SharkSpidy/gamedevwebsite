import PixelButton from "../components/PixelButton";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <h1 className="font-display text-2xl text-magenta mb-6 text-shadow-pixel">
        GAME OVER
      </h1>
      <p className="font-body text-xl text-paper/80 mb-10">
        404 — this level doesn't exist yet.
      </p>
      <PixelButton to="/" variant="green">
        Continue
      </PixelButton>
    </div>
  );
}
