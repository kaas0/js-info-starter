# js-info-starter

A clean starter repo for **javascript.info** practice — exercises and small projects.

## What's inside
- `exercises/` — small tasks mapped to chapters (01, 02, ...).
- `projects/` — slightly larger experiments (DOM, events, storage, etc.).
- `index.html` — a minimal landing page that links to each item.
- `package.json` — optional local dev server scripts.
- `.gitignore` — keeps the repo tidy.

## Quick start (any OS)

**Option A: VS Code Live Server**
1. Open this folder in VS Code.
2. Install the *Live Server* extension.
3. Right–click `index.html` → *Open with Live Server*.

**Option B: Node static server**
```bash
# One-time
npm install

# Run a no-cache local server at http://localhost:5173
npm run start
```

**Option C: Python 3 built-in**
```bash
# From repo root, serves at http://localhost:8000
python -m http.server 8000
```

---

## Add a new exercise quickly
1. Copy an existing folder in `exercises/` and increment the number (e.g., `04-arrays`).
2. Update the `<h1>` and `main.js` header comments.
3. Add a link in `index.html` under the *Exercises* section.
4. Commit with a clear message:
```bash
git add .
git commit -m "Add 04-arrays exercise: basic operations"
git push
```

## Suggested workflow
- Keep each task self-contained (HTML + JS).
- Prefer pure JS first; add CSS later if needed.
- Write tiny assertions (`console.assert`) to self-check tasks.
- Commit small and often. Name commits like `feat`, `fix`, or `chore`.

Happy hacking to me! 🚀🚀🚀🚀🚀🚀🚀🚀
