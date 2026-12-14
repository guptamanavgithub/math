/**
 * Configuration object for Division Adventure game
 * Centralized settings for difficulty levels, UI text, and game parameters
 */

const CONFIG = {
  // Difficulty levels and their parameters
  DIFFICULTY: {
    easy: {
      divisorMin: 2,
      divisorMax: 10,
      answerMin: 1,
      answerMax: 10,
    },
    medium: {
      divisorMin: 2,
      divisorMax: 12,
      answerMin: 10,
      answerMax: 25,
    },
    hard: {
      divisorMin: 2,
      divisorMax: 12,
      answerMin: 25,
      answerMax: 80,
    },
  },

  // Game timing
  FEEDBACK_DELAY: 1200, // milliseconds to show feedback before next question

  // Audio settings
  AUDIO: {
    success: {
      frequency: 600,
      type: 'triangle',
      duration: 0.12,
    },
    failure: {
      frequency: 180,
      type: 'sawtooth',
      duration: 0.2,
    },
  },

  // Confetti animation
  CONFETTI: {
    particleCount: 100,
    maxFrames: 70,
    frameInterval: 16, // milliseconds
  },

  // Local storage keys
  STORAGE_KEYS: {
    bestScore: 'divisionAdventure_bestScore',
    soundEnabled: 'divisionAdventure_soundEnabled',
  },

  // Star rating thresholds (accuracy percentage)
  STAR_THRESHOLDS: {
    5: 95, // 5 stars for >= 95% accuracy
    4: 80, // 4 stars for >= 80% accuracy
    3: 60, // 3 stars for >= 60% accuracy
    2: 40, // 2 stars for >= 40% accuracy
    1: 0,  // 1 star for anything below 40%
  },
};
