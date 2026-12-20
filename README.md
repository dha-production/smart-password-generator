<div align="center">

  <img src="assets/images/logo.svg" alt="Smart Password Generator Logo" width="100">

  # Smart Password Generator

  **Generate strong, random passwords directly in your browser.**

  Private • Lightweight • Secure • Open Source

  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

  [![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](LICENSE)
  ![Version](https://img.shields.io/badge/Version-1.0.0-7048E8?style=flat-square)
  ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Planned-lightgrey?style=flat-square&logo=github)
  ![Dependencies](https://img.shields.io/badge/Runtime_Dependencies-0-success?style=flat-square)

  [Live Demo](#live-demo) ·
  [Features](#features) ·
  [Installation](#installation) ·
  [Documentation](#documentation) ·
  [Report Bug](https://github.com/dha-production/smart-password-generator/issues)

  <sub>Designed and developed by DHA Production</sub>

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [How to Use](#how-to-use)
- [Security and Privacy](#security-and-privacy)
- [Browser Compatibility](#browser-compatibility)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)
- [Acknowledgements](#acknowledgements)

---

## About the Project

**Smart Password Generator** is a modern, lightweight, and
dependency-free web application designed to generate random
passwords directly within the user's browser.

The application utilizes the browser's **Web Crypto API** to
provide cryptographically secure randomness without requiring
a backend server, database, or external API.

This project was developed by **DHA Production** as an
educational resource, developer portfolio, and open-source
contribution focused on web development, cybersecurity
awareness, and digital privacy.

### Project Objectives

- Promote better password security practices.
- Demonstrate the implementation of the Web Crypto API.
- Provide a lightweight and privacy-focused application.
- Deliver a modern and accessible user experience.
- Encourage learning and open-source collaboration.

### Project Highlights

- No backend server.
- No database.
- No runtime dependencies.
- No external application requests.
- No password tracking.
- No password storage.
- No build process required.

---

## Live Demo

> [!NOTE]
> GitHub Pages deployment is currently planned.
> The following URL will become available once deployment
> has been successfully configured.

**Planned Demo:**

https://dha-production.github.io/smart-password-generator/

---

## Screenshots

### Desktop Interface

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Desktop Light](screenshots/desktop-light.png) | ![Desktop Dark](screenshots/desktop-dark.png) |

### Mobile Interface

<div align="center">

| Light Mode | Dark Mode |
| :---: | :---: |
| <img src="screenshots/mobile-light.png" alt="Mobile Light Mode" width="260"> | <img src="screenshots/mobile-dark.png" alt="Mobile Dark Mode" width="260"> |

</div>

---

## Features

| Feature | Description |
| --- | --- |
| Secure Password Generation | Uses the Web Crypto API for cryptographically secure randomness. |
| Custom Password Length | Supports passwords from 8 to 128 characters. |
| Uppercase Characters | Includes uppercase letters. |
| Lowercase Characters | Includes lowercase letters. |
| Numeric Characters | Includes numbers from 0 to 9. |
| Special Characters | Includes symbols and punctuation. |
| Ambiguous Character Filter | Excludes visually similar characters. |
| Password Strength Indicator | Displays an estimated password strength rating. |
| Entropy Estimation | Provides an approximate password entropy value. |
| Copy to Clipboard | Copies generated passwords with one click. |
| Regenerate Password | Generates a new random password instantly. |
| Theme Switching | Supports light and dark themes. |
| Persistent Preferences | Stores non-sensitive preferences locally. |
| Responsive Design | Supports desktop, tablet, and mobile layouts. |
| Accessibility | Includes keyboard navigation and ARIA labels. |
| Content Security Policy | Restricts unnecessary external resources. |

---

## Technology Stack

<div align="center">

| Technology | Purpose |
| :---: | --- |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) | Semantic page structure |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) | Styling and responsive layouts |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) | Application logic |
| ![Web Crypto](https://img.shields.io/badge/Web_Crypto_API-2563EB) | Cryptographically secure randomness |
| ![SVG](https://img.shields.io/badge/SVG-FFB13B?logo=svg&logoColor=black) | Lightweight interface icons |
| ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white) | Development and unit testing |
| ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?logo=github&logoColor=white) | Planned static website hosting |

</div>

---

## Project Structure

```text
smart-password-generator/
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   └── config.yml
│   └── PULL_REQUEST_TEMPLATE.md
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── themes.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── generator.js
│   │   ├── strength.js
│   │   └── theme.js
│   │
│   ├── images/
│   │   └── logo.svg
│   │
│   └── icons/
│       └── favicon.svg
│
├── screenshots/
│   ├── desktop-light.png
│   ├── desktop-dark.png
│   ├── mobile-light.png
│   └── mobile-dark.png
│
├── tests/
│   └── generator.test.js
│
├── .gitignore
├── .nojekyll
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── SECURITY.md
└── index.html
```

### Directory Description

| Directory / File | Description |
| --- | --- |
| `assets/css/` | Application stylesheets and theme configuration. |
| `assets/js/` | Password generation and application logic. |
| `assets/images/` | Project branding and image assets. |
| `assets/icons/` | Application icons and favicon. |
| `screenshots/` | Application interface previews. |
| `tests/` | Automated unit tests. |
| `.github/` | GitHub issue and pull request templates. |
| `index.html` | Main application entry point. |
| `README.md` | Main project documentation. |
| `SECURITY.md` | Security policy and vulnerability reporting. |
| `CONTRIBUTING.md` | Open-source contribution guidelines. |
| `CHANGELOG.md` | Project version history. |
| `LICENSE` | MIT software license. |

---

## Getting Started

Follow the instructions below to run the application
on your local machine.

### Prerequisites

- A modern web browser.
- Git for cloning the repository.
- Python 3 (optional, for running a local server).
- Node.js 18 or newer (optional, for running tests).

No additional runtime dependencies are required.

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/dha-production/smart-password-generator.git
```

### 2. Navigate to the Project Directory

```bash
cd smart-password-generator
```

### 3. Run the Application

Open the following file directly in your browser:

```text
index.html
```

Alternatively, run a local development server.

#### Using Python

```bash
python -m http.server 8000
```

#### Using PHP

```bash
php -S localhost:8000
```

Open the application at:

```text
http://localhost:8000
```

> [!TIP]
> Running the application through localhost is recommended
> for testing browser features such as the Clipboard API.

---

## How to Use

1. Select the desired password length between 8 and 128 characters.
2. Enable or disable the available character categories.
3. Optionally enable the ambiguous character filter.
4. Review the generated password and strength indicator.
5. Click **Regenerate** to generate a new password.
6. Click **Copy** to copy the password to your clipboard.
7. Store the password in a trusted password manager.
8. Use the theme button to switch between light and dark modes.
9. Click **Reset** to restore the default configuration.

---

## Security and Privacy

Security and user privacy are core design objectives
of this project.

### Cryptographically Secure Randomness

The application uses:

```javascript
crypto.getRandomValues()
```

Instead of:

```javascript
Math.random()
```

The implementation uses rejection sampling to avoid
modulo bias and a Fisher-Yates shuffle powered by the
same cryptographically secure random source.

### Privacy Principles

- Passwords are generated locally within the browser.
- Passwords are not transmitted to external servers.
- Passwords are not stored in Local Storage.
- Passwords are not recorded in application logs.
- No user account is required.
- No analytics or tracking services are integrated.
- No external password generation API is required.

### Local Storage

Local Storage is used exclusively for non-sensitive
application preferences, including:

- Selected theme.
- Password length.
- Character category preferences.
- Ambiguous character preferences.

### Entropy Estimation

Password entropy is approximated using the following formula:

```text
Entropy = Length × log₂(Character Pool Size)
```

Where:

- `Length` represents the number of password characters.
- `Character Pool Size` represents the number of available characters.
- `Entropy` is expressed in bits.

> [!IMPORTANT]
> This formula assumes independent, uniformly distributed
> character selection. Enforcing character category
> requirements may change the actual distribution.
>
> The displayed entropy is an approximation, not a
> guarantee of password security.

### Clipboard Security

Copying a password places it in the system clipboard.
Other applications may have access to clipboard contents.

Users are encouraged to clear the clipboard after use
and store passwords in a trusted password manager.

### Security Policy

To report a vulnerability, please refer to:

[SECURITY.md](SECURITY.md)

> [!WARNING]
> This project has not undergone an independent
> professional security audit. Automated tests do not
> constitute a security certification.

---

## Browser Compatibility

| Browser | Compatibility Status |
| --- | --- |
| Google Chrome 159 | Tested |
| Microsoft Edge | Expected to work — not tested |
| Mozilla Firefox | Expected to work — not tested |
| Apple Safari | Expected to work — not tested |
| Mobile Browsers | Expected to work — not tested on physical devices |

The application requires support for:

- Web Crypto API.
- CSS Custom Properties.
- CSS Grid and Flexbox.
- JavaScript ES6+.
- Clipboard API or the implemented fallback.

---

## Testing

The project includes automated unit tests using
the built-in Node.js test runner.

### Run Unit Tests

```bash
node --test tests/generator.test.js
```

### Reported Test Environment

| Environment | Details |
| --- | --- |
| Application Version | v1.0.0 |
| Operating System | Windows |
| Browser | Google Chrome 159 (Headless) |
| Runtime | Node.js 24 |
| Test Date | December 20, 2026 |

### Reported Test Results

| Test Scenario | Result |
| --- | :---: |
| Minimum password length | Passed |
| Maximum password length | Passed |
| All 15 character category combinations | Passed |
| No character category selected | Passed |
| Required character category inclusion | Passed |
| Rejection sampling | Passed |
| Randomness distribution checks | Passed |
| Clipboard functionality | Passed |
| Theme switching | Passed |
| Theme persistence | Passed |
| Responsive layout at 1280px | Passed |
| Responsive layout at 768px | Passed |
| Responsive layout at 375px | Passed |
| Responsive layout at 320px | Passed |
| Keyboard navigation | Passed |
| JavaScript console errors | None found |

### Testing Limitations

The following environments have not yet been tested:

- Mozilla Firefox.
- Microsoft Edge.
- Apple Safari.
- Physical mobile devices.
- Physical tablet devices.
- Screen readers.
- Independent security audits.

Automated browser checks were performed using a
development-only helper that is not included in
this repository.

---

## Roadmap

### Version 1.0.0

- [x] Secure password generation.
- [x] Custom password length.
- [x] Character category customization.
- [x] Ambiguous character filtering.
- [x] Password strength indicator.
- [x] Entropy estimation.
- [x] Clipboard integration.
- [x] Light and dark themes.
- [x] Responsive interface.
- [x] Unit testing.
- [x] Project documentation.

### Future Development

- [ ] Passphrase generator.
- [ ] Pronounceable password generator.
- [ ] Custom excluded characters.
- [ ] Optional in-memory password history.
- [ ] Multi-language support.
- [ ] Progressive Web App (PWA).
- [ ] Offline installation support.
- [ ] Automated browser testing.
- [ ] GitHub Actions integration.
- [ ] Independent accessibility review.
- [ ] GitHub Pages deployment.

---

## Documentation

Additional project documentation is available
in the following files:

| Document | Description |
| --- | --- |
| [README.md](README.md) | Project overview and installation guide. |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines. |
| [SECURITY.md](SECURITY.md) | Security policy and vulnerability reporting. |
| [CHANGELOG.md](CHANGELOG.md) | Release notes and version history. |
| [LICENSE](LICENSE) | Software licensing information. |

---

## Contributing

Contributions are welcome from developers,
students, designers, and open-source enthusiasts.

### Contribution Workflow

1. Fork this repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the available tests.
5. Commit your changes.
6. Push your branch.
7. Open a pull request.

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/smart-password-generator.git

# Enter the project directory
cd smart-password-generator

# Create a feature branch
git switch -c feature/new-feature

# Stage your changes
git add .

# Commit your changes
git commit -m "feat: add new feature"

# Push your feature branch
git push -u origin feature/new-feature
```

Please review the [Contribution Guidelines](CONTRIBUTING.md)
before submitting a pull request.

### Commit Convention

This project follows the Conventional Commits format.

| Prefix | Description |
| --- | --- |
| `feat:` | Introduce a new feature. |
| `fix:` | Resolve a bug. |
| `docs:` | Update documentation. |
| `style:` | Update code formatting. |
| `refactor:` | Improve existing code structure. |
| `perf:` | Improve application performance. |
| `test:` | Add or update tests. |
| `chore:` | Perform maintenance tasks. |
| `ci:` | Update CI/CD configuration. |
| `build:` | Update build configuration. |

---

## Issues and Support

If you encounter a bug, have a suggestion,
or would like to request a new feature, please
use the GitHub Issues page.

[Report a Bug](https://github.com/dha-production/smart-password-generator/issues/new?template=bug_report.md)

[Request a Feature](https://github.com/dha-production/smart-password-generator/issues/new?template=feature_request.md)

[View All Issues](https://github.com/dha-production/smart-password-generator/issues)

For security-related concerns, please follow the
instructions in [SECURITY.md](SECURITY.md).

---

## License

This project is released under the **MIT License**.

You are free to use, modify, distribute, and
incorporate this software into personal or
commercial projects, subject to the terms of
the license.

See the [LICENSE](LICENSE) file for more information.

---

## Author

<div align="center">

  <img src="https://github.com/dhall-afdhal.png" alt="Afdhal" width="100">

  ### Afdhal

  **Founder of DHA Production | Software Developer**

  Passionate about software development, web technologies,
  digital innovation, and open-source collaboration.

  [![GitHub](https://img.shields.io/badge/GitHub-dhall--afdhal-181717?style=for-the-badge&logo=github)](https://github.com/dhall-afdhal)
  [![Organization](https://img.shields.io/badge/Organization-DHA_Production-2563EB?style=for-the-badge&logo=github)](https://github.com/dha-production)
  [![Website](https://img.shields.io/badge/Website-DHA_Production-22C55E?style=for-the-badge&logo=googlechrome&logoColor=white)](https://dhaproduction.com)

</div>

---

## Acknowledgements

Special thanks to the following resources and communities:

- [MDN Web Docs](https://developer.mozilla.org/)
- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [Lucide Icons](https://lucide.dev/)
- [OWASP Foundation](https://owasp.org/)
- [Shields.io](https://shields.io/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Open Source Community](https://github.com/)

---

## Support This Project

If you find this project useful, consider supporting
its development by:

- Giving this repository a star.
- Forking the repository.
- Reporting bugs.
- Suggesting new features.
- Contributing improvements.
- Sharing this project with other developers.

---

<div align="center">

  <img src="assets/images/logo.svg" alt="Project Logo" width="60">

  **DHA PRODUCTION**

  *Build. Innovate. Share.*

  Developed with dedication to technology and open source.

  Copyright © 2026 Afdhal & DHA Production.

  Released under the MIT License.

  [Back to Top](#smart-password-generator)

</div>
