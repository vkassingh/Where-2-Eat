"use client";
import { useState, useRef } from "react";
import Image from "next/image";

interface Restaurant {
  name: string;
  cuisine: string;
  distance: string;
  img: string;
}

const RESTAURANTS: Restaurant[] = [
  { name: "Rafeek's Authentic", cuisine: "North Indian", distance: "0.8 km away", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDB5MhewtML-nYTKFDITbErigvFre9v8jqxak0Lsod26aYLggrmfaWbS31_eSTbVBRCt32JeAhhYtO9dvrzqTlfOS6UzEPGPGreCTAeGLARFhmIV3hRHCxqVyZxi7S8TAugvXORJfU-5aQ2B-NOPgls5g7XRFBbB1ey7KBqfEBogbr38atDZK8iKO-jgb9d44OVLQRVcNJPgQrDtsiqWMipgxzNvXJyZQNC0iYw0Den7yCJmmyI2cJP5SJ6QN2NUJaW8224e1aD8iQo" },
  { name: "The Castle", cuisine: "Fine Dining", distance: "1.2 km away", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqNOIgSUw_69gcqe8mPc-VOMmueNFpvjFcEJVFVupwxj2ybGin0AxTwMw3-MqOhQlGUyi_ds7EP0cZz_ewcqvLv83K6K608vagpPlyz9pvsDip8YE1AhDj1zcSEKXlTpe2OxYPeUslabINdUjholMIc1Ni_ww24qXzP5YzVLysgZCn8uMg3KVvljaChhAaFt2Vae58nRsgIoksbFjOiuflMEgjhI9YLRttRRMEaNj1gIg9RI2bYPKuJVjwAf3GDF__uXMndq6K8suk" },
  { name: "Manisha", cuisine: "Quick Bites", distance: "0.3 km away", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0uGG__WdwWYnLQjCH6AQYSxHX6lbSpHzQsRyDq5gHx6rWR1YxRW6lhPfN71pvSR3Za8LWZGXONRtR1f88oyiKYo-XSsq0PTcBZ9VTzAiBC4ji0KonM_VD6cxSWt4aRTep_sQbFluf1yhozvg6WnNXdik11J6a0YpJWwGU3xwSyfAxVcpQn1OgXj3xUbueZKfLBb2uq7FlGI8z6Czz2cZp5TlsZUlo5xb5PXwp13xmtRXWtvaMocnvD-0WQk-Um_gt_mRU_LluhRIr" },
  { name: "Chokhi Dhani", cuisine: "Rajasthani", distance: "2.1 km away", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATgINI8UQI9vHipaPIh1fbOxh651Yj4Sc4PKqyEMTwao4qtkHgFpf9fcJ-8hWyMC1elsJeqAfA_bUD8G2T688GP4VwgUJQ7hYZOA8pn8qo7VfoSWilXX7JZyBWIyw07dmrmiU44f8julp-8tNzS9EDKJ6tOCKC45D2OjeGAEQ2BELUi42pqiWki5ZPbRjuiu4eyRs_mO5d4KzU7MalZe7BYHKR1tcsnAz833H25xJHXdkYsJD1e6c1kzLPm5I7XzMiBODl5j01aId8" },
  { name: "Bukhara", cuisine: "North Indian", distance: "1.5 km away", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80" },
  { name: "Indian Accent", cuisine: "Modern Indian", distance: "3.0 km away", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80" },
  { name: "Karim's", cuisine: "Mughlai", distance: "1.8 km away", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80" },
];

const SWIPE_THRESHOLD = 100;

export default function SwipeCards() {
  const [cards, setCards] = useState(RESTAURANTS);
  const [gone, setGone] = useState<"left" | "right" | null>(null);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const startPos = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const rotation = offset.x / 18;
  const likeOpacity = Math.min(Math.max(offset.x / 80, 0), 1);
  const nopeOpacity = Math.min(Math.max(-offset.x / 80, 0), 1);

  function onDragStart(clientX: number, clientY: number) {
    setDragging(true);
    startPos.current = { x: clientX, y: clientY };
  }

  function onDragMove(clientX: number, clientY: number) {
    if (!dragging) return;
    setOffset({
      x: clientX - startPos.current.x,
      y: clientY - startPos.current.y,
    });
  }

  function onDragEnd() {
    if (!dragging) return;
    setDragging(false);
    if (offset.x > SWIPE_THRESHOLD) {
      swipe("right");
    } else if (offset.x < -SWIPE_THRESHOLD) {
      swipe("left");
    } else {
      setOffset({ x: 0, y: 0 });
    }
  }

  function swipe(dir: "left" | "right") {
    setGone(dir);
    setTimeout(() => {
      setCards((prev) => prev.slice(1));
      setGone(null);
      setOffset({ x: 0, y: 0 });
    }, 350);
  }

  function reset() {
    setCards(RESTAURANTS);
    setOffset({ x: 0, y: 0 });
    setGone(null);
  }

  if (cards.length === 0) {
    return (
      <div className="relative h-[500px] w-full flex flex-col items-center justify-center gap-4 bg-[#f6f3f2] rounded-[32px] border border-[#e5e2e1]">
        <span className="text-5xl">🍽️</span>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[20px] font-bold text-[#1c1b1b]">
          You&apos;ve seen them all!
        </p>
        <p className="text-sm text-[#5c403a]">Ready to create a real lobby?</p>
        <button
          onClick={reset}
          className="mt-2 gradient-button text-white px-6 py-2 rounded-full font-bold text-sm shadow-md"
        >
          Start over
        </button>
      </div>
    );
  }

  const top = cards[0];
  const next = cards[1];

  const flyX = gone === "right" ? 600 : gone === "left" ? -600 : offset.x;
  const flyY = gone ? offset.y - 100 : offset.y;
  const flyRot = gone === "right" ? 30 : gone === "left" ? -30 : rotation;

  return (
    <div className="relative h-[500px] w-full select-none">

      {/* Card behind (next) */}
      {next && (
        <div
          className="absolute inset-0 bg-white rounded-[32px] overflow-hidden card-shadow border border-[#e5e2e1] flex flex-col"
          style={{
            transform: `translateY(${Math.max(16 - Math.abs(offset.x) / 8, 4)}px) scale(${Math.min(0.95 + Math.abs(offset.x) / 2000, 1)})`,
            opacity: Math.min(0.5 + Math.abs(offset.x) / 300, 1),
            transition: dragging ? "none" : "transform 0.3s ease, opacity 0.3s ease",
            zIndex: 0,
          }}
        >
          <div className="relative h-4/5">
            <Image src={next.img} alt={next.name} fill className="object-cover" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-6 text-white">
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[28px] leading-[34px] font-bold tracking-[-0.01em]">
                {next.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">{next.cuisine}</span>
                <span className="text-xs opacity-80">• {next.distance}</span>
              </div>
            </div>
          </div>
          <div className="p-6 flex items-center justify-between">
            <div className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1]" />
            <div className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1]" />
          </div>
        </div>
      )}

      {/* Top card (draggable) */}
      <div
        ref={cardRef}
        className="absolute inset-0 bg-white rounded-[32px] overflow-hidden card-shadow border border-[#e5e2e1] flex flex-col cursor-grab active:cursor-grabbing"
        style={{
          transform: `translate(${flyX}px, ${flyY}px) rotate(${flyRot}deg)`,
          transition: dragging ? "none" : "transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
          zIndex: 1,
          touchAction: "none",
        }}
        onMouseDown={(e) => onDragStart(e.clientX, e.clientY)}
        onMouseMove={(e) => onDragMove(e.clientX, e.clientY)}
        onMouseUp={onDragEnd}
        onMouseLeave={onDragEnd}
        onTouchStart={(e) => onDragStart(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => onDragMove(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={onDragEnd}
      >
        {/* LIKE stamp */}
        <div
          className="absolute top-8 left-6 z-10 border-4 border-[#006a35] text-[#006a35] rounded-xl px-3 py-1 font-black text-2xl tracking-widest rotate-[-20deg]"
          style={{ opacity: likeOpacity }}
        >
          LIKE
        </div>
        {/* NOPE stamp */}
        <div
          className="absolute top-8 right-6 z-10 border-4 border-[#ba1a1a] text-[#ba1a1a] rounded-xl px-3 py-1 font-black text-2xl tracking-widest rotate-[20deg]"
          style={{ opacity: nopeOpacity }}
        >
          NOPE
        </div>

        <div className="relative h-4/5 pointer-events-none">
          <Image src={top.img} alt={top.name} fill className="object-cover" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6 text-white">
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-[28px] leading-[34px] font-bold tracking-[-0.01em]">
              {top.name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">{top.cuisine}</span>
              <span className="text-xs opacity-80">• {top.distance}</span>
            </div>
          </div>
        </div>

        <div className="p-6 flex items-center justify-between">
          <button
            className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1] flex items-center justify-center text-[#ba1a1a] hover:scale-110 transition-transform"
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); swipe("left"); }}
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <button
            className="w-14 h-14 rounded-full bg-[#e5e2e1] border border-[#e5e2e1] flex items-center justify-center text-[#006a35] hover:scale-110 transition-transform"
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); swipe("right"); }}
          >
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
          </button>
        </div>
      </div>
    </div>
  );
}
