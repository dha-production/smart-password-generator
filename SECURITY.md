# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.0.x   | Yes       |

## Security design

- Passwords are generated with `crypto.getRandomValues()`; `Math.random()` is never used.
- Character selection uses rejection sampling to avoid modulo bias.
- Generated passwords exist only in memory and in the page; they are never written to Local Storage, logs, or any network request.
- The app makes no network requests and ships a strict Content Security Policy (`default-src 'none'`, scripts and styles from `'self'` only).
- Only the theme and non-sensitive settings (length and toggles) are saved in Local Storage.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

1. Use GitHub's private reporting: **Security → Report a vulnerability** on the repository
   (<https://github.com/dhall-afdhal/smart-password-generator/security/advisories/new>).
2. If that is unavailable, contact the maintainer through <https://dhaproduction.com> and ask for a private channel. Do not include exploit details in the first message.

Please include a description, reproduction steps, affected browser/version and the potential impact.

You can expect an acknowledgement within 7 days. Fixes are released as soon as reasonably possible and credited in the changelog unless you prefer to stay anonymous. This is a volunteer-maintained project, so no fixed response time or bug bounty is guaranteed.

## Out of scope

- Weaknesses in a browser's own random number generator or clipboard.
- The strength of passwords you create yourself outside this tool.
- Malware or browser extensions on a user's device.
