# Portfolio Website

Portfolio website for — built with Flask-Python, CSS, HTML 5, 

Build your own portfolio website from the base

## Features

- 🏠 **Portfolio Home** — Hero section, ventures (Volar India, BranFresh), and skills showcase
- 🔘 **Apple-style liquid tab switcher** with spring-animated indicator
- 📸 **HEIC-to-JPEG conversion** — server-side with caching
- 📍 **Optional visitor location tracking** — explicit consent; approximate coordinates, IP, and an optional name stored locally in `instance/visitor_tracking.sqlite3`

## Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Visit `http://127.0.0.1:1440`

To receive email alerts for each visit from a browser that opted in, configure `VISITOR_NOTIFICATION_EMAIL`, `SMTP_USERNAME`, and `SMTP_PASSWORD` in the server environment. `SMTP_FROM` defaults to `SMTP_USERNAME`; `SMTP_HOST` defaults to `smtp.gmail.com` and `SMTP_PORT` to `465`. Never commit email credentials.
**Render does not let outgoing alerts for example while using smpt; email may not recieved or sent**

The Bluegate download page links directly to the v0.1.0 Windows, Linux, and macOS installers. Override a link with its matching HTTPS environment variable: `BLUEGATE_DOWNLOAD_URL`, `BLUEGATE_MSI_DOWNLOAD_URL`, `BLUEGATE_LINUX_APPIMAGE_DOWNLOAD_URL`, `BLUEGATE_LINUX_DEB_DOWNLOAD_URL`, `BLUEGATE_MACOS_INTEL_DOWNLOAD_URL`, or `BLUEGATE_MACOS_APPLE_SILICON_DOWNLOAD_URL`.

## Deploy to Render

- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `gunicorn app:app`

