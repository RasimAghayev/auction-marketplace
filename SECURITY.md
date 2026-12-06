# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Auction Marketplace seriously. If you discover a
security vulnerability, please report it to us responsibly.

### How to Report

Please email security concerns to the repository owner or open a private
security advisory through GitHub's security advisory feature.

Do not open a public issue for security vulnerabilities until they have been
addressed.

### What to Include

To help us investigate and resolve the issue quickly, please include:

- A description of the vulnerability
- Steps to reproduce the issue
- Any affected versions or components
- Potential impact and severity
- Suggested remediation (if known)

### Response Timeline

- **Initial acknowledgment**: Within 3 business days
- **Status update**: Within 7 business days
- **Resolution**: Depends on the complexity of the issue

## Security Best Practices

This project follows these security practices:

- JWT/Sanctum authentication with token expiration
- Rate limiting on auth endpoints
- Input validation on all requests
- CORS configuration
- Secure file upload validation
- XSS protection with CSP headers
- Audit logging for sensitive operations
- Dependency vulnerability scanning via Dependabot and GitHub Secret Scanning

## Disclosure

Once a vulnerability is confirmed and patched, we will:

- Publish a security advisory
- Credit the reporter (if desired)
- Release a patch version

Thank you for helping keep Auction Marketplace secure.
