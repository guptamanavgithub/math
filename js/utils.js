/**
 * Utility functions for Division Adventure
 */

/**
 * Generate a random integer between min and max (inclusive)
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number}
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a division problem based on difficulty level
 * @param {string} difficulty - 'easy', 'medium', or 'hard'
 * @returns {Object} {dividend, divisor, correctAnswer}
 */
function generateDivisionProblem(difficulty) {
  const config = CONFIG.DIFFICULTY[difficulty];
  if (!config) {
    throw new Error(`Unknown difficulty level: ${difficulty}`);
  }

  const divisor = getRandomInt(config.divisorMin, config.divisorMax);
  const correctAnswer = getRandomInt(config.answerMin, config.answerMax);
  const dividend = divisor * correctAnswer;

  return { dividend, divisor, correctAnswer };
}

/**
 * Calculate accuracy percentage
 * @param {number} correct - Number of correct answers
 * @param {number} total - Total number of questions
 * @returns {number} Accuracy as percentage (0-100)
 */
function calculateAccuracy(correct, total) {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

/**
 * Determine star rating based on accuracy
 * @param {number} accuracy - Accuracy percentage (0-100)
 * @returns {number} Star count (1-5)
 */
function getStarRating(accuracy) {
  const thresholds = CONFIG.STAR_THRESHOLDS;
  for (let stars = 5; stars >= 1; stars--) {
    if (accuracy >= thresholds[stars]) {
      return stars;
    }
  }
  return 1;
}

/**
 * Get localStorage value safely
 * @param {string} key - Storage key
 * @param {*} defaultValue - Value to return if key doesn't exist
 * @returns {*}
 */
function getStorageValue(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? defaultValue : value;
  } catch (error) {
    console.warn(`Could not read from localStorage (${key}):`, error);
    return defaultValue;
  }
}

/**
 * Set localStorage value safely
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} Success status
 */
function setStorageValue(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch (error) {
    console.warn(`Could not write to localStorage (${key}):`, error);
    return false;
  }
}

/**
 * Get best score from localStorage
 * @returns {number}
 */
function getBestScore() {
  const best = getStorageValue(CONFIG.STORAGE_KEYS.bestScore, '0');
  return parseInt(best, 10) || 0;
}

/**
 * Update best score if current score is higher
 * @param {number} currentScore - Current game score
 * @returns {boolean} True if score was updated
 */
function updateBestScore(currentScore) {
  const bestScore = getBestScore();
  if (currentScore > bestScore) {
    setStorageValue(CONFIG.STORAGE_KEYS.bestScore, currentScore);
    return true;
  }
  return false;
}
