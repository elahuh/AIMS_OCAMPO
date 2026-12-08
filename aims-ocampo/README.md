# AIMS Ocampo: Agricultural Information Management System

Prototype for the Office of the Municipal Agriculturist, LGU Ocampo, Camarines Sur.
Fundamentals of Information Systems final project. All data is fictional sample data.

## Files
- `index.html`: page structure (login page and app shell)
- `styles.css`: all design and colors
- `script.js`: all system logic (login, roles, records, edit, reports, backup, farmer portal)
- `bg.mp4`: looping background video for the login page
- `vercel.json`: Vercel settings

## Run in VS Code
1. Install the "Live Server" extension.
2. Right-click `index.html` and choose "Open with Live Server".

## Deploy on Vercel
1. Put the folder on GitHub (or run `vercel` in this folder with the Vercel CLI).
2. Import the project in Vercel. Framework: Other. No build command.
3. Deploy, then share the link.

## Demo accounts (password: demo123)
admin, encoder, viewer, farmer

## Notes
- Data is saved in the browser (localStorage). Accounts see each other's changes across tabs of the same browser.
- The live sharing across devices works only inside claude.ai. For real cross-device sharing, a database such as Supabase or Firebase is needed.
- Passwords are stored as SHA-256 hashes (prototype only).
