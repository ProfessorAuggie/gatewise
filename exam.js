// Only select a cycle after verifying its authority, links and matching course content.
// Never infer the syllabus edition from today's date or a student's calendar.
const syllabusYear = 2027
const syllabusEditions = {
  2027: {
    institute: 'IIT Madras',
    index: 'https://gate2027.iitm.ac.in/exam_papers_and_syllabus',
    cs: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf',
    ga: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf'
  }
}
const syllabusSource = syllabusEditions[syllabusYear]

// Archive hosting and file names are independent of the active syllabus.
const paperArchive = {
  label: 'IIT Madras archive',
  index: 'https://gate2027.iitm.ac.in/download',
  root: 'https://gate2027.iitm.ac.in/static/doc/download/',
  papers: [
    [2026, 1, '2026/QPs/CS1.pdf', '2026/Keys/CS1_Keys.pdf'],
    [2026, 2, '2026/QPs/CS2.pdf', '2026/Keys/CS2_Keys.pdf'],
    [2025, 1, '2025/CS12025.pdf', '2025_Key/CS1_Keys.pdf'],
    [2025, 2, '2025/CS22025.pdf', '2025_Key/CS2_Keys.pdf'],
    [2024, 1, '2024/CS124S5.pdf', '2024/CS1FinalAnswerKey.pdf'],
    [2024, 2, '2024/CS224S6.pdf', '2024/CS2FinalAnswerKey.pdf']
  ]
}
