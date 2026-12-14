/**
 * Division Adventure - Main Application
 * Complete game controller coordinating game logic, rendering, and user input
 */

class DivisionAdventure {
  constructor() {
    this.isAnswerPending = false;
    this.initEventListeners();
    this.updateUIState();
  }

  /**
   * Initialize all event listeners
   */
  initEventListeners() {
    // Home screen
    renderer.elements.startBtn.addEventListener('click', () => this.startGame());
    renderer.elements.difficultyBtns.forEach(btn => {
      btn.addEventListener('click', () => this.selectDifficulty(btn));
    });
    renderer.elements.lengthBtns.forEach(btn => {
      btn.addEventListener('click', () => this.selectLength(btn));
    });

    // Game screen
    renderer.elements.exitBtn.addEventListener('click', () => this.exitGame());
    renderer.elements.soundBtn.addEventListener('click', () => this.toggleSound());

    // Keypad
    renderer.elements.keypadBtns.forEach(btn => {
      btn.addEventListener('click', () => this.handleKeypadClick(btn));
    });

    // Keyboard support
    document.addEventListener('keydown', event => this.handleKeyboard(event));

    // Result screen
    renderer.elements.playAgainBtn.addEventListener('click', () => this.playAgain());
  }

  /**
   * Handle difficulty selection
   * @param {HTMLElement} btn
   */
  selectDifficulty(btn) {
    renderer.elements.difficultyBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
    gameState.difficulty = btn.dataset.level;
  }

  /**
   * Handle game length selection
   * @param {HTMLElement} btn
   */
  selectLength(btn) {
    renderer.elements.lengthBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
    gameState.totalQuestions = parseInt(btn.dataset.length, 10);
  }

  /**
   * Start a new game
   */
  startGame() {
    gameState.startGame(gameState.difficulty, gameState.totalQuestions);
    renderer.showScreen('game');
    this.generateNewQuestion();
    this.updateUIState();
  }

  /**
   * Generate and display a new question
   */
  generateNewQuestion() {
    const problem = gameState.generateQuestion();
    renderer.updateQuestion(problem.dividend, problem.divisor);
    renderer.clearAnswerInput();
    renderer.clearFeedback();
    renderer.updateProgress(gameState.currentQuestion, gameState.totalQuestions);
  }

  /**
   * Handle keypad button clicks
   * @param {HTMLElement} btn
   */
  handleKeypadClick(btn) {
    if (this.isAnswerPending) return;

    if (btn.classList.contains('submit-btn')) {
      this.submitAnswer();
    } else if (btn.classList.contains('backspace-btn')) {
      renderer.removeLastDigit();
    } else {
      const digit = btn.dataset.digit;
      if (digit !== undefined) {
        renderer.addDigitToInput(digit);
      }
    }
  }

  /**
   * Handle keyboard input
   * @param {KeyboardEvent} event
   */
  handleKeyboard(event) {
    if (!gameState.isGameActive || this.isAnswerPending) return;

    // Number keys
    if (event.key >= '0' && event.key <= '9') {
      renderer.addDigitToInput(event.key);
      event.preventDefault();
    }
    // Backspace
    else if (event.key === 'Backspace') {
      renderer.removeLastDigit();
      event.preventDefault();
    }
    // Enter
    else if (event.key === 'Enter') {
      this.submitAnswer();
      event.preventDefault();
    }
  }

  /**
   * Submit the user's answer
   */
  submitAnswer() {
    const answerStr = renderer.getAnswer();
    if (!answerStr) return;

    this.isAnswerPending = true;

    const userAnswer = parseInt(answerStr, 10);
    const isCorrect = gameState.isAnswerCorrect(userAnswer);

    if (isCorrect) {
      gameState.recordCorrectAnswer();
      audioManager.playSuccess();
      renderer.showFeedback(true);
      renderer.launchConfetti();
    } else {
      gameState.recordIncorrectAnswer();
      audioManager.playFailure();
      renderer.showFeedback(false, gameState.correctAnswer);
    }

    renderer.updateStats(gameState.getStats());

    // Wait before showing next question
    setTimeout(() => {
      if (gameState.nextQuestion()) {
        this.generateNewQuestion();
      } else {
        this.endGame();
      }
      this.isAnswerPending = false;
    }, CONFIG.FEEDBACK_DELAY);
  }

  /**
   * End the game and show results
   */
  endGame() {
    gameState.isGameActive = false;
    const results = gameState.getResults();
    renderer.showResults(results);
  }

  /**
   * Exit game with confirmation
   */
  exitGame() {
    if (confirm('Return to Home Screen?')) {
      gameState.isGameActive = false;
      renderer.showScreen('home');
    }
  }

  /**
   * Toggle sound on/off
   */
  toggleSound() {
    const isEnabled = audioManager.toggle();
    renderer.updateSoundButton(isEnabled);
  }

  /**
   * Play another round
   */
  playAgain() {
    renderer.showScreen('home');
    this.updateUIState();
  }

  /**
   * Update UI state to reflect current settings
   */
  updateUIState() {
    // Set difficulty button state
    renderer.elements.difficultyBtns.forEach(btn => {
      if (btn.dataset.level === gameState.difficulty) {
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('selected');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Set length button state
    renderer.elements.lengthBtns.forEach(btn => {
      if (parseInt(btn.dataset.length, 10) === gameState.totalQuestions) {
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('selected');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Update sound button
    renderer.updateSoundButton(audioManager.isEnabled());
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  try {
    window.game = new DivisionAdventure();
    console.log('Division Adventure initialized successfully');
  } catch (error) {
    console.error('Failed to initialize Division Adventure:', error);
    alert('Error initializing game. Please refresh the page.');
  }
});
