// Topic groupings adapted from the IIT Madras GATE 2027 CS and GA syllabi.
// Rows correspond to study notes in data.js. Items within each row are tracked separately.
const outline = [
[
'Propositional logic;First-order logic;Sets, relations and functions;Partial orders and lattices;Monoids and groups;Graph connectivity;Matching and colouring;Combinatorial counting;Recurrence relations;Generating functions',
'Matrices and determinants;Systems of linear equations;Eigenvalues and eigenvectors;LU decomposition',
'Limits and continuity;Differentiability;Maxima and minima;Mean value theorem;Integration',
'Random variables;Uniform and normal distributions;Exponential distribution;Poisson and binomial distributions;Mean, median and mode;Standard deviation;Conditional probability;Bayes’ theorem'
],[
'Boolean algebra;Algebraic minimization',
'Karnaugh maps (K-maps);Tabular minimization',
'Combinational circuit design',
'Sequential circuit design',
'Number representation;Fixed-point arithmetic;Floating-point arithmetic'
],[
'Instruction set;Addressing modes',
'Arithmetic and logic unit (ALU) design;Hardwired control;Microprogrammed control',
'Instruction pipelining;Pipeline hazards',
'Memory interfacing;Memory hierarchy and performance;Cache memory mapping',
'I/O interfacing;Interrupts;Direct memory access (DMA)'
],[
'Programming in C',
'Recursion',
'Arrays;Linked lists',
'Stacks;Queues',
'Trees;Binary search trees (BST);Binary heaps',
'Graphs'
],[
'Asymptotic worst-case time complexity;Worst-case space complexity',
'Searching;Sorting;Hashing',
'Divide and conquer',
'Greedy algorithms',
'Dynamic programming',
'Graph traversals;Minimum spanning trees;Shortest paths'
],[
'Regular expressions;Finite automata;Regular languages',
'Context-free grammars;Pushdown automata;Context-free languages',
'Pumping lemma for regular languages;Pumping lemma for context-free languages',
'Turing machines;Undecidability'
],[
'Lexical analysis',
'Parsing',
'Syntax-directed translation',
'Runtime environments',
'Intermediate code generation;Local optimisation;Data flow analysis;Constant propagation;Liveness analysis;Common subexpression elimination'
],[
'System calls;Processes;Threads',
'CPU scheduling;I/O scheduling',
'Inter-process communication (IPC);Concurrency;Synchronization',
'Deadlock',
'Memory management;Virtual memory',
'File systems'
],[
'Entity–relationship (ER) model;Relational model',
'Relational algebra;Tuple relational calculus',
'SQL;Integrity constraints',
'Normal forms',
'File organization;Indexing;B and B+ trees',
'Transactions;Concurrency control'
],[
'Principles of layering;Circuit switching;Packet switching;Virtual circuit switching;Performance metrics',
'Data link layer;Error detection;Medium access control (MAC);Ethernet',
'Distance vector routing;Link state routing',
'IPv4 fragmentation;CIDR notation;Network address translation (NAT)',
'TCP flow control;TCP congestion control;Socket API',
'DNS;HTTP'
],[
'Tenses and articles;Adjectives, prepositions and conjunctions;Verb–noun agreement and other parts of speech;Vocabulary, idioms and phrases in context;Reading comprehension;Narrative sequencing',
'Data interpretation with bar, pie and other graphs;2D and 3D plots, maps and tables;Numerical computation and estimation;Ratios and percentages;Powers, exponents and logarithms;Permutations and combinations;Series;Mensuration and geometry;Elementary statistics and probability',
'Deduction and induction;Analogy;Numerical relations and reasoning',
'Translation and rotation;Scaling and mirroring;Assembling and grouping;Paper folding and cutting;2D and 3D patterns'
]].map(rows=>rows.map(row=>row.split(';')))
const summaries=[
'Discrete mathematics, linear algebra, calculus, probability and statistics.',
'Boolean algebra, minimization, digital circuits and number representation.',
'Instruction sets, processor design, memory hierarchy, I/O and pipelining.',
'C programming, recursion, linear structures, trees, heaps and graphs.',
'Complexity, searching, sorting, algorithm design and graph algorithms.',
'Formal languages, automata, grammars, Turing machines and undecidability.',
'Lexical analysis, parsing, translation, runtime systems and optimization.',
'Processes, synchronization, scheduling, memory and file systems.',
'Relational models, SQL, normalization, indexing and transactions.',
'Layering, switching, routing, IPv4, TCP and application protocols.',
'Verbal, quantitative, analytical and spatial reasoning.'
]
