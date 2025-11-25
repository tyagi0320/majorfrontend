"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  BrainCircuit,
  Timer,
  Activity,
  Zap,
  CheckCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";

/* ----------------------------------------------
   HELPER FUNCTIONS FOR INTERPRETATION
------------------------------------------------*/

function interpretReactionTime(ms: number) {
  if (ms < 350)
    return {
      level: "Excellent Focus",
      message:
        "Your reaction time suggests sharp cognitive response and low stress.",
    };
  if (ms < 450)
    return {
      level: "Normal",
      message:
        "Your reaction time is in a healthy range. Mild stress might slightly affect it.",
    };
  if (ms < 600)
    return {
      level: "Slowed Response",
      message:
        "Your reaction time indicates possible mental fatigue or stress load.",
    };
  return {
    level: "High Cognitive Stress",
    message:
      "Your reactions are significantly delayed. Stress or exhaustion may be affecting you.",
  };
}

function interpretMemoryScore(score: number) {
  if (score >= 4)
    return {
      level: "Strong Working Memory",
      message:
        "Your memory span is excellent, suggesting good mental clarity and low stress load.",
    };
  if (score >= 3)
    return {
      level: "Average",
      message:
        "Your memory is functioning normally. Mild stress may impact performance.",
    };
  if (score >= 2)
    return {
      level: "Below Average",
      message:
        "Your memory span is reduced. Stress or cognitive overload may be factors.",
    };
  return {
    level: "Impaired Memory",
    message:
      "Your memory performance suggests significant stress or fatigue.",
  };
}

/* ----------------------------------------------
   MAIN PAGE COMPONENT
------------------------------------------------*/

export default function WellnessTests() {
  return (
    <div className="relative min-h-screen w-full px-6 py-12 overflow-auto">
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
      <div className="text-center space-y-3 mt-10">
        <div className="w-20 h-20 bg-[#b8d4c6] rounded-full flex items-center justify-center mx-auto">
          <BrainCircuit className="w-10 h-10 text-[#6b7d72]" />
        </div>
        <h1 className="text-5xl md:text-6xl font-light text-[#3A4F3A]">
          Mental Wellness Game Suite
        </h1>
        <p className="text-lg font-light text-[#6B8E6B]">
          Scientifically inspired games for stress & cognitive clarity
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-12 space-y-16">
        {/* ===========================
              TEST 1: REACTION TIME
           =========================== */}
        <ReactionTimeTest />

        {/* ===========================
              TEST 2: BREATHING RHYTHM
           =========================== */}
        <VisualFocusTest/>

        {/* ===========================
              TEST 3: MEMORY SPAN
           =========================== */}
        <MemorySpanTest />
      </div>
    </div>
  );
}

/*TEST 1: REACTION TIME TEST*/

function ReactionTimeTest() {
  const [waiting, setWaiting] = useState(false);
  const [canClick, setCanClick] = useState(false);
  const [start, setStart] = useState(0);
  const [reaction, setReaction] = useState<number | null>(null);

  const startTest = () => {
    setReaction(null);
    setWaiting(true);
    const delay = Math.random() * 2500 + 1500;

    setTimeout(() => {
      setWaiting(false);
      setCanClick(true);
      setStart(performance.now());
    }, delay);
  };

  const handleClick = () => {
    if (!canClick) {
      setWaiting(false);
      setReaction(-1);
      return;
    }
    const time = performance.now() - start;
    setReaction(time);
    setCanClick(false);
  };

  const result =
    reaction !== null && reaction !== -1 ? interpretReactionTime(reaction) : null;

  return (
    <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm space-y-6">
      <h2 className="text-2xl font-light text-[#3A4F3A] flex items-center gap-2">
        <Zap className="w-6 h-6 text-[#6b7d72]" />
        Reaction Time Test
      </h2>

      <p className="text-[#6B8E6B] font-light">
        Test how quickly you respond — stress slows down your neural reaction.
      </p>

      <div
        onClick={handleClick}
        className={`w-full h-40 rounded-xl flex items-center justify-center text-xl font-light cursor-pointer transition ${
          canClick
            ? "bg-green-200"
            : waiting
            ? "bg-yellow-200 animate-pulse"
            : "bg-[#b8d4c6]"
        }`}
      >
        {canClick
          ? "CLICK NOW!"
          : waiting
          ? "Wait for Green…"
          : "Start Test"}
      </div>

      <button
        onClick={startTest}
        className="w-full py-3 rounded-full bg-[#b8d4c6] hover:bg-[#a8c4b6] text-[#2A3F2A] font-light shadow-md"
      >
        Start Reaction Test
      </button>

      {/* Result */}
      {reaction !== null && (
        <div className="bg-white/70 p-4 rounded-xl">
          {reaction === -1 ? (
            <p className="text-red-600">You clicked too early!</p>
          ) : (
            <>
              <p className="text-2xl text-[#3A4F3A] font-light">
                {Math.round(reaction)} ms
              </p>
              <p className="font-light text-[#3A4F3A]">{result?.message}</p>
            </>
          )}
        </div>
      )}

      <p className="text-xs text-[#6B8E6B] italic">
        *High stress commonly slows reaction time.
      </p>
    </div>
  );
}
/* TEST 2: VISUAL FOCUS & DISTRACTION CONTROL TEST-*/

function VisualFocusTest() {
  const words = ["RED", "BLUE", "GREEN", "YELLOW"];
  const colors = ["red", "blue", "green", "yellow"];

  const [currentWord, setCurrentWord] = useState("");
  const [currentColor, setCurrentColor] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [started, setStarted] = useState(false);

  const TOTAL_ROUNDS = 6;

  const newRound = () => {
    const word = words[Math.floor(Math.random() * words.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    setCurrentWord(word);
    setCurrentColor(color);
  };

  const startTest = () => {
    setScore(0);
    setRound(0);
    setStarted(true);
    newRound();
  };

  const handleAnswer = (color: string) => {
    if (color === currentColor) {
      setScore((prev) => (prev ?? 0) + 1);
    }

    if (round + 1 === TOTAL_ROUNDS) {
      setStarted(false);
    } else {
      setRound((r) => r + 1);
      newRound();
    }
  };

  const interpretation =
    score !== null
      ? score >= 5
        ? "Excellent focus and low cognitive interference."
        : score >= 3
        ? "Average attention control; mild stress interference detected."
        : "High distraction and stress impact on attention."
      : null;

  return (
    <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm space-y-6">
      <h2 className="text-2xl font-light text-[#3A4F3A] flex items-center gap-2">
        <BrainCircuit className="w-6 h-6 text-[#6b7d72]" />
        Visual Focus & Distraction Test
      </h2>

      <p className="text-[#6B8E6B] font-light">
        Click the COLOR of the word, not the word itself.
      </p>

      <div className="text-center text-5xl font-bold h-24 flex items-center justify-center">
        {started ? (
          <span style={{ color: currentColor }}>{currentWord}</span>
        ) : (
          "Press Start"
        )}
      </div>

      {!started && (
        <button
          onClick={startTest}
          className="w-full py-3 rounded-full bg-[#b8d4c6] hover:bg-[#a8c4b6] text-[#2A3F2A] font-light shadow-md"
        >
          Start Focus Test
        </button>
      )}

      {started && (
        <div className="grid grid-cols-2 gap-3">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => handleAnswer(c)}
              className="py-3 rounded-xl bg-white/60 shadow-sm hover:bg-[#b8d4c6]"
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {score !== null && !started && (
        <div className="bg-white/70 p-4 rounded-xl text-center space-y-2">
          <p className="text-3xl text-[#3A4F3A] font-light">
            {score}/{TOTAL_ROUNDS} Correct
          </p>
          <p className="font-light text-[#3A4F3A]">{interpretation}</p>
        </div>
      )}

      <p className="text-xs text-[#6B8E6B] italic">
        *High accuracy reflects strong attention control and lower stress impact.
      </p>
    </div>
  );
}


/*TEST 3: MEMORY SPAN TEST (FIXED - TRUE MEMORY)*/

function MemorySpanTest() {
  const [sequence, setSequence] = useState<string[]>([]);
  const [userInput, setUserInput] = useState<string[]>([]);
  const [score, setScore] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);

  const letters = "A@Z5EF3HIJ#L";
  const DISPLAY_TIME = 4000; // 4 seconds

  const startTest = () => {
    const seq = Array.from({ length: 7 }, () =>
      letters[Math.floor(Math.random() * letters.length)]
    );

    setSequence(seq);
    setUserInput([]);
    setScore(null);
    setHidden(false);

    // Auto-hide after few seconds
    setTimeout(() => {
      setHidden(true);
    }, DISPLAY_TIME);
  };

  const submitInput = (letter: string) => {
    if (hidden === false) return;

    const newInput = [...userInput, letter];
    setUserInput(newInput);

    if (newInput.length === sequence.length) {
      let correct = 0;
      newInput.forEach((l, i) => {
        if (l === sequence[i]) correct++;
      });
      setScore(correct);
    }
  };

  const result = score !== null ? interpretMemoryScore(score) : null;

  return (
    <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-sm space-y-6">
      <h2 className="text-2xl font-light text-[#3A4F3A] flex items-center gap-2">
        <BrainCircuit className="w-6 h-6 text-[#6b7d72]" />
        Short-Term Memory Span
      </h2>

      <p className="text-[#6B8E6B] font-light">
        Memorize the letters shown. They will disappear shortly.
      </p>

      {/* DISPLAY AREA */}
      <div
        className="text-center text-3xl text-[#3A4F3A] h-20 flex items-center justify-center border-2 border-dashed rounded-xl"
        style={{
          userSelect: "none",
          pointerEvents: "none",
          filter: hidden ? "blur(8px)" : "none",
        }}
      >
        {sequence.length > 0
          ? hidden
            ? "******"
            : sequence.join(" ")
          : "Press Start"}
      </div>

      <button
        onClick={startTest}
        className="w-full py-3 rounded-full bg-[#b8d4c6] hover:bg-[#a8c4b6] text-[#2A3F2A] font-light shadow-md"
      >
        Start Memory Test
      </button>

      {/* INPUT BUTTONS AFTER HIDE */}
      {sequence.length > 0 && hidden && score === null && (
        <div className="grid grid-cols-4 gap-3 mt-4">
          {letters.split("").map((l) => (
            <button
              key={l}
              onClick={() => submitInput(l)}
              className="py-3 rounded-xl bg-white/60 text-[#3A4F3A] shadow-sm hover:bg-[#b8d4c6] transition"
            >
              {l}
            </button>
          ))}
        </div>
      )}

      {/* RESULT */}
      {score !== null && (
        <div className="bg-white/70 p-4 rounded-xl space-y-2 text-center">
          <p className="text-3xl text-[#3A4F3A] font-light">
            {score}/{sequence.length} Correct
          </p>
          <p className="font-light text-[#3A4F3A]">{result?.message}</p>
        </div>
      )}

      <p className="text-xs text-[#6B8E6B] italic">
        *Scores above 5/7 suggest strong memory efficiency and lower cognitive stress impact.
      </p>
    </div>
  );
}
