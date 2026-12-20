# Gatewise

A static GATE CSE study site with 11 subject areas, 57 topic notes and 11 practice questions. Bookmarks and progress are stored in the current browser for each site origin.

## Deploy on Vercel

Import this GitHub repository at https://vercel.com/new. Choose **Other** as the framework preset, keep the root directory at `./`, leave the build command empty and use the default output directory. Click **Deploy**. No environment variables are required.

## Local preview

Run `python3 -m http.server 3000` in the repository root and visit http://localhost:3000.

Edit `data.js` for subjects, notes and questions. Each subject ends with a question, the correct answer, two distractors and an explanation separated by pipes. Keep subject and topic order stable because saved progress uses their positions.
