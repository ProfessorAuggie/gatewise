# GateGrid — GATE CSE Preparation Platform

**Your preparation. Connected.**

A browser-based study tracker for the ten CS sections and General Aptitude. The site groups the syllabus into 156 checklist items with 57 revision notes and self-checks, 33 original quiz questions and links to six past papers and answer keys. Progress, quiz scores and saved subjects are local to the current browser and site origin.

## Sources

- [IIT Madras GATE 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf)
- [General Aptitude syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf)
- [Official past paper archive](https://gate2027.iitm.ac.in/download)

GateGrid is independent. Topic groupings, counts, notes, checks and quizzes are editorial. The linked PDFs are authoritative.

## Run and deploy

The browser app uses plain JavaScript and has no runtime dependencies. Use Node.js 22 or 24 and run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Preview with `python3 -m http.server 3000 --directory dist` at http://localhost:3000.

Vercel uses the repository root, the **Other** preset and the build and output settings in vercel.json. For absolute social image URLs, the build uses SITE_URL (a full origin such as https://example.org), then VERCEL_PROJECT_PRODUCTION_URL or VERCEL_URL. Without a deployment hostname the image stays relative.

Keep the existing site origin for returning students. On first load, storage.js copies prior progress, themes, layout preferences, active timetables and archived plans to the new namespace. Existing new values take precedence. Scratch work retains the same keys. Browser storage cannot migrate automatically between domains.

## Updating the syllabus

The exam.js configuration identifies the verified syllabus year, organizing institute and individual official URLs. Before selecting another edition, compare both official syllabi, update the learning content and plan any index migrations. Add the verified record, change syllabusYear and update the source list above. An unknown edition displays an unavailable notice. A student's calendar date never selects an authority. Keep the separately labelled past-paper archive and its original session and year mappings when adding new papers.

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

## Subject flowcharts

Choose any subject on the study path to explore its topic graph. Each chart uses a stable route such as `#flow-3` for Programming and Data Structures. The same chart is available from its syllabus dialog and lesson breadcrumb. Start learning and Resume lesson still go directly to the relevant lesson.

Hover, focus or long-press a topic to highlight earlier concepts. Tap or click to open its practice drawer. Drag or use arrow keys to move, pinch or use + and − to zoom, and press 0 to fit. Topic checks share the lesson and syllabus progress keys. Random practice chooses from unfinished topics first and uses the associated lesson exercise.

The connections are suggested study sequences. When changing the syllabus, update the subject rows in flow.js and run `npm test` to check topic coverage, node spacing and dependency order.
