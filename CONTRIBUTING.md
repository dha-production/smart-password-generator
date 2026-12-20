# Contributing to Smart Password Generator

Thanks for your interest in improving this project! Contributions of all sizes are welcome: bug reports, documentation, tests, design and code.

## Ground rules

- Be respectful and constructive.
- Keep the project dependency-free: plain HTML, CSS and vanilla JavaScript (ES6+). No frameworks, build steps, backends or external requests.
- **Never** use `Math.random()` for passwords and **never** store, log or transmit generated passwords.
- No inline CSS or inline JavaScript (the Content Security Policy blocks them).

## Getting started

1. Fork the repository and clone your fork.
2. Create a branch: `git checkout -b feature/short-description`.
3. Open `index.html` in a browser, or serve the folder (for example `python -m http.server 8000`).
4. Make your change.
5. Run the tests (Node.js 18+):
   ```bash
   node --test tests/generator.test.js
   ```
6. Commit with a clear message (e.g. `fix: clamp length when typing 0`) and open a pull request.

## Code style

- Two-space indentation, double quotes in JavaScript, semicolons.
- Small, single-purpose functions with clear names; comment the *why*, not the *what*.
- Reuse CSS variables from `assets/css/themes.css` instead of hard-coded colours.
- Keep UI logic in `app.js`; password logic in `generator.js`; strength logic in `strength.js`.
- Support keyboard users and screen readers (labels, focus styles, ARIA where needed).
- Respect `prefers-reduced-motion`.

## Before opening a pull request

- [ ] Unit tests pass and new logic has tests.
- [ ] Checked in light and dark themes.
- [ ] Checked on a narrow (mobile) viewport.
- [ ] Operable with the keyboard only.
- [ ] No console errors or warnings.
- [ ] README / CHANGELOG updated if behaviour changed.

## Reporting bugs and requesting features

Use the issue templates. For security issues, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

By contributing you agree that your contributions are licensed under the [MIT License](LICENSE).
