# RAKSHAK — Smart City Safety & Public Grievance Management System

RAKSHAK is a web-based public safety and civic grievance portal designed for citizens and municipal/police authorities.

## Project Structure
- `server.js` — Lightweight Node.js static file server
- `public/index.html` — Official portal homepage with live statistics and public announcements
- `public/citizen.html` — 4-step guided citizen complaint registration portal
- `public/report.html` — Complaint status tracker and filterable complaint history
- `public/authority.html` — Authenticated Authority Intelligence Dashboard with interactive geographical heat map
- `public/css/style.css` — Government portal design system
- `public/js/script.js` — Client-side data layer, validation, heat map, analytics, and role-based views

## Running Locally
```bash
npm start
```
Open `http://localhost:3000` in your browser.
