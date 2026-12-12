# Security Policy

## Supported Versions

We actively support the following versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to **security@auction-marketplace.example.com**.

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

### What to Include

When reporting a vulnerability, please include:

1. **Description** of the vulnerability
2. **Steps to reproduce** the issue
3. **Potential impact** assessment
4. **Affected versions** (if known)
5. **Proof of concept** (if available)
6. **Suggested fix** (if any)

## Response Process

1. **Acknowledgment** - We'll confirm receipt within 48 hours
2. **Assessment** - We'll evaluate the severity and impact
3. **Fix Development** - We'll develop and test a fix
4. **Release** - We'll release a patch version with the fix
5. **Disclosure** - We'll publish a security advisory

## Disclosure Policy

- We follow **coordinated disclosure**
- We request **90 days** for fixing before public disclosure
- We'll credit reporters in security advisories (unless anonymity requested)
- We'll assign CVE identifiers for significant vulnerabilities

## Security Measures

### Authentication & Authorization

- **JWT/Sanctum** for API authentication
- **Role-based access control** (Spatie Laravel Permission)
- **Rate limiting** on auth endpoints
- **Password hashing** with bcrypt (cost 12)
- **Token expiration** and refresh mechanisms

### Data Protection

- **HTTPS/TLS** in production (Let's Encrypt / custom certs)
- **Encrypted secrets** via Docker secrets
- **No secrets in code** - enforced by Gitleaks
- **Input validation** on all requests
- **XSS protection** with CSP headers

### Infrastructure Security

- **Network segmentation** - internal/backend networks isolated
- **Non-root containers** - all services run as non-root users
- **Read-only filesystems** where possible
- **Resource limits** on all containers
- **Health checks** for all services

### Dependency Management

- **Dependabot** for automated security updates
- **Renovate** for dependency modernization
- **Composer audit** in CI pipeline
- **npm audit** in CI pipeline
- **Container scanning** with Trivy

### Monitoring & Logging

- **Audit logging** for sensitive operations
- **Prometheus/Grafana** metrics
- **Loki/Promtail** log aggregation
- **Alerting** on security events

## Secure Development Practices

### For Contributors

1. **Never commit secrets** - use `.env` and Docker secrets
2. **Run security scans** before pushing: `make security-scan`
3. **Update dependencies** regularly via Dependabot/Renovate PRs
4. **Follow secure coding** guidelines (OWASP Top 10)

### For Maintainers

1. **Review security** in every PR
2. **Rotate secrets** periodically
3. **Monitor advisories** for used dependencies
4. **Patch promptly** for critical vulnerabilities

## Known Security Considerations

### Development Environment

- Vite dev server binds to localhost by default
- Do not expose dev server to network without authentication
- Vitest UI server has `allowWrite`/`allowExec` disabled by default on non-localhost

### Production Deployment

- Use `compose.prod.yaml` for production overrides
- Configure proper TLS certificates
- Set strong `APP_KEY` and all secret values
- Enable firewall rules for internal networks only
- Regular backup and disaster recovery testing

## Security Contacts

- **Primary**: security@auction-marketplace.example.com
- **Maintainer**: Rasim Aghayev (@RasimAghayev)

## Hall of Fame

We recognize security researchers who responsibly disclose vulnerabilities:

<!-- Add researchers here as they report vulnerabilities -->

---

*This security policy is adapted from best practices and may be updated periodically.*