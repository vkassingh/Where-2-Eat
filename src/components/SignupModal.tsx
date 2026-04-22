"use client";
import { useState } from "react";

interface Props {
  onClose: () => void;
}

export default function SignupModal({ onClose }: Props) {
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Sawai Madhopur");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) { setError("Email is required."); return; }
    setLoading(true);
    setError("");
    try {
      await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, city }),
      });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-6"
      id="fake-door-modal"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal card */}
      <div className="relative bg-white w-full max-w-[400px] rounded-[32px] p-8 card-shadow border border-[#e5e2e1] animate-fadeIn">
        <div className="flex justify-end mb-4">
          <button className="text-[#5c403a] hover:text-[#1c1b1b] transition-colors" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {submitted ? (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-[#ffdad3] rounded-full flex items-center justify-center mx-auto text-[#b51c00]">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <div className="space-y-2">
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[28px] leading-[34px] font-bold tracking-[-0.01em]">
                You&apos;re on the list!
              </h3>
              <p className="text-[#5c403a]">
                We&apos;ll text you the moment Where2Eat goes live in{" "}
                <span className="text-[#b51c00] font-bold">{city}</span>.
              </p>
              <p className="text-sm text-[#906f69]">No spam. Just a text when live.</p>
            </div>
            <button
              onClick={onClose}
              className="w-full gradient-button text-white font-bold h-14 rounded-full shadow-lg"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-[#ffdad3] rounded-full flex items-center justify-center mx-auto text-[#b51c00]">
              <span className="material-symbols-outlined text-4xl">rocket_launch</span>
            </div>
            <div className="space-y-2">
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[28px] leading-[34px] font-bold tracking-[-0.01em]">
                Almost there!
              </h3>
              <p className="text-[#5c403a]">
                We&apos;re currently launching in{" "}
                <span className="text-[#b51c00] font-bold">Sawai Madhopur &amp; Jaipur</span>.
                Join our early access list for your city!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold tracking-[0.05em] text-[#5c403a]">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  placeholder="yourname@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f6f3f2] border-none rounded-xl focus:ring-2 focus:ring-[#b51c00] h-12 px-4 text-sm outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold tracking-[0.05em] text-[#5c403a]">CITY</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#f6f3f2] border-none rounded-xl focus:ring-2 focus:ring-[#b51c00] h-12 px-4 text-sm outline-none cursor-pointer"
                >
                  <option>Sawai Madhopur</option>
                  <option>Jaipur</option>
                  <option>Other</option>
                </select>
              </div>
              {error && <p className="text-[#ba1a1a] text-xs">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full gradient-button text-white font-bold h-14 rounded-full shadow-lg mt-2 disabled:opacity-60 transition-opacity"
              >
                {loading ? "Saving…" : "Get Early Access"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
