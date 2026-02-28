"use client";

import { useState } from "react";

type PersonalityKey = "cozy" | "sweet" | "zen" | "social";

interface Answer {
  text: string;
  emoji: string;
  personality: PersonalityKey;
}

interface Question {
  text: string;
  answers: Answer[];
}

interface Result {
  name: string;
  coffee: string;
  tagline: string;
}

const questions: Question[] = [
  {
    text: "How do you start your ideal morning?",
    answers: [
      { text: "Wrapped in a blanket with a good book", emoji: "📖", personality: "cozy" },
      { text: "A sweet treat and some upbeat music", emoji: "🎵", personality: "sweet" },
      { text: "Quiet meditation or gentle stretching", emoji: "🧘", personality: "zen" },
      { text: "Catching up with friends or family", emoji: "💬", personality: "social" },
    ],
  },
  {
    text: "What's your ideal weekend activity?",
    answers: [
      { text: "Staying in and watching movies", emoji: "🎬", personality: "cozy" },
      { text: "Trying a new bakery or dessert spot", emoji: "🍰", personality: "sweet" },
      { text: "A solo walk in nature", emoji: "🌿", personality: "zen" },
      { text: "Brunch with a big group", emoji: "🥂", personality: "social" },
    ],
  },
  {
    text: "Choose your perfect reading spot:",
    answers: [
      { text: "A cozy armchair by a fireplace", emoji: "🔥", personality: "cozy" },
      { text: "A cute café with pastries nearby", emoji: "🥐", personality: "sweet" },
      { text: "A quiet garden or peaceful park", emoji: "🌸", personality: "zen" },
      { text: "A lively bookshop with friends", emoji: "🏙️", personality: "social" },
    ],
  },
  {
    text: "What kind of music sets your mood?",
    answers: [
      { text: "Soft acoustic or lo-fi beats", emoji: "🎸", personality: "cozy" },
      { text: "Cheerful pop or feel-good hits", emoji: "🎤", personality: "sweet" },
      { text: "Ambient sounds or classical", emoji: "🎻", personality: "zen" },
      { text: "Upbeat dance or party music", emoji: "🎉", personality: "social" },
    ],
  },
  {
    text: "How do you handle a stressful day?",
    answers: [
      { text: "Cozy up at home with comfort food", emoji: "🍲", personality: "cozy" },
      { text: "Treat yourself to something indulgent", emoji: "🍫", personality: "sweet" },
      { text: "Breathe deeply and reset mindfully", emoji: "🌬️", personality: "zen" },
      { text: "Call a friend and talk it out", emoji: "📞", personality: "social" },
    ],
  },
  {
    text: "What does your dream vacation look like?",
    answers: [
      { text: "A cozy cabin in the mountains", emoji: "🏔️", personality: "cozy" },
      { text: "A colourful city full of food and fun", emoji: "🌆", personality: "sweet" },
      { text: "A quiet retreat by the ocean", emoji: "🌊", personality: "zen" },
      { text: "A lively festival or group adventure", emoji: "🎪", personality: "social" },
    ],
  },
];

const results: Record<PersonalityKey, Result> = {
  cozy: {
    name: "The Cozy Homebody",
    coffee: "Classic Drip Coffee",
    tagline: "Warm, familiar, and always comforting — just like you.",
  },
  sweet: {
    name: "The Sweet Indulger",
    coffee: "Vanilla Latte",
    tagline: "Life is sweeter with a little indulgence. You know how to treat yourself.",
  },
  zen: {
    name: "The Mindful Soul",
    coffee: "Pour-Over Black Coffee",
    tagline: "Slow down, savour the moment. You appreciate the art in simplicity.",
  },
  social: {
    name: "The Social Butterfly",
    coffee: "Espresso Macchiato",
    tagline: "Bold, energetic, and always the life of the party.",
  },
};

type Screen = "start" | "quiz" | "result";

function shuffleAnswers(qs: Question[]): Question[] {
  return qs.map((q) => {
    const answers = [...q.answers];
    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return { ...q, answers };
  });
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>({
    cozy: 0,
    sweet: 0,
    zen: 0,
    social: 0,
  });
  const [selected, setSelected] = useState<string | null>(null);

  function handleSelect(personality: PersonalityKey) {
    setSelected(personality);
  }

  function handleNext() {
    if (!selected) return;
    const newScores = { ...scores, [selected]: scores[selected as PersonalityKey] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
    } else {
      setScreen("result");
    }
  }

  function getTopPersonality(): PersonalityKey {
    return (Object.keys(scores) as PersonalityKey[]).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );
  }

  function reset() {
    setScreen("start");
    setCurrentQuestion(0);
    setShuffledQuestions([]);
    setScores({ cozy: 0, sweet: 0, zen: 0, social: 0 });
    setSelected(null);
  }

  const cardClass =
    "bg-white/75 backdrop-blur border border-[#c8864a]/30 rounded-3xl shadow-lg";

  if (screen === "start") {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "linear-gradient(160deg, #fdf6ec 0%, #f5e6d0 100%)" }}
      >
        <div className={`${cardClass} max-w-md w-full p-10 text-center`}>
          <div className="text-6xl mb-6">☕</div>
          <h1
            className="text-3xl font-bold mb-3"
            style={{ fontFamily: "var(--font-lora), serif", color: "#3d2b1a" }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p
            className="text-lg mb-8"
            style={{ color: "#7a5c3e", fontFamily: "var(--font-source-sans), sans-serif" }}
          >
            Answer 6 quick questions to discover your perfect brew. ☕
          </p>
          <button
            onClick={() => { setShuffledQuestions(shuffleAnswers(questions)); setScreen("quiz"); }}
            className="px-8 py-3 rounded-full text-white font-semibold text-lg transition-opacity hover:opacity-90 active:opacity-80"
            style={{ backgroundColor: "#c8864a", fontFamily: "var(--font-source-sans), sans-serif" }}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (screen === "quiz") {
    const question = shuffledQuestions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;

    return (
      <div
        className="min-h-screen flex items-center justify-center px-4 py-10"
        style={{ background: "linear-gradient(160deg, #fdf6ec 0%, #f5e6d0 100%)" }}
      >
        <div className={`${cardClass} max-w-lg w-full p-8`}>
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2" style={{ color: "#7a5c3e" }}>
              <span style={{ fontFamily: "var(--font-source-sans), sans-serif" }}>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span style={{ fontFamily: "var(--font-source-sans), sans-serif" }}>
                {currentQuestion}/{questions.length}
              </span>
            </div>
            <div className="h-2 bg-[#c8864a]/20 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: "#c8864a" }}
              />
            </div>
          </div>

          {/* Question */}
          <h2
            className="text-2xl font-bold mb-6"
            style={{ fontFamily: "var(--font-lora), serif", color: "#3d2b1a" }}
          >
            {question.text}
          </h2>

          {/* Answer options */}
          <div className="flex flex-col gap-3 mb-8">
            {question.answers.map((answer) => {
              const isSelected = selected === answer.personality;
              return (
                <button
                  key={answer.personality}
                  onClick={() => handleSelect(answer.personality)}
                  className="flex items-center gap-4 px-5 py-4 rounded-2xl text-left transition-all duration-200 border-2"
                  style={{
                    fontFamily: "var(--font-source-sans), sans-serif",
                    backgroundColor: isSelected ? "#c8864a" : "rgba(255,255,255,0.6)",
                    borderColor: isSelected ? "#c8864a" : "rgba(200, 134, 74, 0.3)",
                    color: isSelected ? "#fff" : "#3d2b1a",
                  }}
                >
                  <span className="text-2xl">{answer.emoji}</span>
                  <span className="text-base font-medium">{answer.text}</span>
                </button>
              );
            })}
          </div>

          {/* Next button */}
          <button
            onClick={handleNext}
            disabled={!selected}
            className="w-full py-3 rounded-full text-white font-semibold text-lg transition-opacity"
            style={{
              backgroundColor: "#c8864a",
              fontFamily: "var(--font-source-sans), sans-serif",
              opacity: selected ? 1 : 0.4,
              cursor: selected ? "pointer" : "not-allowed",
            }}
          >
            {currentQuestion < questions.length - 1 ? "Next" : "See My Result"}
          </button>
        </div>
      </div>
    );
  }

  // Result screen
  const personality = getTopPersonality();
  const result = results[personality];

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(160deg, #fdf6ec 0%, #f5e6d0 100%)" }}
    >
      <div className={`${cardClass} max-w-md w-full p-10 text-center`}>
        <div className="text-6xl mb-4">☕</div>
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-2"
          style={{ color: "#c8864a", fontFamily: "var(--font-source-sans), sans-serif" }}
        >
          You are...
        </p>
        <h2
          className="text-3xl font-bold mb-4"
          style={{ fontFamily: "var(--font-lora), serif", color: "#3d2b1a" }}
        >
          {result.name}
        </h2>
        <div
          className="inline-block px-5 py-2 rounded-full text-white font-semibold text-lg mb-4"
          style={{ backgroundColor: "#c8864a", fontFamily: "var(--font-source-sans), sans-serif" }}
        >
          {result.coffee}
        </div>
        <p
          className="text-base leading-relaxed mb-8"
          style={{ color: "#7a5c3e", fontFamily: "var(--font-source-sans), sans-serif" }}
        >
          {result.tagline}
        </p>
        <button
          onClick={reset}
          className="px-8 py-3 rounded-full font-semibold text-base transition-all border-2 hover:bg-[#c8864a] hover:text-white"
          style={{
            borderColor: "#c8864a",
            color: "#c8864a",
            fontFamily: "var(--font-source-sans), sans-serif",
          }}
        >
          Take it again
        </button>
      </div>
    </div>
  );
}
