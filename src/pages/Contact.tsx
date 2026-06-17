import { useState, type FormEvent } from "react";
import PixelButton from "../components/PixelButton";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // No backend is wired up in this scaffold — replace with a real
    // request (fetch/axios to your API, or a form service) when ready.
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-display text-2xl text-crt mb-2">CONTACT</h1>
      <p className="font-body text-lg text-paper/70 mb-10">
        Send a transmission to the forge. We read every message.
      </p>

      {/* Terminal window */}
      <div className="border-4 border-crt pixel-shadow bg-void-soft">
        {/* Title bar */}
        <div className="flex items-center justify-between bg-purple border-b-4 border-crt px-4 py-2">
          <span className="font-display text-[10px] text-paper">
            FORGE_TERMINAL.exe
          </span>
          <div className="flex gap-2">
            <span className="w-3 h-3 bg-crt inline-block" />
            <span className="w-3 h-3 bg-amber inline-block" />
            <span className="w-3 h-3 bg-magenta inline-block" />
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-10">
              <p className="font-display text-sm text-crt mb-4">
                MESSAGE RECEIVED
              </p>
              <p className="font-body text-lg text-paper/80 mb-8">
                The forge will reply within 2–3 business days.
              </p>
              <PixelButton variant="purple" onClick={reset}>
                Send Another
              </PixelButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="font-body text-lg text-crt block mb-2">
                  &gt; NAME
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-void border-2 border-paper/40 focus:border-crt text-paper font-body text-lg px-3 py-2 outline-none"
                  placeholder="Type here..."
                />
              </div>

              <div>
                <label htmlFor="email" className="font-body text-lg text-crt block mb-2">
                  &gt; EMAIL
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-void border-2 border-paper/40 focus:border-crt text-paper font-body text-lg px-3 py-2 outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="font-body text-lg text-crt block mb-2">
                  &gt; MESSAGE
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-void border-2 border-paper/40 focus:border-crt text-paper font-body text-lg px-3 py-2 outline-none resize-none"
                  placeholder="Say something to the forge..."
                />
              </div>

              <PixelButton type="submit" variant="green" className="w-full text-center">
                Transmit Message
              </PixelButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
