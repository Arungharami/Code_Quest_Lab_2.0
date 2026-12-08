# Privacy and security review

| Check | How it is enforced | Evidence |
|---|---|---|
| No accounts or personal data | No forms submit anywhere. The only persistence is `localStorage`. | `tests/unit/progress.test.ts` "stores no identity fields" |
| No third-party requests | Self-hosted fonts, no analytics, CSP `connect-src 'self'` | `tests/e2e/privacy.spec.ts` records every request on key pages and in 3D mode |
| No live AI | Prompt studio replies come from `engines/prompt-engine` | code review; no network calls |
| Private info typed by children | Prompt checker flags email, phone, address, password, name, school and birthday, and nothing is stored | unit + e2e tests |
| Security headers | `next.config.ts`: CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy | `privacy.spec.ts` "security headers are set" |
| Private publishing files | `.gitignore` rules, `npm run validate:content` file scan, allow-list for `public/book-preview` | CI step + e2e "private publishing files are not served" |
| Secrets | None needed. The validate script scans for common key formats. | CI |

CSP allows `'unsafe-inline'` for scripts and styles because Next.js inlines its bootstrap and the theme script. A nonce-based CSP would need dynamic rendering, which this static site avoids.

This is an engineering review, not a legal opinion. COPPA or other legal review is needed before adding any feature that collects or sends personal information.
