// Short retrieval exercises aligned with each study group.
const recall=[
[
'How many edges does a complete undirected graph on six vertices have?|Each edge corresponds to a pair of vertices. Choosing two from six gives 6 × 5 ÷ 2 = 15.',
'What are the eigenvalues of a diagonal matrix with diagonal 3 and 7?|The characteristic equation is (3 − λ)(7 − λ) = 0, giving 3 and 7.',
'Where is the minimum of x² − 6x + 11?|Complete the square to get (x − 3)² + 2. The minimum is 2 at x = 3.',
'Two fair dice sum to 7. What is the conditional probability the first die shows 2?|Six ordered pairs sum to 7. Only (2, 5) starts with 2, so the probability is 1/6.'
],[
'Simplify (A + B)(A + B′).|Using distributivity gives A + BB′. The product BB′ is zero, leaving A.',
'What does a group of four cells eliminate in a K-map?|Four cells let two independent bits vary. Drop those two literals and retain the fixed bits.',
'How can a half adder produce sum and carry?|XOR gives the sum bit. AND gives the carry bit. Inputs 1 and 1 therefore produce sum 0 and carry 1.',
'How many flip-flops are needed to encode ten states in binary?|Three bits encode eight states. Four bits encode sixteen, so four flip-flops suffice.',
'Decode 11110110 as an eight-bit signed two’s complement value.|The leading bit is 1. Invert and add one to get 00001010, so the original value is −10.'
],[
'A base register holds 400 and the byte displacement is 12. What is the effective address?|Base plus displacement gives 412. This is the address of the operand.',
'Which control unit reads microinstructions from a control store?|Microprogrammed control. A hardwired unit instead generates control signals through logic circuits.',
'How many cycles do eight instructions need on a four-stage ideal pipeline with two extra stalls?|The first result needs four cycles and seven more follow. Add two stall cycles for 13.',
'Where does memory block 37 map in a 16-line direct-mapped cache?|The line index is the block number modulo the line count. 37 mod 16 = 5.',
'Does DMA eliminate every CPU action?|No. The CPU typically configures the transfer and handles completion. The controller moves individual data units.'
],[
'In C, what does a[i] mean in pointer notation?|It is equivalent to *(a + i). Pointer arithmetic advances by i elements.',
'How many calls are active at the deepest point of factorial(4) with base case 0?|The arguments are 4, 3, 2, 1 and 0. Five calls coexist before the first return, assuming no tail-call optimization.',
'Why is appending to a singly linked list sometimes linear?|With only a head pointer, finding the tail requires a traversal. Maintaining a tail pointer makes appending constant time.',
'Enqueue 3, enqueue 7, dequeue, enqueue 9. Which item leaves next?|The first dequeue removes 3. The queue now contains 7 followed by 9, so 7 leaves next.',
'Where are the children of index 4 in a zero-based binary heap array?|Apply 2i + 1 and 2i + 2. The children are at indices 9 and 10 if present.',
'How many adjacency entries represent 12 undirected edges without loops?|Each edge appears in both endpoint lists, giving 24 entries.'
],[
'An outer loop runs n times and an inner loop halves n until 1. What is the total cost?|Each inner loop takes Θ(log n) iterations. Repeating it n times costs Θ(n log n).',
'What is the load factor for 30 keys in 20 hash buckets?|Divide keys by buckets to get 1.5. Separate chaining allows this value to exceed one.',
'Solve T(n) = 2T(n/2) + 1 for powers of two with T(1) = 1.|The recursion tree has n leaves and n − 1 internal nodes, giving 2n − 1 total cost.',
'Why can greedy coin change fail for coins 1, 3 and 4 with target 6?|Choosing 4 first gives 4 + 1 + 1. The optimal solution is 3 + 3.',
'How many ways can you climb four stairs using steps of one or two?|Count ways by the final step. With f(0) = f(1) = 1, the recurrence f(n) = f(n−1) + f(n−2) gives 2, 3 and 5.',
'A triangle has edge weights 2, 3 and 6. What is the MST cost?|The two lightest edges already connect all vertices. Their cost is 5.'
],[
'How many DFA states suffice to track whether the number of ones is even?|Two states represent even and odd. Start in even, switch on 1 and stay on 0.',
'Give a grammar for zero or more a symbols followed by equally many b symbols.|Use S → aSb or ε. Each recursive expansion inserts one matched pair.',
'Why choose aᵖbᵖ to disprove regularity of equal-count blocks?|For pumping length p, the pumped nonempty segment must lie among the first p symbols. Removing it leaves fewer a symbols than b symbols.',
'Can one algorithm decide whether every arbitrary program halts on a supplied input?|No. The halting problem is undecidable. A simulation detects halting but can run forever otherwise.'
],[
'How many tokens appear in count = x + 10; ?|Six. They are count, =, x, +, 10 and the semicolon.',
'Why does immediate left recursion break naive recursive descent?|A rule such as E → E + T calls E again before consuming input. Eliminate left recursion or choose a suitable parser.',
'How does a synthesized attribute evaluate 2 + 5?|The children provide values 2 and 5. The parent applies addition and synthesizes 7.',
'Why do recursive calls need separate activation records?|Each invocation can have different arguments, local variables and return addresses. The caller’s state must survive the nested call.',
'How can a compiler simplify x = 3 followed by y = x + 4?|If x has no other reaching definition, propagate 3 into the expression. Constant folding then yields y = 7.'
],[
'Can threads of one process access the same heap allocation?|Yes. They share the address space, so concurrent writes may require synchronization.',
'Three jobs arrive together with bursts 6, 2 and 4. What is mean waiting time under shortest job first?|Run 2, 4, 6. Waiting times are 0, 2 and 6, so the mean is 8/3 time units.',
'Two threads each increment a shared zero once. How could the final value be 1?|Both may read 0 before either writes 1. Serialize the read-modify-write operations to prevent the lost update.',
'Does a cycle always imply deadlock in a resource allocation graph?|It suffices when each resource type has one instance. With multiple instances a process outside the cycle might release a needed resource.',
'How many virtual pages fit in a 32-bit byte address space with 4 KiB pages?|Twelve offset bits leave twenty page bits, so there are 2²⁰ virtual pages.',
'How many 4 KiB data blocks does a 10 KiB file require without sparse storage?|Round 10/4 up to three. The final block has 2 KiB unused, excluding metadata.'
],[
'How can students enrol in multiple courses and courses contain many students?|Create an enrolment table with student and course foreign keys. Their pair can be the primary key for one enrolment per pair.',
'How many rows can projecting a column with values A, A, B produce in classical relational algebra?|Two. Projection uses set semantics and eliminates duplicate tuples.',
'Why does WHERE col = NULL fail to select missing values?|Comparison with NULL yields unknown. Use IS NULL to select these rows.',
'In R(A,B,C) with A → B and B → C only, why does B → C violate BCNF?|The closure of B contains B and C but lacks A. Therefore B is not a superkey.',
'Why can a B+ tree serve a range query efficiently?|Descend once to the first matching leaf and follow linked leaves until the upper bound is passed.',
'Transactions T1 and T2 have only a T1 → T2 precedence edge. Which serial order works?|T1 followed by T2 respects every conflict edge. This is a topological ordering.'
],[
'How long to transmit 1,500 bytes at 12 Mb/s?|Convert to 12,000 bits and divide by 12 million bits per second. Transmission takes 1 ms before propagation.',
'Can a single parity bit detect two flipped bits?|No. Two flips preserve parity. Simple parity detects an odd number of bit flips.',
'Which routing approach distributes local link information to construct a topology map?|Link state. Routers flood link information and independently compute shortest paths.',
'With a 1,500-byte MTU and 20-byte IPv4 header, what is the next fragment offset after a full first fragment?|The payload is 1,480 bytes. The next offset is 1,480 ÷ 8 = 185.',
'If the receive window is 12 KiB and congestion window is 8 KiB, what limits outstanding TCP data?|The smaller window limits the sender to 8 KiB, assuming no other constraints.',
'Which DNS record maps a hostname to an IPv4 address?|An A record maps a name to IPv4. An AAAA record supplies an IPv6 address.'
],[
'Choose the verb in “Each of the students has / have a notebook.”|Use has. The subject each is singular even though students is plural.',
'A value drops by 20%. What increase restores it?|Starting at 100 leaves 80. Recovering 20 from 80 requires a 25% increase.',
'All squares are rectangles. Some rectangles are blue. Must some squares be blue?|No. The blue rectangles might all be non-square rectangles.',
'A rectangle is folded in half twice. A hole is punched through all layers away from the folds. How many holes appear when unfolded?|Each fold doubles the layer count. Four layers produce four distinct holes.'
]
]
