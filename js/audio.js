/**
 * Audio manager for Division Adventure
 * Handles sound effects using Web Audio API with optimized context reuse
 */

class AudioManager {
  constructor() {
    this.audioContext = null;
    this.enabled = this.loadSoundPreference();
  }

  /**
   * Initialize or get existing audio context
   * Lazy loads to prevent browser warnings
   * @returns {AudioContext|null}
   */
  getAudioContext() {
    if (!this.audioContext) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.audioContext = new AudioContext();
      } catch (error) {
        console.warn('Web Audio API not supported:', error);
        return null;
      }
    }
    return this.audioContext;
  }

  /**
   * Resume audio context if suspended (required for some browsers)
   */
  resumeContext() {
    const ctx = this.getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(error => console.warn('Could not resume audio context:', error));
    }
  }

  /**
   * Play a success sound
   */
  playSuccess() {
    if (!this.enabled) return;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    this.resumeContext();

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = CONFIG.AUDIO.success.type;
      osc.frequency.value = CONFIG.AUDIO.success.frequency;
      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + CONFIG.AUDIO.success.duration);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + CONFIG.AUDIO.success.duration);
    } catch (error) {
      console.warn('Error playing success sound:', error);
    }
  }

  /**
   * Play a failure sound
   */
  playFailure() {
    if (!this.enabled) return;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    this.resumeContext();

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = CONFIG.AUDIO.failure.type;
      osc.frequency.value = CONFIG.AUDIO.failure.frequency;
      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + CONFIG.AUDIO.failure.duration);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + CONFIG.AUDIO.failure.duration);
    } catch (error) {
      console.warn('Error playing failure sound:', error);
    }
  }

  /**
   * Toggle sound on/off
   * @returns {boolean} New sound state
   */
  toggle() {
    this.enabled = !this.enabled;
    this.saveSoundPreference();
    return this.enabled;
  }

  /**
   * Load user's sound preference from local storage
   * @returns {boolean}
   */
  loadSoundPreference() {
    try {
      const saved = localStorage.getItem(CONFIG.STORAGE_KEYS.soundEnabled);
      return saved === null ? true : saved === 'true';
    } catch (error) {
      console.warn('Could not access localStorage:', error);
      return true;
    }
  }

  /**
   * Save sound preference to local storage
   */
  saveSoundPreference() {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEYS.soundEnabled, String(this.enabled));
    } catch (error) {
      console.warn('Could not save to localStorage:', error);
    }
  }

  /**
   * Get current sound state
   * @returns {boolean}
   */
  isEnabled() {
    return this.enabled;
  }
}

// Global audio manager instance
const audioManager = new AudioManager();
