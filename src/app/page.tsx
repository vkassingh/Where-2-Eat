"use client";
import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

const SignupModal = dynamic(() => import("@/components/SignupModal"), { ssr: false });

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* ── TOP APP BAR ── */}
      <nav
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        className="bg-[#fcfcfc]/90 backdrop-blur-md sticky top-0 border-b border-orange-100 shadow-[0_4px_20px_-10px_rgba(255,77,45,0.1)] z-50"
      >
        <div className="flex justify-between items-center px-6 py-4 max-w-[1200px] mx-auto w-full">
          <span className="text-2xl font-black tracking-tighter text-orange-600">Where2Eat</span>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#b51c00] text-white px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity active:scale-95 duration-150"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main className="max-w-[480px] mx-auto px-6 py-12 flex flex-col gap-12">

        {/* ── HERO ── */}
        <header className="text-center space-y-4">
          <h1
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "40px", lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: 800 }}
          >
            Tinder for restaurants. End the &apos;where to eat&apos; debate in 60 seconds.
          </h1>
          <p className="text-[18px] leading-[28px] text-[#5c403a] px-4">
            Stop scrolling Yelp. Start swiping food. Match with your group and eat better, faster.
          </p>
          <div className="pt-4">
            <button
              onClick={() => setShowModal(true)}
              className="gradient-button text-white px-10 py-4 rounded-full font-bold text-[20px] leading-[26px] shadow-lg active:scale-95 transition-transform"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Create a lobby
            </button>
          </div>
        </header>

        {/* ── SWIPE CARD DEMO ── */}
        <section className="swipe-card-stack flex flex-col gap-8">
          <div className="relative h-[500px] w-full">
            {/* Top card */}
            <div className="absolute inset-0 bg-white rounded-[32px] overflow-hidden card-shadow border border-[#e5e2e1] flex flex-col">
              <div className="relative h-4/5">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB5MhewtML-nYTKFDITbErigvFre9v8jqxak0Lsod26aYLggrmfaWbS31_eSTbVBRCt32JeAhhYtO9dvrzqTlfOS6UzEPGPGreCTAeGLARFhmIV3hRHCxqVyZxi7S8TAugvXORJfU-5aQ2B-NOPgls5g7XRFBbB1ey7KBqfEBogbr38atDZK8iKO-jgb9d44OVLQRVcNJPgQrDtsiqWMipgxzNvXJyZQNC0iYw0Den7yCJmmyI2cJP5SJ6QN2NUJaW8224e1aD8iQo"
                  alt="Modern interior of a bustling Indian restaurant"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 text-white">
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[28px] leading-[34px] font-bold tracking-[-0.01em]">
                    Rafeek&apos;s Authentic
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">North Indian</span>
                    <span className="text-xs opacity-80">• 0.8 km away</span>
                  </div>
                </div>
              </div>
              <div className="p-6 flex items-center justify-between">
                <button className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1] flex items-center justify-center text-[#ba1a1a] hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">close</span>
                </button>
                <button className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1] flex items-center justify-center text-[#006a35] hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </button>
              </div>
            </div>
            {/* Card peek behind */}
            <div className="absolute inset-0 -z-10 translate-y-4 scale-95 opacity-50 bg-white rounded-[32px] card-shadow border border-[#e5e2e1]" />
          </div>

          {/* Feature pills */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-[#f6f3f2] p-4 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#ffdad3] flex items-center justify-center text-[#b51c00]">
                <span className="material-symbols-outlined">group</span>
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.05em]">Invite Friends</p>
                <p className="text-xs text-[#5c403a]">Sync tastes in real-time.</p>
              </div>
            </div>
            <div className="bg-[#f6f3f2] p-4 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#febb0f] flex items-center justify-center text-[#6c4d00]">
                <span className="material-symbols-outlined">restaurant</span>
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.05em]">Local Favorites</p>
                <p className="text-xs text-[#5c403a]">Sawai Madhopur top spots.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── RESTAURANT GRID (Bento) ── */}
        <section className="space-y-6">
          <h2
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            className="text-[28px] leading-[34px] font-bold tracking-[-0.01em] px-2"
          >
            Trending in Sawai Madhopur
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="bg-white p-4 rounded-3xl card-shadow border border-[#e5e2e1] space-y-2">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqNOIgSUw_69gcqe8mPc-VOMmueNFpvjFcEJVFVupwxj2ybGin0AxTwMw3-MqOhQlGUyi_ds7EP0cZz_ewcqvLv83K6K608vagpPlyz9pvsDip8YE1AhDj1zcSEKXlTpe2OxYPeUslabINdUjholMIc1Ni_ww24qXzP5YzVLysgZCn8uMg3KVvljaChhAaFt2Vae58nRsgIoksbFjOiuflMEgjhI9YLRttRRMEaNj1gIg9RI2bYPKuJVjwAf3GDF__uXMndq6K8suk"
                  alt="Rajasthani Thali"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <p className="text-sm font-bold tracking-[0.05em]">The Castle</p>
              <p className="text-xs text-[#5c403a]">Fine Dining</p>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-4 rounded-3xl card-shadow border border-[#e5e2e1] space-y-2">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0uGG__WdwWYnLQjCH6AQYSxHX6lbSpHzQsRyDq5gHx6rWR1YxRW6lhPfN71pvSR3Za8LWZGXONRtR1f88oyiKYo-XSsq0PTcBZ9VTzAiBC4ji0KonM_VD6cxSWt4aRTep_sQbFluf1yhozvg6WnNXdik11J6a0YpJWwGU3xwSyfAxVcpQn1OgXj3xUbueZKfLBb2uq7FlGI8z6Czz2cZp5TlsZUlo5xb5PXwp13xmtRXWtvaMocnvD-0WQk-Um_gt_mRU_LluhRIr"
                  alt="Street food snacks"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <p className="text-sm font-bold tracking-[0.05em]">Manisha</p>
              <p className="text-xs text-[#5c403a]">Quick Bites</p>
            </div>
            {/* Wide card — Chokhi Dhani */}
            <div className="col-span-2 bg-[#ffdea4] text-[#261900] p-6 rounded-3xl flex items-center justify-between overflow-hidden relative">
              <div className="relative z-10 space-y-1">
                <p className="text-xs font-bold tracking-[0.05em] opacity-80">AUTHENTIC EXPERIENCE</p>
                <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[20px] leading-[26px] font-bold">
                  Chokhi Dhani
                </h4>
                <p className="text-[16px] leading-[24px] max-w-[200px]">
                  Traditional Rajasthani hospitality &amp; culture.
                </p>
              </div>
              <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATgINI8UQI9vHipaPIh1fbOxh651Yj4Sc4PKqyEMTwao4qtkHgFpf9fcJ-8hWyMC1elsJeqAfA_bUD8G2T688GP4VwgUJQ7hYZOA8pn8qo7VfoSWilXX7JZyBWIyw07dmrmiU44f8julp-8tNzS9EDKJ6tOCKC45D2OjeGAEQ2BELUi42pqiWki5ZPbRjuiu4eyRs_mO5d4KzU7MalZe7BYHKR1tcsnAz833H25xJHXdkYsJD1e6c1kzLPm5I7XzMiBODl5j01aId8"
                  alt="Traditional Indian patterns"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        className="bg-zinc-50 py-12 px-6 mt-auto border-t border-zinc-200 text-sm"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1200px] mx-auto w-full">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-lg font-bold text-orange-600">Where2Eat</span>
            <p className="text-zinc-500">© 2024 Where2Eat. Stop searching, start eating.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors hover:underline decoration-orange-500 underline-offset-4">Privacy Policy</a>
            <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors hover:underline decoration-orange-500 underline-offset-4">Terms of Service</a>
            <a href="https://reddit.com/r/where2eat" className="text-orange-600 font-semibold hover:underline decoration-orange-500 underline-offset-4">Reddit Community</a>
            <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors hover:underline decoration-orange-500 underline-offset-4">Contact</a>
          </div>
        </div>
      </footer>

      {/* ── MODAL ── */}
      {showModal && <SignupModal onClose={() => setShowModal(false)} />}
    </>
  );
}
