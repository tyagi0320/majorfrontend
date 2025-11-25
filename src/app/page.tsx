"use client";

import FeatureCard from "@/components/FeatureCard";
import { MessageSquare,  Brain,  Moon,  ScanSearch, Mic ,  BrainCircuit, Leaf,  } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: MessageSquare,
      title: "Talk To Me",
      subtitle: "Your safe space to talk and feel heard.",
      href: "/chatbot",
    },
    {
      icon: ScanSearch,
      title: "Discover More",
      subtitle: "Trusted information and research, made simple.",
      href: "/sentiment-analysis",
    },
    {
      icon: Brain,
      title: "Well-Being Assessment",
      subtitle: "Understand your emotional well-being with a gentle, guided assessment.",
      href: "/depression-analysis",
    },
    {
      icon: Mic,
      title: "Vocal Emotion Detector",
      subtitle: "Voice-based Mood & Emotional State Detection",
    },
    {
      icon: Leaf,
      title: "Rest",
      subtitle: "Embrace calm and restoration",
      href: "/rest",

    },
    {
      icon: BrainCircuit,
      title: "Mental Wellness Game Suite",
      subtitle: "Scientifically inspired games for stress & cognitive clarity",
      href: "/breathe-test",
    },
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-6 py-12 overflow-hidden">
      {/* Main content container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Heading Section */}
        <div className="text-center mb-16 space-y-3">
          <h1 className="text-5xl md:text-6xl font-light text-[#3A4F3A] tracking-tight leading-tight">
            NeuroWell: AI-driven Mental Health Analysis Tool
          </h1>
          <p className="text-lg font-light text-[#6B8E6B] tracking-wide">
            Choose a space that feels right for you.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              subtitle={feature.subtitle}
              href={feature.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
