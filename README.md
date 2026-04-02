# Pong AI vs Player

A classic Pong game implemented in HTML5 Canvas with JavaScript, featuring player vs AI gameplay and a game over screen.

## Features

- **Player Controls**: Use Up/Down arrow keys to move the left paddle.
- **AI Opponent**: The right paddle is controlled by a simple AI that tracks the ball.
- **Game Mechanics**:
  - Ball bounces off paddles with angle based on hit position.
  - Ball speed increases on paddle hits.
  - Scores are tracked for both player and AI.
- **Game Over**: First to 7 points wins, with a restart option.
- **Visuals**: Retro-style with cyan accents on black background.

## How to Play

1. Open `index.html` in a web browser.
2. Use the **Up Arrow** or **Down Arrow** keys to control your paddle.
3. Try to score by getting the ball past the AI's paddle.
4. The game ends when either player reaches 7 points.
5. Click **Restart** to play again.

## Files

- `index.html`: Main HTML file with the game structure.
- `styles.css`: CSS styles for the game layout and appearance.
- `script.js`: JavaScript code handling game logic, rendering, and controls.

## Requirements

- A modern web browser with HTML5 Canvas support (e.g., Chrome, Firefox, Safari, Edge).

## Customization

- **AI Difficulty**: Adjust the AI movement speed in `script.js` by changing the multiplier in `ai.y -= speed * 0.75;`.
- **Max Score**: Change `maxScore` in `script.js` to set a different winning score.
- **Paddle/Ball Speed**: Modify `speed`, `paddleWidth`, `paddleHeight`, or ball properties in `script.js`.

## License

This project is open-source and free to use for educational purposes.
