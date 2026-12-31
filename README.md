# DeepFake Identity Guard

A privacy-focused cyber-safety interface for simulated image analysis and victim support.

![Status](https://img.shields.io/badge/status-prototype-blue)
![Frontend](https://img.shields.io/badge/frontend-HTML%2FCSS%2FJS-orange)
![Backend](https://img.shields.io/badge/backend-Flask%20REST-green)

## Features

- Image upload analysis
- Manipulation indicators
- Heatmap visualization
- Forensic report interface
- Victim-support resources

## Tech stack

- Python
- Flask
- JavaScript
- HTML
- CSS

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
python backend/app.py
```

Open `http://localhost:5000`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service health |
| POST | `/api/auth/demo` | Demo authentication response |
| GET | `/api/demo` | Interactive demo status |
| GET | `/api/modules` | Project module list |

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `5000` | Server port |
| `CORS_ORIGINS` | `*` | Allowed API origins |
| `FLASK_DEBUG` | `0` | Flask debug mode |

## Project structure

```text
frontend/   # Website and interactive UI
backend/    # Flask REST API
README.md
Dockerfile
```

## Docker

```bash
docker build -t deepfake-identity-guard .
docker run --rm -p 5000:5000 deepfake-identity-guard
```

## Disclaimer

This repository contains a demonstrable product prototype. Production deployment requires authentication hardening, secure data storage, privacy review, monitoring, and compliance controls appropriate to the domain.


## Interactive workspace

The workspace includes project-specific tools and editable sample records. Open `/lab/` on the Flask server. Records are scoped to a signed browser session and stored in SQLite; set `SESSION_SECRET` and `WORKSPACE_DB` for persistent hosting. Do not enter sensitive data in this prototype.

The GitHub Pages preview serves `docs/` as a standalone browser demo using local storage. Simulations are labeled in the interface.
