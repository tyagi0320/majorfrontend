"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Moon, Play, Pause } from "lucide-react";
import Link from "next/link";

interface SoundOption {
  label: string;
  emoji: string;
  file: string; // local file path
  description: string;
}

export default function RestPage() {
  const [currentSound, setCurrentSound] = useState<SoundOption | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  const sounds: SoundOption[] = [
    {
      label: "Alpha Waves – Calm Focus",
      emoji: "🌿",
      file: "/sounds/alpha.mp3",
      description:
        "Soft alpha frequencies for gentle focus, mental clarity, and anxiety reduction.",
    },
    {
      label: "Theta Waves – Deep Relaxation",
      emoji: "🌙",
      file: "/sounds/theta.mp3",
      description:
        "Theta waves promote emotional healing, creativity, and deep meditative calmness.",
    },
    {
      label: "Delta Waves – Sleep Mode",
      emoji: "💤",
      file: "/sounds/delta.mp3",
      description:
        "Slow delta frequencies ideal for sleep, body restoration, and deep rest.",
    },
    {
      label: "Nature Forest Ambience",
      emoji: "🌲",
      file: "/sounds/forest.mp3",
      description: "Forest birds, soft wind, and nature ambience for grounding and peace.",
    },
    {
      label: "Lo-Fi Calm Beats",
      emoji: "🎧",
      file: "/sounds/lofi.mp3",
      description:
        "Chill lo-fi beats designed for relaxation, focus, and emotional ease.",
    },
    {
      label: "Ocean Waves",
      emoji: "🌊",
      file: "/sounds/ocean.mp3",
      description:
        "Slow rhythmic ocean waves that soothe the mind and release tension.",
    },
  ];

  useEffect(() => {
    if (!currentSound || !audioRef.current) return;

    audioRef.current.src = currentSound.file;

    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log("Audio play blocked:", err);
      });
    } else {
      audioRef.current.pause();
    }
  }, [currentSound, isPlaying]);

  const handlePlayPause = (sound: SoundOption) => {
    if (currentSound?.label === sound.label) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentSound(sound);
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative min-h-screen w-full px-6 py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#e4f0e9] to-[#f5faf7] -z-10" />

      {/* Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#3A4F3A] hover:text-[#2A3F2A] group bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
          <span className="font-light">Back to Home</span>
        </Link>
      </div>

      {/* Header */}
      <div className="text-center mt-10 space-y-3">
        <div className="w-20 h-20 bg-[#b8d4c6] rounded-full flex items-center justify-center mx-auto">
          <Moon className="w-10 h-10 text-[#6b7d72]" />
        </div>

        <h1 className="text-5xl md:text-6xl font-light text-[#3A4F3A]">
          Rest & Calmness Space
        </h1>
        <p className="text-lg font-light text-[#6B8E6B] max-w-xl mx-auto">
          Tune your mind to peaceful frequencies designed to relax, restore, and reset.
        </p>
      </div>

      {/* Sound Cards */}
      <div className="max-w-3xl mx-auto mt-14 space-y-8">
        {sounds.map((sound, idx) => (
          <div
            key={idx}
            className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 hover:bg-white/60 transition-all"
          >
            <div className="text-5xl">{sound.emoji}</div>

            <div className="flex-1 space-y-2">
              <h3 className="text-xl font-light text-[#3A4F3A]">{sound.label}</h3>
              <p className="text-[#6B8E6B] text-sm font-light">{sound.description}</p>
            </div>

            <button
              onClick={() => handlePlayPause(sound)}
              className="w-14 h-14 rounded-full bg-[#b8d4c6] hover:bg-[#a8c4b6] text-[#2A3F2A] flex items-center justify-center shadow-md transition"
            >
              {currentSound?.label === sound.label && isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>
          </div>
        ))}
      </div>

      <audio ref={audioRef} preload="auto" />

      {/* Disclaimer */}
      <div className="max-w-2xl mx-auto mt-10 bg-white/40 backdrop-blur-sm border border-[#b8d4c6]/50 rounded-2xl p-6 text-center">
        <p className="text-sm text-[#6B8E6B] font-light">
          *These sounds are for relaxation & mental wellness only, not medical treatment.*
        </p>
      </div>
    </div>
  );
}
