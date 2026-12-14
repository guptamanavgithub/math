/**
 * Game state manager for Division Adventure
 * Manages and tracks all game state
 */

class GameState {
  constructor() {
    this.reset();
  }

  /**
   * Initialize or reset game state
   */
  reset() {
    this.difficulty = 'easy';
    this.totalQuestions = 10;
    this.currentQuestion = 1;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.correctAnswer = 0;
    this.isGameActive = false;
  }

  /**
   * Start a new game session
   * @param {string} difficulty - 'easy', 'medium', or 'hard'
   * @param {number} totalQuestions - Total questions (0 for unlimited)
   */
  startGame(difficulty, totalQuestions) {
    this.reset();
    this.difficulty = difficulty;
    this.totalQuestions = totalQuestions;
    this.isGameActive = true;
  }

  /**
   * Process a correct answer
   */
  recordCorrectAnswer() {
    this.score++;
    this.streak++;
    if (this.streak > this.bestStreak) {
      this.bestStreak = this.streak;
    }
  }

  /**
   * Process an incorrect answer
   */
  recordIncorrectAnswer() {
    this.streak = 0;
  }

  /**
   * Move to next question
   * @returns {boolean} True if there are more questions, false if game is over
   */
  nextQuestion() {
    this.currentQuestion++;

    if (this.totalQuestions === 0) {
      // Unlimited mode
      return true;
    }

    return this.currentQuestion <= this.totalQuestions;
  }

  /**
   * Generate current question
   * @returns {Object} {dividend, divisor, correctAnswer}
   */
  generateQuestion() {
    const problem = generateDivisionProblem(this.difficulty);
    this.correctAnswer = problem.correctAnswer;
    return problem;
  }

  /**
   * Check if answer is correct
   * @param {number} userAnswer - User's answer
   * @returns {boolean}
   */
  isAnswerCorrect(userAnswer) {
    return userAnswer === this.correctAnswer;
  }

  /**
   * Get game statistics
   * @returns {Object}
   */
  getStats() {
    return {
      score: this.score,
      streak: this.streak,
      bestStreak: this.bestStreak,
    };
  }

  /**
   * Get game results
   * @returns {Object}
   */
  getResults() {
    const accuracy = calculateAccuracy(this.score, this.totalQuestions);
    const isNewBest = updateBestScore(this.score);

    return {
      score: this.score,
      total: this.totalQuestions,
      accuracy,
      bestStreak: this.bestStreak,
      isNewBest,
    };
  }

  /**
   * Check if game should end
   * @returns {boolean}
   */
  isGameOver() {
    if (this.totalQuestions === 0) {
      // Unlimited mode never ends
      return false;
    }
    return this.currentQuestion > this.totalQuestions;
  }

  /**
   * Get current progress for display
   * @returns {Object}
   */
  getProgress() {
    return {
      current: this.currentQuestion,
      total: this.totalQuestions,
    };
  }
}

// Global game state instance
const gameState = new GameState();
