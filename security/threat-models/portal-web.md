# Threat Model: Contoso Portal Web

**Methodology:** STRIDE per element · **Version:** 1 · **Owner:** Product security, Contoso Global
**Reviewed:** 28 October 2026 · **Next review:** April 2027

## System

The Node.js front of the Contoso Cloud Portal. Browsers sign in through the portal's identity provider; the front calls the Payments API on the customer's behalf.

## Threats and mitigations

| ID | Element | STRIDE | Threat | Mitigation | Status |
| --- | --- | --- | --- | --- | --- |
| W1 | Browser session | Spoofing | Session cookie stolen through cross-site scripting | Content Security Policy, HttpOnly and Secure cookies | Mitigated |
| W2 | Requests | Tampering | Cross-site request forgery on account changes | SameSite cookies and anti-forgery tokens | Mitigated |
| W3 | Proxy to Payments API | Information disclosure | Server-side request forgery through the account id | Account id encoded, base address fixed by configuration | Mitigated |
| W4 | Dependencies | Elevation of privilege | Prototype pollution in lodash 4.17.20 (GHSA-35jh-r3h4-6jhm) and axios 0.21.1 | Lock file, SBOM per release, release gate | **Open**: updates planned |
| W5 | Front | Denial of service | Large JSON bodies | Body size limit in express.json | Mitigated |
