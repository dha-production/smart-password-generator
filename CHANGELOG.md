# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-20

### Added
- Password generation with `crypto.getRandomValues()` and unbiased (rejection-sampling) character selection.
- Length control from 8 to 128 characters (slider and number field).
- Options for uppercase, lowercase, numbers, symbols and avoiding ambiguous characters.
- Guaranteed presence of every selected character type.
- Strength indicator and entropy estimate, with an explanation of its limitations.
- Copy and regenerate buttons, and a toast notification after copying.
- Light and dark themes (follows the system preference, remembered in Local Storage).
- Reset-to-defaults button.
- Keyboard accessibility, skip link, ARIA labels and `prefers-reduced-motion` support.
- Responsive layout for desktop, tablet and smartphone.
- Unit tests (`tests/generator.test.js`) using the Node.js built-in test runner.
- Documentation: README, CONTRIBUTING, SECURITY, issue and pull request templates, MIT license.
