import { Link } from "react-router-dom";
import Logo from "./Logo";

const QUICK_LINKS = [
  { to: "/store", label: "Store" },
  { to: "/gallery", label: "Gallery" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

const CHANNELS = ["Twitch", "Discord", "Itch.io", "Bluesky"];

export default function Footer() {
  return (
    <footer className="border-t-4 border-crt bg-void mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <Logo />
          <p className="font-body text-base mt-4 text-paper/80 max-w-xs">
            An indie studio forging retro-styled games, one pixel at a time.
            Founded 2018.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xs text-crt mb-4">Navigate</h3>
          <ul className="space-y-2 font-body text-lg">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-crt">
                  &gt; {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs text-crt mb-4">Follow the Forge</h3>
          <ul className="space-y-2 font-body text-lg">
            {CHANNELS.map((channel) => (
              <li key={channel} className="text-paper/80 hover:text-crt cursor-default">
                &gt; {channel}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-void-soft max-w-6xl mx-auto px-4 py-4">
        <p className="font-body text-base text-paper/60">
          &copy; 2026 PixelForge Studios. All rights reserved
          <span className="blink">_</span>
        </p>
      </div>
    </footer>
  );
}
