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

## Guided study

The default study path branches into programming and data, computer systems, and theory and languages. General Aptitude can be studied throughout. This is a suggested order, not an official prerequisite graph. The Syllabus tab keeps the official section ordering.

Each of the 57 study groups has one worked example in lessons.js. Each entry is a prompt followed by three pairs of display text and explanation, separated by pipes. The navigator in learn.js uses the same indices as syllabus.js. A lesson URL such as #lesson-3-4 opens trees and heaps directly.

The last lesson, walkthrough steps and scratch work are saved in this browser. Only explicit checklist changes count toward syllabus completion. Worked examples illustrate selected concepts from each group and do not cover every checklist item individually.

## Personal preparation calendar

Open `#calendar` to choose 31 days of revision, 92 days of intensive study, 184 days of structured preparation or one of two annual plans. Vaibhav Kushwaha’s original covers 328 days with nine revision and test rounds. The complete annual template covers 365 days. Existing calendars without a plan ID use the original template.

Start from a selected date or schedule backwards from an exam. The four new templates finish with a light checklist on exam eve even when that weekday is normally excluded. The original leaves at least 37 days clear before the exam. Forward scheduling can combine days to meet a deadline. Daily estimates exclude untimed tasks and assume 2½ hours per full mock analysis.

The original February 7 to December 31 schedule uses October 1 for the invalid September 31 entry. March 8 and August 29 are catch-up days. The four newer templates are in schedules.js, with each document row mapped to its length and related lessons. Dated assignments take precedence over general guidance. When two mocks are listed in a five-day block, the first and third days are used. Mock tasks link to past papers.

Settings and checklists are saved per plan in this browser. The ICS export is a snapshot with one all-day event per active date. Run `node tests/calendar.test.cjs` to verify all five schedules.
