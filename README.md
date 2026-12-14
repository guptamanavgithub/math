# Division Adventure

A modern, interactive educational math game for practicing division skills. Built with vanilla JavaScript, HTML5, and CSS3.

## Features

✨ **Educational**
- Three difficulty levels (Easy, Medium, Hard)
- Adaptive question generation
- Real-time accuracy tracking

🎮 **Game Modes**
- Timed sessions (10 or 20 questions)
- Unlimited practice mode
- Star rating system based on accuracy

🎨 **User Experience**
- Responsive design (mobile and desktop)
- Keyboard and touchpad support
- Sound effects and visual feedback
- Confetti animation for correct answers
- Persistent high score tracking

♿ **Accessibility**
- ARIA labels and semantic HTML
- Keyboard navigation support
- Screen reader compatible
- Motion preferences respected

## Project Structure

```
division-adventure/
├── index.html              # Main HTML file with semantic structure
├── styles/
│   └── main.css           # Comprehensive CSS with modern patterns
└── js/
    ├── config.js          # Centralized game configuration
    ├── utils.js           # Utility functions and helpers
    ├── audio.js           # Audio manager (Web Audio API)
    ├── renderer.js        # DOM manipulation and rendering
    ├── gameState.js       # Game state management
    └── app.js             # Main application controller
```

## Technology Stack

- **HTML5**: Semantic markup with ARIA support
- **CSS3**: Modern layouts (Flexbox, Grid), animations, responsive design
- **JavaScript ES6+**: Modular architecture, class-based components
- **Web Audio API**: Synthesized sound effects
- **LocalStorage API**: Persistent high score storage

## Game Mechanics

### Difficulty Levels

| Level  | Divisor | Answer Range | Complexity |
|--------|---------|--------------|-----------|
| Easy   | 2-10    | 1-10         | Simple    |
| Medium | 2-12    | 10-25        | Moderate  |
| Hard   | 2-12    | 25-80        | Advanced  |

### Scoring

- **Score**: Number of correct answers
- **Streak**: Current consecutive correct answers
- **Accuracy**: Percentage of correct answers
- **Stars**: 1-5 based on accuracy thresholds

## Installation & Usage

### Quick Start

1. Open `index.html` in a modern web browser
2. Select difficulty and game length
3. Click "🚀 Start Adventure"
4. Answer division problems using the keypad or keyboard
5. View results and high scores

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Enter digit |
| `Backspace` | Delete last digit |
| `Enter` | Submit answer |

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires:
- ES6+ JavaScript support
- Web Audio API (optional for audio)
- LocalStorage (optional for high score persistence)

## Code Architecture

### Modular Design

The application follows a modular architecture with clear separation of concerns:

1. **config.js** - Configuration object for all game parameters
2. **utils.js** - Reusable utility functions
3. **audio.js** - AudioManager class for sound effects
4. **renderer.js** - Renderer class for DOM updates
5. **gameState.js** - GameState class for game logic
6. **app.js** - DivisionAdventure main controller

### Key Design Patterns

- **Singleton Pattern**: Global instances (audioManager, renderer, gameState)
- **Observer Pattern**: Event-driven interactions
- **MVC Pattern**: Clear separation between Model (gameState), View (renderer), and Controller (app)
- **Lazy Initialization**: Audio context created on first use

## Performance Optimizations

✅ Optimized Audio Context - reused across all sounds instead of creating new instances

✅ Canvas Resize Handling - properly updates confetti canvas on window resize

✅ Local Storage Caching - best scores persisted between sessions

✅ CSS Transitions - GPU-accelerated animations

✅ Event Delegation - Single event listeners with delegation patterns

## Accessibility Features

- Semantic HTML structure
- ARIA labels and live regions
- Keyboard navigation support
- Screen reader support
- Color contrast compliance (WCAG AA)
- Respects prefers-reduced-motion

## Future Enhancements

- 📊 Statistics dashboard (games played, average accuracy)
- 🌙 Dark mode support
- 🏅 Achievement badges system
- 👥 Multiplayer leaderboard
- 🎯 Customizable difficulty ranges
- 🌍 Multiple language support

## Development

### Code Style

- Use clear, descriptive variable names
- Include JSDoc comments for functions
- Follow ES6+ conventions
- Avoid global variables (use module scope)
- Error handling with try-catch for risky operations

### Testing

Manual testing checklist:
- [ ] All difficulty levels generate correct problems
- [ ] Keyboard input works (0-9, Backspace, Enter)
- [ ] Sound toggle persists across sessions
- [ ] High scores update correctly
- [ ] Responsive layout works on mobile
- [ ] Confetti animation displays properly
- [ ] Screen readers announce questions and feedback

## Browser Console

The app exposes a global `window.game` object for debugging:

```javascript
// Check game state
console.log(gameState);

// Access audio manager
audioManager.playSuccess();
audioManager.toggle();

// View renderer elements
console.log(renderer.elements);
```

## License

This project is part of the Division Adventure educational series.

## Credits

Built with modern web standards and best practices.

---

**Version**: 2.0.0 (Refactored with industry standards)
**Last Updated**: 2024
