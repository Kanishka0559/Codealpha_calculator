# Scientific Calculator

A sleek, glassmorphism-inspired scientific calculator built with plain HTML, CSS, and JavaScript. It supports standard arithmetic operations plus common scientific functions such as trigonometric calculations, logarithms, square/cube, factorial, inverse, absolute value, exponentials, and constant values like $\pi$ and $e$.

## Features

- Basic arithmetic operations: addition, subtraction, multiplication, division, percentage
- Scientific functions:
  - `sin`, `cos`, `tan`
  - `sin⁻¹`, `cos⁻¹`, `tan⁻¹`
  - `log`, `ln`, `sqrt`
  - `x²`, `x³`, `x!`, `1/x`, `|x|`, `exp`
- Degree/Radian toggle
- Expression history display
- Keyboard support for quick input
- Responsive layout for desktop and mobile screens

## Project Structure

- [index.html](index.html) — calculator layout and button controls
- [style.css](style.css) — glassmorphism styling and responsive design
- [script.js](script.js) — calculator logic, expression evaluation, and keyboard support

## Run Locally

Because this is a static project, there is no dependency installation needed.

1. Open [index.html](index.html) in your browser, or
2. Serve the folder using a simple local server such as:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Usage

- Click the calculator buttons to enter expressions.
- Press `=` to evaluate the expression.
- Use `AC` to clear the screen.
- Use `⌫` to delete the last character.
- Use `DEG` / `RAD` to change the angle mode for trigonometric functions.

## Keyboard Shortcuts

- `Enter` → evaluate
- `Backspace` → delete last character
- `Escape` → clear the screen
- Numeric keys and operators can be typed directly

## Notes

The calculator uses the Math.js library via a CDN for expression evaluation, so an internet connection is required for the script to load from the browser.

## License

This project is open for educational and personal use.
