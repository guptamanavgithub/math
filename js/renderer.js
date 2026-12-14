/**
 * Renderer module for Division Adventure
 * Handles all DOM manipulation and visual updates
 */

class Renderer {
  constructor() {
    this.elements = {
      // Screens
      homeScreen: document.getElementById('homeScreen'),
      gameScreen: document.getElementById('gameScreen'),
      resultScreen: document.getElementById('resultScreen'),

      // Home screen elements
      startBtn: document.getElementById('startBtn'),
      difficultyBtns: document.querySelectorAll('.difficulty-btn'),
      lengthBtns: document.querySelectorAll('.length-btn'),

      // Game screen elements
      exitBtn: document.getElementById('exitBtn'),
      soundBtn: document.getElementById('soundBtn'),
      score: document.getElementById('score'),
      streak: document.getElementById('streak'),
      best: document.getElementById('best'),
      questionCounter: document.getElementById('questionCounter'),
      progressFill: document.getElementById('progressFill'),
      question: document.getElementById('question'),
      answerInput: document.getElementById('answer'),
      keypadBtns: document.querySelectorAll('.keypad-btn'),
      feedback: document.getElementById('feedback'),

      // Result screen elements
      resultScreen: document.getElementById('resultScreen'),
      starsDisplay: document.getElementById('starsDisplay'),
      finalScore: document.getElementById('finalScore'),
      accuracy: document.getElementById('accuracy'),
      finalBest: document.getElementById('finalBest'),
      newBestMsg: document.getElementById('newBestMsg'),
      playAgainBtn: document.getElementById('playAgainBtn'),

      // Confetti canvas
      confettiCanvas: document.getElementById('confettiCanvas'),
    };

    this.validateElements();
  }

  /**
   * Validate that all required elements exist
   * @throws {Error} If any element is missing
   */
  validateElements() {
    const missing = [];
    for (const [key, el] of Object.entries(this.elements)) {
      if (!el) {
        missing.push(key);
      }
    }

    if (missing.length > 0) {
      throw new Error(`Missing DOM elements: ${missing.join(', ')}`);
    }
  }

  /**
   * Show a specific screen and hide others
   * @param {string} screenName - 'home', 'game', or 'result'
   */
  showScreen(screenName) {
    this.elements.homeScreen.classList.add('hidden');
    this.elements.gameScreen.classList.add('hidden');
    this.elements.resultScreen.classList.add('hidden');

    switch (screenName) {
      case 'home':
        this.elements.homeScreen.classList.remove('hidden');
        break;
      case 'game':
        this.elements.gameScreen.classList.remove('hidden');
        break;
      case 'result':
        this.elements.resultScreen.classList.remove('hidden');
        break;
      default:
        throw new Error(`Unknown screen: ${screenName}`);
    }
  }

  /**
   * Update the question display
   * @param {number} dividend
   * @param {number} divisor
   */
  updateQuestion(dividend, divisor) {
    this.elements.question.textContent = `${dividend} ÷ ${divisor}`;
  }

  /**
   * Clear the answer input
   */
  clearAnswerInput() {
    this.elements.answerInput.value = '';
  }

  /**
   * Add a digit to the answer input
   * @param {string} digit
   */
  addDigitToInput(digit) {
    this.elements.answerInput.value += digit;
  }

  /**
   * Remove the last digit from answer input
   */
  removeLastDigit() {
    const input = this.elements.answerInput;
    input.value = input.value.slice(0, -1);
  }

  /**
   * Get current answer from input
   * @returns {string}
   */
  getAnswer() {
    return this.elements.answerInput.value;
  }

  /**
   * Update statistics display
   * @param {Object} stats - {score, streak, bestStreak}
   */
  updateStats(stats) {
    this.elements.score.textContent = stats.score;
    this.elements.streak.textContent = stats.streak;
    this.elements.best.textContent = stats.bestStreak;
  }

  /**
   * Update progress bar
   * @param {number} current - Current question number
   * @param {number} total - Total questions (0 for unlimited)
   */
  updateProgress(current, total) {
    if (total === 0) {
      // Unlimited mode
      this.elements.questionCounter.textContent = 'Unlimited Practice';
      this.elements.progressFill.style.width = '100%';
    } else {
      this.elements.questionCounter.textContent = `Question ${current} of ${total}`;
      const percentage = ((current - 1) / total) * 100;
      this.elements.progressFill.style.width = `${percentage}%`;
      this.elements.progressFill.setAttribute('aria-valuenow', Math.round(percentage));
    }
  }

  /**
   * Show feedback message
   * @param {boolean} isCorrect
   * @param {string|number} correctAnswer - Only needed if incorrect
   */
  showFeedback(isCorrect, correctAnswer = null) {
    const feedback = this.elements.feedback;
    if (isCorrect) {
      feedback.className = 'feedback correct';
      feedback.innerHTML = '✅ Awesome!';
    } else {
      feedback.className = 'feedback wrong';
      feedback.innerHTML = `❌ Answer: ${correctAnswer}`;
    }
  }

  /**
   * Clear feedback message
   */
  clearFeedback() {
    this.elements.feedback.innerHTML = '';
    this.elements.feedback.className = 'feedback';
  }

  /**
   * Update sound button text
   * @param {boolean} isEnabled
   */
  updateSoundButton(isEnabled) {
    this.elements.soundBtn.textContent = isEnabled ? '🔊 Sound' : '🔇 Muted';
    this.elements.soundBtn.setAttribute(
      'aria-label',
      `Toggle sound (currently ${isEnabled ? 'on' : 'off'})`
    );
  }

  /**
   * Display results screen
   * @param {Object} results - {score, total, accuracy, bestStreak, isNewBest}
   */
  showResults(results) {
    const stars = getStarRating(results.accuracy);
    this.elements.starsDisplay.textContent = '⭐'.repeat(stars);
    this.elements.finalScore.textContent = `${results.score} / ${results.total}`;
    this.elements.accuracy.textContent = results.accuracy;
    this.elements.finalBest.textContent = results.bestStreak;

    if (results.isNewBest) {
      this.elements.newBestMsg.classList.remove('hidden');
    } else {
      this.elements.newBestMsg.classList.add('hidden');
    }

    this.showScreen('result');
  }

  /**
   * Launch confetti animation
   */
  launchConfetti() {
    const canvas = this.elements.confettiCanvas;
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create particles
    const particles = [];
    for (let i = 0; i < CONFIG.CONFETTI.particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20,
        size: Math.random() * 8 + 4,
        speed: Math.random() * 5 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      });
    }

    // Animation loop
    let frame = 0;
    const timer = setInterval(() => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.y += particle.speed;
        ctx.fillStyle = particle.color;
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
      });

      frame++;
      if (frame > CONFIG.CONFETTI.maxFrames) {
        clearInterval(timer);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }, CONFIG.CONFETTI.frameInterval);
  }

  /**
   * Handle window resize for canvas
   */
  handleWindowResize() {
    const canvas = this.elements.confettiCanvas;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

// Global renderer instance
const renderer = new Renderer();

// Handle window resize
window.addEventListener('resize', () => renderer.handleWindowResize());
