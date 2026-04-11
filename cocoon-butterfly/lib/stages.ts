// ============================================================
// STAGE DATA - Easy to edit: update titles, descriptions, and
// prompts here. Add new stages by extending this array.
// ============================================================

export interface Stage {
  id: number;
  title: string;
  subtitle: string;
  phase: number;
  phaseName: string;
  description: string;
  prompts: string[];
  symbol: string;
}

export interface Phase {
  id: number;
  name: string;
  tagline: string;
  stageRange: [number, number]; // inclusive [start, end]
}

// ----------------------------------------------------------
// PHASES
// ----------------------------------------------------------
export const phases: Phase[] = [
  {
    id: 1,
    name: "Foundations",
    tagline: "Awareness is the seed of all transformation.",
    stageRange: [1, 3],
  },
  {
    id: 2,
    name: "Metamorphosis",
    tagline: "Inside the cocoon, everything dissolves before it becomes.",
    stageRange: [4, 6],
  },
  {
    id: 3,
    name: "Guide",
    tagline: "You were the guide you were looking for all along.",
    stageRange: [7, 9],
  },
];

// ----------------------------------------------------------
// STAGES
// Each stage has:
//   id        - Unique number 1–9
//   title     - Stage name shown in header
//   subtitle  - Short phrase under the title
//   phase     - Which phase (1, 2, or 3)
//   phaseName - Human-readable phase name
//   description - Paragraph introduction shown at top of stage
//   prompts   - Array of 1–3 guided reflection questions
//   symbol    - Unicode/emoji symbol for the stage card
// ----------------------------------------------------------
export const stages: Stage[] = [
  // ─── PHASE 1: FOUNDATIONS ───────────────────────────────
  {
    id: 1,
    title: "Recognize It",
    subtitle: "The first act of courage is seeing clearly.",
    phase: 1,
    phaseName: "Foundations",
    description:
      "Every transformation begins with a moment of recognition — a quiet but undeniable awareness that something in your life is asking to change. This is not about judgment or blame. It is simply about seeing clearly. In this stage, you are invited to turn toward yourself with honesty and gentleness, and name what is present.",
    prompts: [
      "What pattern, belief, or behavior do you sense no longer serves your highest self? Describe it as clearly and honestly as you can.",
      "When did you first become aware of this? What was happening in your life at that time?",
      "How has this pattern shown up recently — in your relationships, your work, or your inner world?",
    ],
    symbol: "◎",
  },
  {
    id: 2,
    title: "Accept It",
    subtitle: "Acceptance is not surrender — it is the beginning of freedom.",
    phase: 1,
    phaseName: "Foundations",
    description:
      "Acceptance is one of the most misunderstood words on the path of growth. It does not mean approval, resignation, or defeat. It means acknowledging what is true — fully and without resistance. When we stop fighting our own reality, we free up the energy needed to transform it. This stage asks you to meet yourself exactly where you are.",
    prompts: [
      "What part of what you recognized in Stage 1 have you been resisting or avoiding? What does that resistance feel like in your body?",
      "If you were to fully accept this aspect of yourself — not approve of it, but simply acknowledge it without shame — what would change in you right now?",
      "Write a statement of acceptance. Begin with: \"I acknowledge that...\" and allow the words to come honestly.",
    ],
    symbol: "◐",
  },
  {
    id: 3,
    title: "Feel It",
    subtitle: "What you allow yourself to feel, you allow yourself to heal.",
    phase: 1,
    phaseName: "Foundations",
    description:
      "Transformation is not an intellectual exercise — it lives in the body, in the breath, in the places we've held tension for years. In this stage, you are invited to move beneath the story and into the felt sense of your experience. You don't need to fix or explain anything here. You only need to feel.",
    prompts: [
      "Sit quietly for a moment. Place a hand on your chest. What emotions arise when you think about what you've recognized and accepted? Name them without judgment.",
      "Where do you feel this in your body? Is it a tightness, a heaviness, a heat, an ache? Describe the physical sensation as vividly as you can.",
      "If this feeling had a voice, what would it most need to say to you? Let it speak freely here.",
    ],
    symbol: "♡",
  },

  // ─── PHASE 2: METAMORPHOSIS ──────────────────────────────
  {
    id: 4,
    title: "Breathe It",
    subtitle: "The breath is the original healer.",
    phase: 2,
    phaseName: "Metamorphosis",
    description:
      "Breath is the one function of the body that operates both automatically and consciously — a bridge between the involuntary and the chosen. When we bring conscious breath to our pain, our fear, or our confusion, we signal to the nervous system that we are safe. That we can feel this. That we will not be destroyed by it. In this stage, you use breath as a tool for moving energy that has been stuck.",
    prompts: [
      "Take 5 slow, deep breaths now. Inhale for 4 counts, hold for 4, exhale for 6. After completing them, describe what shifted — even subtly — in how you feel.",
      "Imagine breathing directly into the part of you that is hurting or stuck. With each inhale, you bring light. With each exhale, you soften. What do you notice?",
      "What does it feel like to give yourself the gift of breath and presence? Is there any resistance? Write freely about your experience.",
    ],
    symbol: "〜",
  },
  {
    id: 5,
    title: "Speak To It",
    subtitle: "The parts of you that go unheard become your loudest teachers.",
    phase: 2,
    phaseName: "Metamorphosis",
    description:
      "There is a profound healing that happens when we speak directly to the parts of ourselves we have long tried to silence, dismiss, or outrun. In this stage, you are invited to open a dialogue — not to argue, convince, or fix, but to genuinely listen. Every pattern within you is a part of yourself that developed to protect you. It deserves to be heard.",
    prompts: [
      "Write a letter directly to the pattern, wound, or belief you've been working with. Begin with \"Dear ___\" and speak to it as you would speak to someone you are trying to understand.",
      "Now write a response — as if that part of you is writing back. What does it want you to know? What has it been trying to protect you from? Let the words come without editing.",
      "What do you now understand about this part of yourself that you didn't before? How does that understanding change how you relate to it?",
    ],
    symbol: "✦",
  },
  {
    id: 6,
    title: "Honor It",
    subtitle: "Even your wounds have been working in your favor.",
    phase: 2,
    phaseName: "Metamorphosis",
    description:
      "Before we can truly release anything, we must first honor it. Every coping mechanism, every belief, every defensive pattern you developed was once a form of wisdom — a strategy born in a moment when you needed to survive or to protect yourself. In this stage, you move from judgment to reverence, acknowledging the intelligence that has always been working within you.",
    prompts: [
      "What has this pattern, belief, or wound actually protected you from? How has it kept you safe, even if that safety came at a cost?",
      "Write a sincere acknowledgment of the role this part of you has played. Speak to its purpose, its loyalty, and its service — no matter how painful the manifestation.",
      "How might you carry forward the wisdom of this experience without needing to keep the pattern? What would it look like to honor the lesson while releasing the limitation?",
    ],
    symbol: "✧",
  },

  // ─── PHASE 3: GUIDE ─────────────────────────────────────
  {
    id: 7,
    title: "Give It Thanks",
    subtitle: "Gratitude transforms the story of your life.",
    phase: 3,
    phaseName: "Guide",
    description:
      "Gratitude is not a spiritual bypass — it is not pretending that pain didn't happen or that things weren't hard. True gratitude is forged in the fire of genuine struggle. It is the recognition that everything you have lived through has been contributing to who you are becoming. In this stage, you offer thanks — not because you had to suffer, but because you had the strength to move through it.",
    prompts: [
      "What gifts — however hidden or hard-won — have come from this experience? List even the smallest ones. Wisdom, resilience, compassion, clarity: what did this bring you?",
      "Who or what in your life has supported you through this transformation, even indirectly? Offer them acknowledgment here.",
      "Write a genuine statement of gratitude — to this experience, to yourself, to the journey. Let it be as full and real as you can make it.",
    ],
    symbol: "✺",
  },
  {
    id: 8,
    title: "Release It",
    subtitle: "Let go of the story that no longer belongs to you.",
    phase: 3,
    phaseName: "Guide",
    description:
      "You have recognized, accepted, felt, breathed, spoken, honored, and given thanks. You have done the sacred work of preparation. Now, from a place of understanding and love rather than rejection, you are ready to release. Release is not erasure — it is a conscious choice to no longer carry what has already served its purpose. This is your moment of true letting go.",
    prompts: [
      "What specifically are you ready to release? Be precise. Name the belief, the identity, the pain, the story, the pattern — and declare that you are ready to set it down.",
      "Imagine placing everything you are releasing into a vessel of light. Watch it dissolve, transform, or float away. What do you feel as it leaves you? What remains?",
      "Write a formal declaration of release. Begin with: \"I release...\" and complete it fully, from the heart. Seal it with your own words of intention.",
    ],
    symbol: "◇",
  },
  {
    id: 9,
    title: "Rebirth",
    subtitle: "You are not who you were. You are who you have become.",
    phase: 3,
    phaseName: "Guide",
    description:
      "You have arrived. The caterpillar does not try to become a butterfly — it surrenders completely to the process of dissolution and re-emergence, and in doing so, it becomes something magnificent. You have walked through nine stages of honest inner work. You have looked at yourself clearly, felt deeply, spoken truthfully, and released with love. What stands here now is not a fixed destination, but a new beginning — lighter, more whole, more fully yourself.",
    prompts: [
      "Who have you become through this journey? Describe the version of yourself that has emerged — not who you were when you began, but who you are now.",
      "What is your deepest intention as you move forward from this place? What will you choose to create, embody, or offer in this new chapter?",
      "Write a letter to your future self — the one who will look back on this moment as the turning point. What do you want them to remember about who you were when you had the courage to transform?",
    ],
    symbol: "⟡",
  },
];

// ----------------------------------------------------------
// HELPER UTILITIES
// ----------------------------------------------------------

export function getStageById(id: number): Stage | undefined {
  return stages.find((s) => s.id === id);
}

export function getPhaseByStageId(stageId: number): Phase | undefined {
  return phases.find(
    (p) => stageId >= p.stageRange[0] && stageId <= p.stageRange[1]
  );
}

export function getStagesForPhase(phaseId: number): Stage[] {
  return stages.filter((s) => s.phase === phaseId);
}

export const TOTAL_STAGES = stages.length;
