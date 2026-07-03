# Pace — SaaS Landing Page (Concept Project)

A flat-design landing page concept for **Pace**, a fictional workflow-automation
tool built for students and small project teams. This is a **portfolio/demo
project** — not a live product — built to practice frontend development,
UI/UX design principles, and a lightweight Python backend.

**Live idea:** Pace connects tools students already use (forms, sheets, group
chats) and automates reminders and follow-ups, so deadlines don't get missed.

## What this project demonstrates

- Frontend layout, typography, and a flat design system (no gradients/shadows,
  solid color blocks, bold borders)
- Responsive design (mobile down to ~360px)
- A working sign-up form connected to a real backend endpoint
- A small Python/Flask API that validates input and persists data to disk

## Tech stack

| Layer    | Tech |
|----------|------|
| Structure | HTML5 |
| Styling  | CSS3 (custom flat design system, no framework) |
| Behavior | Vanilla JavaScript (`fetch` API) |
| Backend  | Python 3 + Flask |
| Storage  | `waitlist.json` (flat-file, for demo purposes) |

## Project structure

```
pace-landing-page/
├── index.html      # Page structure & content
├── style.css        # Flat design styling
├── script.js         # Waitlist form → backend logic
├── app.py             # Flask server + waitlist API
└── README.md
```

## Running it locally

1. Install Flask:
   ```bash
   pip install flask
   ```
2. Start the server:
   ```bash
   python app.py
   ```
3. Open your browser to:
   ```
   http://127.0.0.1:5000
   ```
4. Submit the waitlist form on the page — it will save your email to a local
   `waitlist.json` file (created automatically, and ignored by git — see
   `.gitignore`).

You can also open `index.html` directly in a browser to preview the design
without running Python; the form will show a graceful fallback message
instead of saving data.

## API endpoints

| Method | Route                | Description                          |
|--------|-----------------------|---------------------------------------|
| GET    | `/`                    | Serves the landing page               |
| POST   | `/api/waitlist`        | Accepts `{ "email": "..." }`, validates and stores it |
| GET    | `/api/waitlist/count`  | Returns the number of signups         |

## Notes

- This is a **concept project** — the product, pricing, and testimonials are
  fictional and built for demonstration purposes only.
- Built by Mehwish Mazari as a frontend + UI/UX portfolio piece.

## Possible next steps

- Swap the CSS-block app mockup in the hero for a real Figma-designed screenshot
- Move storage from JSON to SQLite for a more realistic backend
- Add basic tests for the `/api/waitlist` endpoint
