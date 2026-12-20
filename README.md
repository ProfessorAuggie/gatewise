# Gatewise · GATE CSE 2027

A browser-based study tracker for the ten CS sections and General Aptitude. The site groups the syllabus into 156 checklist items with 57 revision notes and self-checks, 33 original quiz questions and links to six past papers and answer keys. Progress, quiz scores and saved subjects are local to the current browser and site origin.

## Sources

- [IIT Madras GATE 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)
- [General Aptitude syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf)
- [Official past paper archive](https://gate2027.iitm.ac.in/download)

Gatewise is independent. Topic groupings, counts, notes, checks and quizzes are editorial. The linked PDFs are authoritative.

## Run and deploy

Run `python3 -m http.server 3000` and visit http://localhost:3000. On Vercel, import the repository using **Other**, the root directory and no build command. No environment variables or dependencies are needed.

## Editing

Each row of syllabus.js maps to one revision note in data.js and one exercise in recall.js. Keep indices stable when editing or migrate local progress. Earlier versions tracked entire groups. Opening this version credits every item in a previously completed group.

The interface uses system fonts and remembers the selected light or dark theme and grid or list layout in local storage.
