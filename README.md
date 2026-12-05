# STYLEWISE AI
**"YOUR STYLE. YOUR CHOICE. YOUR INTELLIGENCE."**
*"STYLE SMARTER. LIVE BETTER. WASTE LESS."*

STYLEWISE AI is a portable, modular sustainable and circular fashion platform connecting Customers, Online Sellers, Brand Administrators, Local Shop Owners, Repair Partners, Recycling Partners, and Platform Administrators.

## Quick Start
- **One-Click Local Website with Live Gemini AI (Windows)**: Double-click `start_local.bat` or run `python local-runtime/server.py` and open `http://127.0.0.1:8765/stylewise` (your `GEMINI_API_KEY` is loaded from `.env`).
- **Standalone Web App (Netlify / GitHub Pages ready)**: Open `public/index.html` (or root `index.html`). On Netlify, set `GEMINI_API_KEY` in Site Environment Variables to enable `netlify/functions/gemini.mjs`.
- **Zero-Dependency Local Backend + SQLite**: Run `python3 local-runtime/server.py` (serves `/api/v1/` on `http://127.0.0.1:8765`).
- **Automated E2E & RBAC Tests**: Run `python3 tests/e2e_local_test.py`.

## Documentation
- [Setup Guide](docs/SETUP.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Database Guide](docs/DATABASE.md)
- [GitHub, Netlify & Antigravity Deployment Guide](docs/DEPLOYMENT.md)
- [Security & Privacy](docs/security.md)
