# Smart Password Generator

> Generate strong, random passwords right in your browser — private, fast and open source.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-planned-lightgrey?logo=github)](#live-demo)
![Version](https://img.shields.io/badge/version-1.0.0-7048e8)

## Project Description

**Smart Password Generator** is a lightweight, dependency-free web app that creates cryptographically secure random passwords using the browser's Web Crypto API. It was built for education, as a portfolio piece, and as a friendly starting point for open source contributors.

## Project Overview

- Pure **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No framework, no build step, no backend, no external requests.
- Runs by opening `index.html` or from any static host, including GitHub Pages (all paths are relative).
- Apple-inspired, minimalist interface with light and dark themes, accessible by keyboard and screen reader.
- Generated passwords are **never stored, logged or sent anywhere**.

## Live Demo

> **Status: not deployed yet.** The URL below is the *planned* GitHub Pages address and will not work until the repository is published and Pages is enabled.

Planned URL: <https://dhall-afdhal.github.io/smart-password-generator/>

## Screenshots

| Desktop — Light | Desktop — Dark |
| :---: | :---: |
| ![Desktop light mode](screenshots/desktop-light.png) | ![Desktop dark mode](screenshots/desktop-dark.png) |

| Mobile — Light | Mobile — Dark |
| :---: | :---: |
| <img src="screenshots/mobile-light.png" alt="Mobile light mode" width="260"> | <img src="screenshots/mobile-dark.png" alt="Mobile dark mode" width="260"> |

## Features

- Secure generation with `crypto.getRandomValues()` and **unbiased** selection (rejection sampling); `Math.random()` is never used.
- Length from **8 to 128** characters (slider + number field).
- Uppercase, lowercase, numbers and symbols toggles; every selected type is guaranteed to appear.
- Option to **avoid ambiguous characters** (`I l 1 O 0 o` and look-alike punctuation).
- **Strength indicator** and **entropy estimate**, with an explanation of its limitations.
- One-click **copy** (with toast notification) and **regenerate**.
- **Light and dark** themes (follows your system, remembered in Local Storage).
- **Reset** to default settings.
- Keyboard accessible, skip link, ARIA labels, visible focus, `prefers-reduced-motion` support.
- Responsive for desktop, tablet and smartphone.
- Strict Content Security Policy.

## Technology Stack

| Area | Technology |
| --- | --- |
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, Grid/Flexbox, `backdrop-filter`) |
| Logic | Vanilla JavaScript (ES6+) |
| Randomness | Web Crypto API |
| Icons | Inline SVG (Lucide-style, no external requests) |
| Tests | Node.js built-in test runner |

## Project Structure

```text
smart-password-generator/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css        # Base styles and components
│   │   ├── responsive.css   # Tablet / mobile adjustments
│   │   └── themes.css       # Light and dark design tokens
│   ├── js/
│   │   ├── app.js           # UI wiring, clipboard, toast
│   │   ├── generator.js     # Secure password generation
│   │   ├── strength.js      # Entropy and strength rating
│   │   └── theme.js         # Theme switching
│   ├── images/              # Logo
│   └── icons/               # Favicon
├── tests/
│   └── generator.test.js
├── screenshots/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
├── .gitignore
├── .nojekyll
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── SECURITY.md
└── CHANGELOG.md
```

## Getting Started

### Prerequisites

- Any modern browser.
- Optional: [Node.js](https://nodejs.org/) 18+ to run the unit tests.

### Installation

```bash
git clone https://github.com/dhall-afdhal/smart-password-generator.git
cd smart-password-generator
```

Then either open `index.html` directly in your browser, or serve the folder:

```bash
python -m http.server 8000
# open http://localhost:8000
```

Run the tests:

```bash
node --test tests/generator.test.js
```

## How to Use

1. Move the **length** slider (or type a number from 8 to 128).
2. Turn character types on or off. Optionally enable **Avoid ambiguous characters**.
3. A new password is generated automatically whenever you change a setting. Press **Regenerate** for another one.
4. Press **Copy**; a toast confirms the copy. Paste it into your password manager.
5. Use **Reset** to restore defaults and the moon/sun button to switch theme.

## Security and Privacy

- Uses `crypto.getRandomValues()`; characters are selected with rejection sampling to avoid modulo bias, then shuffled with Fisher–Yates using the same secure source.
- **No password is ever saved**: not in Local Storage, a database, logs, or any network request. The page ships a CSP of `default-src 'none'` with scripts and styles from `'self'` only.
- Local Storage holds only the theme name and non-sensitive settings (length and toggles).
- **Entropy limitations:** the estimate is `length × log₂(pool size)` and assumes uniformly random characters. It reflects the generator, not password reuse, breaches, phishing, or how a website stores your password. Treat it as guidance, not a guarantee.
- Copying places the password on the system clipboard, which other apps may read. Clear it after use, and prefer a password manager.
- Found a vulnerability? See [SECURITY.md](SECURITY.md).

## Browser Compatibility

The app needs `crypto.getRandomValues`, CSS custom properties and `Clipboard API` (with a legacy fallback). Only the browsers listed under *Tested* below were actually run; the rest is expected from feature support, not verified.

| Browser | Status |
| --- | --- |
| Google Chrome 159 (desktop, headless, Windows) | Tested — see below |
| Microsoft Edge, Firefox, Safari, mobile browsers | Not yet tested — expected to work (modern evergreen versions) |

### Test results (v1.0.0)

Run on 2026-12-20, Windows, Google Chrome (headless, Chrome DevTools Protocol) plus Node.js 24:

| Area | How it was tested | Result |
| --- | --- | --- |
| Min/max length | Unit test + UI (slider 8 and 128, number field clamping) | Passed |
| All 15 type combinations | Unit test (200 passwords per combo and length) + UI | Passed |
| No type selected | Unit test (error thrown) + UI (error shown, Copy/Regenerate disabled) | Passed |
| Each type present | Unit + UI | Passed |
| Unbiased randomness | Rejection-sampling unit test, uniformity check, `Math.random` blocked | Passed |
| Copy button | Chrome via `http://localhost` (clipboard read back) and `file://` (real click) | Passed |
| Theme switching | Toggle, persistence after reload | Passed |
| Responsive layout | 1280, 768, 375, 320 px: no horizontal scrolling | Passed |
| Keyboard navigation | Tab order, Space on switches, arrow keys on slider | Passed |
| Console errors | Console, exceptions and log entries monitored | None found |

Not tested: Firefox, Safari, Edge, real phones/tablets, and screen readers. Automated checks do not replace a manual accessibility audit. The automation script is a dev-only helper and is not included in this repository.

## Roadmap

- [ ] Passphrase (word-based) mode
- [ ] Pronounceable password option
- [ ] Custom excluded characters
- [ ] Password history that lives in memory only
- [ ] Multi-language interface
- [ ] Installable PWA (offline support)
- [ ] Automated browser tests

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and use the issue and pull request templates.

## License

Released under the [MIT License](LICENSE).

## Author

**Afdhal** — [DHA Production](https://dhaproduction.com)

- GitHub: [@dhall-afdhal](https://github.com/dhall-afdhal)
- Website: <https://dhaproduction.com>

## Acknowledgements

- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API) documentation by MDN.
- [Lucide](https://lucide.dev/) for the icon style (icons are inlined as SVG).
- [OWASP](https://owasp.org/) guidance on password and cryptographic practices.
- Everyone who contributes to open source.
#   s m a r t - p a s s w o r d - g e n e r a t o r  
 