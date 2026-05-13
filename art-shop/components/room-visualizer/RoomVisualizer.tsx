"use client";

import { useState } from "react";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/context/LanguageContext";

type RoomId = "living" | "dining" | "office" | "hotel";
type Tone = "warm" | "cool" | "neutral";
type Style = "modern" | "classic" | "minimal";

interface Room {
  id: RoomId;
  image: string;
}

const ROOMS: Room[] = [
  {
    id: "living",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
  },
  {
    id: "dining",
    image:
      "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=900&q=80",
  },
  {
    id: "office",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
  },
  {
    id: "hotel",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&q=80",
  },
];

export function RoomVisualizer() {
  const { t } = useLanguage();
  const rv = t.room;

  const [selectedRoom, setSelectedRoom] = useState<Room>(ROOMS[0]);
  const [tone, setTone] = useState<Tone>("warm");
  const [style, setStyle] = useState<Style>("modern");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const roomLabels: Record<RoomId, string> = {
    living: rv.rooms.living,
    dining: rv.rooms.dining,
    office: rv.rooms.office,
    hotel: rv.rooms.hotel,
  };

  const toneOptions: { value: Tone; label: string }[] = [
    { value: "warm", label: rv.tones.warm },
    { value: "cool", label: rv.tones.cool },
    { value: "neutral", label: rv.tones.neutral },
  ];

  const styleOptions: { value: Style; label: string }[] = [
    { value: "modern", label: rv.styles.modern },
    { value: "classic", label: rv.styles.classic },
    { value: "minimal", label: rv.styles.minimal },
  ];

  async function handleCurate() {
    setLoading(true);
    setSuggestion(null);
    try {
      const roomName = roomLabels[selectedRoom.id];
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `I'm decorating a ${roomName.toLowerCase()} with ${tone} colour tones and a ${style} interior style. Please recommend the most suitable type of original artwork from the artist's collection (choose from: oil painting, textile art, watercolour, or mixed media). Describe the ideal size, subject matter, colour palette, and why it suits this space in 3–4 sentences. End with one clear, specific artwork recommendation.`,
            },
          ],
        }),
      });
      const data = await res.json();
      setSuggestion(data.reply);
    } catch {
      setSuggestion(
        "Unable to generate a suggestion right now. Please try again or ask the art consultant."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-stone-900 text-stone-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-brand-400 text-xs uppercase tracking-[0.25em] mb-3">
            AI Curator
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">{rv.title}</h2>
          <p className="text-stone-400 max-w-xl mx-auto leading-relaxed">
            {rv.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left column — room preview */}
          <div className="space-y-5">
            {/* Main room image with artwork overlay */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedRoom.image}
                alt={roomLabels[selectedRoom.id]}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {/* Simulated artwork on the wall */}
              <div className="absolute top-[12%] left-[28%] w-[30%] aspect-[3/4] rounded shadow-2xl border-[3px] border-white/50 bg-gradient-to-br from-stone-800/80 to-stone-600/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <Sparkles className="w-5 h-5 text-white/60 mb-1.5" />
                <p className="text-white/60 text-[9px] uppercase tracking-widest text-center px-1 leading-tight">
                  Your<br />artwork<br />here
                </p>
              </div>
              {/* Room label badge */}
              <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-xs font-medium">
                  {roomLabels[selectedRoom.id]}
                </span>
              </div>
            </div>

            {/* Room type thumbnails */}
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider mb-2.5">
                {rv.roomType}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {ROOMS.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      selectedRoom.id === room.id
                        ? "border-brand-400 ring-2 ring-brand-400/30 scale-105"
                        : "border-stone-700 opacity-55 hover:opacity-80 hover:border-stone-500"
                    }`}
                    title={roomLabels[room.id]}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.image}
                      alt={roomLabels[room.id]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-1">
                      <span className="text-[8px] text-white uppercase tracking-wide leading-tight">
                        {roomLabels[room.id]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — preferences + AI result */}
          <div className="space-y-6">
            {/* Colour tone selector */}
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider mb-2.5">
                {rv.colorTone}
              </p>
              <div className="flex gap-2">
                {toneOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setTone(value)}
                    className={`flex-1 py-2.5 rounded-full text-sm font-medium border transition-all ${
                      tone === value
                        ? "bg-brand-500 border-brand-500 text-white shadow-md"
                        : "border-stone-600 text-stone-400 hover:border-stone-400 hover:text-stone-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Style selector */}
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider mb-2.5">
                {rv.style}
              </p>
              <div className="flex gap-2">
                {styleOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setStyle(value)}
                    className={`flex-1 py-2.5 rounded-full text-sm font-medium border transition-all ${
                      style === value
                        ? "bg-brand-500 border-brand-500 text-white shadow-md"
                        : "border-stone-600 text-stone-400 hover:border-stone-400 hover:text-stone-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Curator CTA */}
            <button
              onClick={handleCurate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-full font-medium text-sm transition-all shadow-lg hover:shadow-brand-500/30"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {rv.curating}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  {rv.curate}
                </>
              )}
            </button>

            {/* Curator result */}
            {suggestion && (
              <div className="bg-stone-800/80 rounded-2xl p-5 border border-stone-700 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                  <span className="text-brand-400 text-xs uppercase tracking-wider font-medium">
                    {rv.recommendation}
                  </span>
                </div>
                <p className="text-stone-300 text-sm leading-relaxed">{suggestion}</p>
                <a
                  href="/artworks"
                  className="inline-flex items-center gap-1.5 mt-4 text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors"
                >
                  {rv.browseCollection}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Placeholder state */}
            {!suggestion && !loading && (
              <div className="rounded-2xl border border-dashed border-stone-700 p-6 text-center">
                <Sparkles className="w-6 h-6 text-stone-600 mx-auto mb-2" />
                <p className="text-stone-500 text-sm">
                  Select your room, tone & style, then click the AI Curator button.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
