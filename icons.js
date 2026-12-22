const paths={
Subjects:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
Practice:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
Bookmarks:'M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5z',
gate:'M2 7h5M2 17h5M7 4h5a8 8 0 0 1 0 16H7ZM20 12h3',
cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
tree:'M9 2h6v6H9zM12 8v4M5 16v-4h14v4M2 16h6v6H2zM16 16h6v6h-6z',
nodes:'M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 11l8-5M8 13l8 5M19 8v8',
screen:'M2 4h20v14H2zM12 18v3M7 21h10',
db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
arrow:'M3 12h18m-7-7 7 7-7 7'}
const icon=k=>paths[k]?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>':k
Object.assign(paths,{
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 external:'M14 4h6v6M20 4 9 15M10 5H4v15h15v-6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 close:'M6 6l12 12M18 6 6 18',
 filter:'M3 8h4m4 0h10M3 16h10m4 0h4M7 6h4v4H7zM13 14h4v4h-4z',
 sigma:'M19 7V4H5l8 8-8 8h14v-3',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 bulb:'M9 18h6M10 22h4M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7Z'
})
Object.assign(paths,{
 moon:'M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5'
})
paths.calendar='M3 5h18v16H3zM3 10h18M8 2v6m8-6v6M7 14h3m4 0h3M7 17h3'
