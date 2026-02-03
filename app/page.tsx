"use client";

import { useEffect, useState } from "react";

type AgeGroup = "3-5" | "6-8" | "9-11";
type GrowthAreaId =
  | "body-shaming"
  | "anxiety"
  | "sibling-rivalry"
  | "problem-solving";

type StoryBlock = {
  title: string;
  paragraphs: string[];
  reflection: string;
};

type GrowthArea = {
  label: string;
  description: string;
  myth: string;
  metaphor: string;
  blessing: string;
  storyByAge: Record<AgeGroup, StoryBlock>;
};

const ageOptions: { id: AgeGroup; label: string; detail: string }[] = [
  { id: "3-5", label: "Ages 3-5", detail: "Simple imagery and gentle rhythm." },
  { id: "6-8", label: "Ages 6-8", detail: "Curious questions and calm pacing." },
  { id: "9-11", label: "Ages 9-11", detail: "Deeper meaning and reflection." },
];

const growthAreaLibrary: Record<GrowthAreaId, GrowthArea> = {
  "body-shaming": {
    label: "Body Shaming",
    description: "Self-image and unkind comments.",
    myth: "Ashtavakra",
    metaphor: "A river's curves do not change the purity of the water within.",
    blessing: "May you feel the golden light that lives inside you.",
    storyByAge: {
      "3-5": {
        title: "The Sage with the Golden Light",
        paragraphs: [
          "A little river loved to dance in curves. Some streams teased it for not being straight. The river felt small and quiet.",
          "A wise sage named Ashtavakra touched the water and smiled. \"Your curves make you sparkle,\" he said. \"Your light stays golden inside.\" The river glowed and sang to the stars.",
        ],
        reflection: "If your heart was a color, what color would it be today?",
      },
      "6-8": {
        title: "The Sage with the Golden Light",
        paragraphs: [
          "In a village near the hills, Ashtavakra walked with gentle bends in his body. Children stared until he told them about a river that twists but carries the same clear water.",
          "He showed them a lantern and said, \"Its shape does not change its light.\" The children bowed, and the river kept shining.",
        ],
        reflection: "If your heart was a color, what color would it be today?",
      },
      "9-11": {
        title: "The Sage with the Golden Light",
        paragraphs: [
          "Ashtavakra's body was curved, but his voice was steady. He told a class of young seekers that a river can be narrow, wide, or winding and still reach the ocean.",
          "He asked them to listen for the glow inside themselves. \"What matters is the kindness you carry,\" he said. The room felt warmer, as if each heart had lit a small lamp.",
        ],
        reflection: "If your heart was a color, what color would it be today?",
      },
    },
  },
  anxiety: {
    label: "Anxiety",
    description: "Worries about what might happen.",
    myth: "Hanuman",
    metaphor: "When worries race, your breath is the wind that steadies the trees.",
    blessing: "May your breath lead you back to calm.",
    storyByAge: {
      "3-5": {
        title: "The Mountain of Calm",
        paragraphs: [
          "A tiny hare worried about the dark. Its thoughts hopped faster than its feet.",
          "Hanuman sat beside the hare and breathed like the waves: in, out, in, out. The hare felt the wind of his breath and grew calm, like a tree held by the earth.",
        ],
        reflection: "What will you tell your worries when they feel loud?",
      },
      "6-8": {
        title: "The Mountain of Calm",
        paragraphs: [
          "Before Hanuman leapt to the mountain of healing herbs, his heart fluttered like a banner in a storm.",
          "He placed his hand on his chest and counted five slow breaths. The storm turned into wind at his back, and he flew with courage.",
        ],
        reflection: "What will you tell your worries when they feel loud?",
      },
      "9-11": {
        title: "The Mountain of Calm",
        paragraphs: [
          "Hanuman once had to cross a vast sea. Doubt whispered, \"What if you cannot?\"",
          "He remembered that breath is a promise between the body and the sky. With each inhale, he gathered strength; with each exhale, he released fear. The sea answered with quiet.",
        ],
        reflection: "What will you tell your worries when they feel loud?",
      },
    },
  },
  "sibling-rivalry": {
    label: "Sibling Rivalry",
    description: "Sharing attention and space.",
    myth: "Krishna and Balarama",
    metaphor: "Two lamps share the same flame; one does not dim the other.",
    blessing: "May your home glow brighter when you share.",
    storyByAge: {
      "3-5": {
        title: "Two Flutes, One Song",
        paragraphs: [
          "Two brothers, Krishna and Balarama, shared a swing in the village square. Each wanted to soar first.",
          "Their mother lit two lamps and showed them how both flames danced together. The boys laughed and pushed each other higher.",
        ],
        reflection: "What is one thing you admire about your sibling?",
      },
      "6-8": {
        title: "Two Flutes, One Song",
        paragraphs: [
          "Krishna and Balarama once argued over a flute. A teacher carved a second flute from the same bamboo.",
          "When they played together, the song grew stronger, not weaker. They learned that sharing made the music brighter.",
        ],
        reflection: "What is one thing you admire about your sibling?",
      },
      "9-11": {
        title: "Two Flutes, One Song",
        paragraphs: [
          "Krishna and Balarama told the village children that every star has its own light, but the sky is best when they shine together.",
          "The children realized that admiration could live beside competition, like two lamps on one table.",
        ],
        reflection: "What is one thing you admire about your sibling?",
      },
    },
  },
  "problem-solving": {
    label: "Problem Solving",
    description: "Stuck moments and big puzzles.",
    myth: "Ganesha",
    metaphor: "Slow, steady thought opens any doorway.",
    blessing: "May your ideas arrive one small step at a time.",
    storyByAge: {
      "3-5": {
        title: "Ganesha and the Quiet Maze",
        paragraphs: [
          "A little mouse found a maze of seeds and could not see the path.",
          "Ganesha traced a circle with his finger and whispered, \"Start with the corner closest to you.\" The mouse took one step at a time and found the feast.",
        ],
        reflection:
          "Which idea would you like to try first when a problem shows up?",
      },
      "6-8": {
        title: "Ganesha and the Quiet Maze",
        paragraphs: [
          "Ganesha was asked to solve a riddle in a crowded hall.",
          "He closed his eyes, listened to the quiet between the drums, and the answer appeared like a clear shape.",
        ],
        reflection:
          "Which idea would you like to try first when a problem shows up?",
      },
      "9-11": {
        title: "Ganesha and the Quiet Maze",
        paragraphs: [
          "When Ganesha met a puzzle too large for one idea, he broke it into smaller parts and solved each piece.",
          "Soon the puzzle made sense, like a map drawn in careful lines.",
        ],
        reflection:
          "Which idea would you like to try first when a problem shows up?",
      },
    },
  },
};

const steps = [
  {
    title: "Parent Pulse",
    subtitle: "Age and growth area",
  },
  {
    title: "The Match",
    subtitle: "Mythological metaphor",
  },
  {
    title: "The Ritual",
    subtitle: "Breath, story, reflection",
  },
  {
    title: "Sleep Well",
    subtitle: "Ambient close",
  },
];

const ritualPhases = [
  {
    title: "Calm Down",
    detail: "30-second breathing with a floating lotus.",
  },
  {
    title: "The Story",
    detail: "A 5-minute story tailored to your child.",
  },
  {
    title: "Reflection",
    detail: "One question to spark connection.",
  },
];

const totalBreathSeconds = 30;

function LotusIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 18C49 35 46 52 60 72C74 52 71 35 60 18Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
      <path
        d="M18 70C34 60 48 60 60 78C72 60 86 60 102 70C86 92 60 102 18 70Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M30 60C44 47 55 47 60 66C65 47 76 47 90 60"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="74" r="6" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("3-5");
  const [growthAreaId, setGrowthAreaId] =
    useState<GrowthAreaId>("body-shaming");
  const [parentNote, setParentNote] = useState("");
  const [reflectionNote, setReflectionNote] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [breathingActive, setBreathingActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalBreathSeconds);
  const [ambientOn, setAmbientOn] = useState(false);

  const currentArea = growthAreaLibrary[growthAreaId];
  const story = currentArea.storyByAge[ageGroup];

  useEffect(() => {
    if (stepIndex !== 2) {
      setPhaseIndex(0);
      setBreathingActive(false);
      setSecondsLeft(totalBreathSeconds);
    }
  }, [stepIndex]);

  useEffect(() => {
    if (!breathingActive) {
      return;
    }
    if (secondsLeft <= 0) {
      setBreathingActive(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [breathingActive, secondsLeft]);

  const progress = Math.min(
    100,
    Math.round(
      ((totalBreathSeconds - secondsLeft) / totalBreathSeconds) * 100
    )
  );
  const breathPhase = breathingActive
    ? Math.floor((totalBreathSeconds - secondsLeft) / 5) % 2 === 0
      ? "Inhale"
      : "Exhale"
    : secondsLeft === totalBreathSeconds
      ? "Ready"
      : "Paused";

  const handleBreathingToggle = () => {
    if (breathingActive) {
      setBreathingActive(false);
      return;
    }
    if (secondsLeft <= 0) {
      setSecondsLeft(totalBreathSeconds);
    }
    setBreathingActive(true);
  };

  const handleBreathingReset = () => {
    setBreathingActive(false);
    setSecondsLeft(totalBreathSeconds);
  };

  const handleNext = () => {
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="min-h-screen bg-[#f7f1e5] text-[#2f2c5f]">
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-6 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.3em] text-[#8a7b6a]">
          <span className="rounded-full border border-[#e2d3bf] bg-white/80 px-4 py-2">
            BedtimeRitual
          </span>
          <span>Simple Storybook</span>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight text-[#2f2c5f] md:text-5xl">
            Ancient Wisdom for Modern Bedtimes.
          </h1>
          <p className="max-w-2xl text-base text-[#5a4f43] md:text-lg">
            Turn daily struggles into nightly connection with breathing, a
            mythological metaphor, and a short story built for your child's
            growth.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {steps.map((step, index) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setStepIndex(index)}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                stepIndex === index
                  ? "border-[#2f2c5f] bg-white shadow-sm"
                  : "border-[#e2d3bf] bg-white/60 hover:bg-white"
              }`}
            >
              <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#9b8b79]">
                Step {index + 1}
              </span>
              <span className="mt-2 block text-base font-semibold">
                {step.title}
              </span>
              <span className="mt-1 block text-xs text-[#6f5f4e]">
                {step.subtitle}
              </span>
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-16">
        {stepIndex === 0 && (
          <section className="rounded-3xl border border-[#e2d3bf] bg-white/80 p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9b8b79]">
                  Parent Pulse
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Choose your child's age and tonight's growth area.
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {ageOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setAgeGroup(option.id)}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      ageGroup === option.id
                        ? "border-[#2f2c5f] bg-white shadow-sm"
                        : "border-[#e2d3bf] bg-white/60 hover:bg-white"
                    }`}
                  >
                    <p className="text-sm font-semibold">{option.label}</p>
                    <p className="mt-1 text-xs text-[#6f5f4e]">
                      {option.detail}
                    </p>
                  </button>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold">Growth Area</p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {Object.entries(growthAreaLibrary).map(([id, area]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setGrowthAreaId(id as GrowthAreaId)}
                      className={`rounded-2xl border px-4 py-4 text-left transition ${
                        growthAreaId === id
                          ? "border-[#2f2c5f] bg-white shadow-sm"
                          : "border-[#e2d3bf] bg-white/60 hover:bg-white"
                      }`}
                    >
                      <p className="text-base font-semibold">{area.label}</p>
                      <p className="mt-1 text-xs text-[#6f5f4e]">
                        {area.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold" htmlFor="parent-note">
                  Parent note (private)
                </label>
                <textarea
                  id="parent-note"
                  value={parentNote}
                  onChange={(event) => setParentNote(event.target.value)}
                  placeholder="Example: Struggling with body image/comments from others."
                  className="mt-3 min-h-[110px] w-full rounded-2xl border border-[#e2d3bf] bg-white/80 px-4 py-3 text-sm text-[#2f2c5f] placeholder:text-[#9b8b79] focus:border-[#2f2c5f] focus:outline-none focus:ring-2 focus:ring-[#2f2c5f]/15"
                />
                <p className="mt-2 text-xs text-[#9b8b79]">
                  This stays in the privacy firewall (local session only).
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                  Tonight's Ritual
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {currentArea.label} for ages {ageGroup}
                </p>
                <p className="mt-1 text-xs text-[#6f5f4e]">
                  Mythological match: {currentArea.myth}
                </p>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 1 && (
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#e2d3bf] bg-white/80 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9b8b79]">
                The Match
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                {currentArea.myth}
              </h2>
              <p className="mt-2 text-sm text-[#6f5f4e]">
                {currentArea.metaphor}
              </p>
              <div className="mt-6 rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                  Story Title
                </p>
                <p className="mt-2 text-base font-semibold">{story.title}</p>
                <p className="mt-1 text-xs text-[#6f5f4e]">
                  Tailored for ages {ageGroup}.
                </p>
              </div>
              {parentNote.trim().length > 0 && (
                <div className="mt-4 rounded-2xl border border-[#e8dcc8] bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                    Parent Note
                  </p>
                  <p className="mt-2 text-sm text-[#6f5f4e]">{parentNote}</p>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#e2d3bf] bg-white/80 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9b8b79]">
                Ritual Preview
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                Tonight's 3-step flow
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#6f5f4e]">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#e2d3bf] bg-white text-xs font-semibold">
                    1
                  </span>
                  <span>
                    Calm Down: 30-second breathing with the floating lotus.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#e2d3bf] bg-white text-xs font-semibold">
                    2
                  </span>
                  <span>
                    The Story: a five-minute mythological tale and gentle
                    illustration.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#e2d3bf] bg-white text-xs font-semibold">
                    3
                  </span>
                  <span>
                    Reflection: one question to spark a heart-to-heart chat.
                  </span>
                </li>
              </ul>
              <div className="mt-6 rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                  Growth Focus
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {currentArea.description}
                </p>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 2 && (
          <section className="rounded-3xl border border-[#e2d3bf] bg-white/80 p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9b8b79]">
                  The Ritual
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Move through breath, story, and reflection.
                </h2>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {ritualPhases.map((phase, index) => (
                  <button
                    key={phase.title}
                    type="button"
                    onClick={() => setPhaseIndex(index)}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      phaseIndex === index
                        ? "border-[#2f2c5f] bg-white shadow-sm"
                        : "border-[#e2d3bf] bg-white/60 hover:bg-white"
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                      Phase {index + 1}
                    </p>
                    <p className="mt-2 text-base font-semibold">
                      {phase.title}
                    </p>
                    <p className="mt-1 text-xs text-[#6f5f4e]">
                      {phase.detail}
                    </p>
                  </button>
                ))}
              </div>

              {phaseIndex === 0 && (
                <div className="rounded-3xl border border-[#e8dcc8] bg-[#f9f3ea] p-6">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center">
                    <div className="flex flex-1 items-center justify-center rounded-3xl bg-white/80 p-6">
                      <LotusIcon
                        className={`h-32 w-32 text-[#d1a3b7] ${
                          breathingActive
                            ? "motion-safe:animate-breathe"
                            : "motion-safe:animate-float"
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                          Calm Down
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold">
                          {breathPhase}
                        </h3>
                        <p className="mt-1 text-sm text-[#6f5f4e]">
                          Inhale for 5, exhale for 5. Let the lotus rise and
                          fall with your breath.
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={handleBreathingToggle}
                          className="rounded-full bg-[#2f2c5f] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#242146]"
                        >
                          {breathingActive
                            ? "Pause breath"
                            : secondsLeft === 0
                              ? "Restart breath"
                              : "Start 30-second breath"}
                        </button>
                        <button
                          type="button"
                          onClick={handleBreathingReset}
                          className="rounded-full border border-[#d7c7b1] px-4 py-2 text-sm font-semibold text-[#2f2c5f] transition hover:border-[#2f2c5f]"
                        >
                          Reset
                        </button>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#6f5f4e]">
                          <span>{secondsLeft}s remaining</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                          <div
                            className="h-full rounded-full bg-[#d1a3b7] transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {phaseIndex === 1 && (
                <div className="rounded-3xl border border-[#e8dcc8] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                        The Story
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">
                        {story.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#e2d3bf] bg-[#f9f3ea] px-3 py-1 text-xs font-semibold text-[#6f5f4e]">
                      About 5 minutes
                    </span>
                  </div>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#5a4f43]">
                    {story.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] px-4 py-3 text-sm text-[#6f5f4e]">
                    Metaphor: {currentArea.metaphor}
                  </div>
                </div>
              )}

              {phaseIndex === 2 && (
                <div className="rounded-3xl border border-[#e8dcc8] bg-white p-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                    The Reflection
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    {story.reflection}
                  </h3>
                  <label
                    className="mt-4 block text-sm font-semibold"
                    htmlFor="reflection-note"
                  >
                    Capture a sweet moment
                  </label>
                  <textarea
                    id="reflection-note"
                    value={reflectionNote}
                    onChange={(event) => setReflectionNote(event.target.value)}
                    placeholder="Write a word or two your child shares."
                    className="mt-3 min-h-[110px] w-full rounded-2xl border border-[#e2d3bf] bg-white/80 px-4 py-3 text-sm text-[#2f2c5f] placeholder:text-[#9b8b79] focus:border-[#2f2c5f] focus:outline-none focus:ring-2 focus:ring-[#2f2c5f]/15"
                  />
                  <p className="mt-2 text-xs text-[#9b8b79]">
                    Reflections stay private and can be saved to Supabase later.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPhaseIndex((prev) => Math.max(prev - 1, 0))
                  }
                  className="rounded-full border border-[#d7c7b1] px-4 py-2 text-sm font-semibold text-[#2f2c5f] transition hover:border-[#2f2c5f]"
                  disabled={phaseIndex === 0}
                >
                  Previous phase
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPhaseIndex((prev) =>
                      Math.min(prev + 1, ritualPhases.length - 1)
                    )
                  }
                  className="rounded-full bg-[#2f2c5f] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#242146]"
                  disabled={phaseIndex === ritualPhases.length - 1}
                >
                  Next phase
                </button>
              </div>
            </div>
          </section>
        )}

        {stepIndex === 3 && (
          <section className="rounded-3xl border border-[#e2d3bf] bg-white/80 p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9b8b79]">
                  Sleep Well
                </p>
                <h2 className="mt-3 text-3xl font-semibold">
                  {currentArea.blessing}
                </h2>
                <p className="mt-2 text-sm text-[#6f5f4e]">
                  Close the ritual with a soft glow and ambient sitar or flute.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
                <div className="rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                    Ambient Sound
                  </p>
                  <p className="mt-2 text-sm text-[#6f5f4e]">
                    {ambientOn
                      ? "Soft sitar and flute tones are playing."
                      : "Tap play to begin the ambient soundscape."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAmbientOn((prev) => !prev)}
                    className="mt-4 rounded-full bg-[#2f2c5f] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#242146]"
                  >
                    {ambientOn ? "Pause ambient" : "Play ambient"}
                  </button>
                </div>
                <div className="rounded-2xl border border-[#e8dcc8] bg-white p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9b8b79]">
                    Ritual Recap
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#6f5f4e]">
                    <li>
                      Growth area:{" "}
                      <span className="font-semibold text-[#2f2c5f]">
                        {currentArea.label}
                      </span>
                    </li>
                    <li>
                      Myth:{" "}
                      <span className="font-semibold text-[#2f2c5f]">
                        {currentArea.myth}
                      </span>
                    </li>
                    <li>
                      Story:{" "}
                      <span className="font-semibold text-[#2f2c5f]">
                        {story.title}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="rounded-2xl border border-[#e8dcc8] bg-[#f9f3ea] px-4 py-3 text-sm text-[#6f5f4e]">
                Whisper good night, dim the lights, and let the story linger.
              </div>
            </div>
          </section>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="rounded-full border border-[#d7c7b1] px-5 py-2 text-sm font-semibold text-[#2f2c5f] transition hover:border-[#2f2c5f]"
            disabled={stepIndex === 0}
          >
            Back
          </button>
          <button
            type="button"
            onClick={
              stepIndex === steps.length - 1
                ? () => setStepIndex(0)
                : handleNext
            }
            className="rounded-full bg-[#2f2c5f] px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#242146]"
          >
            {stepIndex === steps.length - 1 ? "Start again" : "Continue"}
          </button>
        </div>
      </main>
    </div>
  );
}
