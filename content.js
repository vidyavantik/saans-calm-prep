/* Saans content: hint ladders, LLD labs, machine coding rounds, HLD studio, stories, engineering drills.
   Every statement, question and code sample here was written for Saans. */
window.SAANS_CONTENT = (() => {

/* ---------- 1. Hint ladders: nudge -> direction -> approach ---------- */
const HINTS = {
 "two-sum": ["A brute force checks every pair. What would you need to know instantly to skip the inner loop?", "For each number x, the partner you need is target − x. Can you look that up in O(1)?", "Walk once. Keep a map from value to index for numbers already seen. If target − x is in the map, return both indices; otherwise store x."],
 "valid-parentheses": ["Which bracket must close first: the one opened most recently, or the earliest one?", "Most recent first means last in, first out. Which data structure does that?", "Push openers on a stack. For a closer, pop and check it matches. At the end the stack must be empty."],
 "best-time-stock": ["If you sell on day i, which earlier day is the best one to have bought on?", "You only need the lowest price seen so far, not every earlier price.", "One pass: keep minPrice and best = max(best, price − minPrice)."],
 "longest-unique-substring": ["Keep a window with no repeats. What should happen when a repeated character enters it?", "Move the left edge just past the previous copy of that character, and never move it backwards.", "Keep lastIndex per character. For each right: if lastIndex[c] ≥ left, set left = lastIndex[c] + 1. Update lastIndex and best = max(best, right − left + 1)."],
 "binary-search": ["The array is sorted. After comparing with the middle element, how much can you throw away?", "Keep lo and hi as the range that could still hold target, and loop while lo ≤ hi.", "mid = (lo + hi) >> 1. Equal: return mid. Smaller: lo = mid + 1. Larger: hi = mid − 1. Return −1 after the loop."],
 "max-subarray": ["Think about the best subarray that ends exactly at index i.", "It either starts fresh at nums[i] or extends the best one ending at i − 1. When is extending a bad idea?", "cur = max(nums[i], cur + nums[i]); best = max(best, cur). Start best at nums[0] so all-negative arrays work."],
 "merge-intervals": ["Overlaps are hard to spot in random order. Which order makes neighbours the only candidates?", "Sort by start. Now each interval can only overlap the last merged one.", "For each [s, e]: if s ≤ last.end, set last.end = max(last.end, e); otherwise push a new interval."],
 "number-of-islands": ["When you find a land cell, how do you avoid counting the same island again later?", "Visit every land cell connected to it (up, down, left, right) and mark it as seen.", "Loop over all cells. On unseen '1': count it, then flood-fill with BFS or an explicit stack, marking land as visited."],
 "climbing-stairs": ["Your last move was either 1 step or 2 steps. Where were you just before it?", "So ways(n) = ways(n − 1) + ways(n − 2). Plain recursion recomputes the same values again and again.", "Iterate with two variables: a, b = 1, 1; repeat n − 1 times: a, b = b, a + b. Return b."],
 "top-k-frequent": ["Start by counting how often each value appears.", "Now you need the k biggest counts. Sorting works; can you avoid sorting everything?", "Count with a map, then bucket values by frequency and read buckets from high to low until you have k. A min-heap of size k also works."],
 "coin-change": ["Does always taking the largest coin work? Try coins [1, 3, 4] with amount 6.", "Let best[x] be the fewest coins that make x. How does best[x] depend on smaller amounts?", "best[0] = 0, the rest ∞. For x from 1 to amount and each coin c ≤ x: best[x] = min(best[x], best[x − c] + 1). Return −1 if best[amount] is still ∞."],
 "product-except-self": ["answer[i] is everything to the left of i times everything to the right of i.", "Can you fill all the left products in one pass and the right products in another?", "Pass 1: out[i] = product of nums[0..i−1]. Pass 2, from the end: multiply out[i] by a running suffix product."],
 "valid-anagram": ["If the lengths differ, can they be anagrams?", "Anagrams have exactly the same count of every letter.", "Count the letters of s (a map or an array of 26), subtract for t, and check that nothing goes below zero."],
 "course-schedule": ["Treat courses as nodes and prerequisites as edges. What makes finishing impossible?", "A cycle. Can you keep taking a course that has no remaining prerequisites?", "Kahn's algorithm: compute in-degrees, queue every node with 0, pop and decrement neighbours, queue new zeros. It's possible only if you processed all courses."],
 "subsets": ["For each number there are exactly two choices. How many subsets are there in total?", "Build the answer number by number: every existing subset either skips or takes the new number.", "Start with [[]]. For each x, add a copy of every current subset with x appended. Backtracking with choose/skip also works."],
 "longest-common-subsequence": ["Compare the last characters of both strings. What if they match? What if they don't?", "Match: 1 + the answer without that character in both. Otherwise: the better of dropping one character from either string.", "dp[i][j] over prefixes: a[i−1] == b[j−1] ? dp[i−1][j−1] + 1 : max(dp[i−1][j], dp[i][j−1]). Keeping one previous row saves memory."],
 "single-number": ["A hash set works but uses O(n) space. Which operation cancels out pairs?", "x XOR x = 0 and x XOR 0 = x, in any order.", "XOR all the values together. The pairs cancel and the single value is left."],
 "valid-palindrome": ["Do you need to build a cleaned string, or can you compare in place?", "Use two pointers from both ends and skip anything that isn't a letter or digit.", "While l < r: move l and r past non-alphanumerics, compare lowercase characters, return false on a mismatch, else l++ and r−−."],
 "max-depth-tree": ["If you knew the depth of the left and right subtrees, what is the depth of the whole tree?", "depth(node) = 1 + max(depth(left), depth(right)), and an empty tree has depth 0.", "Recursion is fine for balanced trees, but one test is a 600-deep chain. Counting levels with a BFS queue avoids deep recursion."],
 "reverse-linked-list": ["Each node's next must point to the node before it. What do you lose when you overwrite next?", "Save the next node before changing the pointer. Keep prev and cur.", "prev = null; while cur: nxt = cur.next; cur.next = prev; prev = cur; cur = nxt. Return prev."]
};

/* ---------- 5. LLD labs: one program, requirements that change ---------- */
const LABS = [
 {id: "parking", title: "Parking lot", blurb: "Spots, vehicles and fees. Then EV charging arrives, then monthly passes.",
  stages: [
   {title: "Base version", brief: ["Your program receives commands, one per line, and returns one output line per command.", "A vehicle takes the smallest free spot it fits, lowest number first: BIKE uses S, then M, then L. CAR uses M, then L. TRUCK uses L only.", "Fees per hour: BIKE 10, CAR 20, TRUCK 50. A stay of 0 hours is charged as 1 hour."],
    cmds: [["CREATE s m l", "CREATED. Sets up s small, m medium and l large spots, named S1…, M1…, L1…"], ["PARK plate type", "The spot id, FULL if nothing fits, or ALREADY PARKED"], ["LEAVE plate hours", "FEE n, or NOT FOUND"], ["STATUS", "S free/total M free/total L free/total"]],
    sample: ["CREATE 1 2 1", "PARK KA01 CAR", "PARK KA02 BIKE", "PARK KA03 TRUCK", "PARK KA04 TRUCK", "STATUS", "LEAVE KA01 3", "LEAVE KA09 1"],
    tests: [["CREATE 1 2 1", "PARK KA01 CAR", "PARK KA02 BIKE", "PARK KA03 TRUCK", "PARK KA04 TRUCK", "STATUS", "LEAVE KA01 3", "LEAVE KA09 1"],
     ["CREATE 0 1 1", "PARK B1 BIKE", "PARK B2 BIKE", "PARK B3 BIKE", "STATUS", "LEAVE B2 0", "PARK C1 CAR", "STATUS"],
     ["CREATE 2 0 0", "PARK T1 TRUCK", "PARK C1 CAR", "PARK B1 BIKE", "PARK B1 BIKE", "LEAVE B1 5", "LEAVE B1 5", "STATUS"],
     ["CREATE 1 1 1", "PARK X CAR", "PARK Y CAR", "PARK Z CAR", "LEAVE X 2", "PARK Z CAR", "STATUS", "LEAVE Y 1", "LEAVE Z 4"]]},
   {title: "Change request: EV charging", brief: ["The client now has EV charging spots. Change your design, not just your if-statements: the earlier tests must keep passing.", "CREATE takes an optional fourth number: EV spots, named E1…", "A new type EV takes a free E spot first. If none is free, it parks like a CAR (M, then L). Other vehicles never use E spots.", "An EV pays 20 per hour, plus 15 per hour for charging if it was in an E spot. STATUS adds E free/total at the end, only when the lot has EV spots."],
    cmds: [["CREATE s m l e", "CREATED, with e EV spots"], ["PARK plate EV", "E spot first, then M, then L"], ["STATUS", "… E free/total when the lot has EV spots"]],
    sample: ["CREATE 0 1 0 1", "PARK EV1 EV", "PARK EV2 EV", "PARK C1 CAR", "STATUS", "LEAVE EV1 2", "LEAVE EV2 2"],
    tests: [["CREATE 0 1 0 1", "PARK EV1 EV", "PARK EV2 EV", "PARK C1 CAR", "STATUS", "LEAVE EV1 2", "LEAVE EV2 2"],
     ["CREATE 1 1 1 2", "PARK A CAR", "PARK B EV", "PARK C EV", "PARK D EV", "PARK E EV", "STATUS", "LEAVE C 3", "PARK E EV", "STATUS"],
     ["CREATE 2 0 1 1", "PARK B1 BIKE", "PARK T1 TRUCK", "PARK C1 CAR", "STATUS", "LEAVE T1 1"]]},
   {title: "Change request: passes and earnings", brief: ["Regular customers can buy a monthly pass, and the owner wants to see the day's earnings.", "Pass holders pay no parking fee. EV charging (15 per hour) is still charged.", "EARNINGS reports the total of every fee collected so far."],
    cmds: [["PASS plate", "PASS ADDED"], ["EARNINGS", "EARNED n"]],
    sample: ["CREATE 1 1 1 1", "PASS KA01", "PARK KA01 CAR", "PARK KA02 EV", "PASS KA02", "LEAVE KA01 5", "LEAVE KA02 2", "EARNINGS"],
    tests: [["CREATE 1 1 1 1", "PASS KA01", "PARK KA01 CAR", "PARK KA02 EV", "PASS KA02", "LEAVE KA01 5", "LEAVE KA02 2", "EARNINGS"],
     ["CREATE 2 2 1", "PARK A BIKE", "PARK B CAR", "PARK C TRUCK", "LEAVE A 2", "LEAVE B 1", "LEAVE C 0", "EARNINGS", "PASS D", "PARK D TRUCK", "LEAVE D 9", "EARNINGS"],
     ["CREATE 0 0 0 1", "EARNINGS", "PARK E EV", "LEAVE E 4", "EARNINGS", "PASS E", "PARK E EV", "LEAVE E 4", "EARNINGS"]]}
  ]},
 {id: "library", title: "Library", blurb: "Borrowing with limits and fines. Then membership tiers, then reservations.",
  stages: [
   {title: "Base version", brief: ["Commands come one per line; return one output line per command.", "A member can hold at most 2 books at a time and can't borrow a second copy of a book they already have.", "Books are due 14 days after borrowing. Returning late costs 5 per day late."],
    cmds: [["ADD book copies", "ADDED (adds copies; adding again increases the count)"], ["BORROW member book day", "OK, ALREADY HAS, LIMIT or UNAVAILABLE (checked in that order)"], ["RETURN member book day", "FINE n (0 when on time), or NOT BORROWED"], ["AVAILABLE book", "Number of free copies (0 for an unknown book)"]],
    sample: ["ADD dune 1", "ADD gita 2", "BORROW asha dune 1", "BORROW ravi dune 2", "BORROW asha gita 2", "BORROW asha dune 3", "AVAILABLE gita", "RETURN asha dune 20", "BORROW ravi dune 21"],
    tests: [["ADD dune 1", "ADD gita 2", "BORROW asha dune 1", "BORROW ravi dune 2", "BORROW asha gita 2", "BORROW asha dune 3", "AVAILABLE gita", "RETURN asha dune 20", "BORROW ravi dune 21"],
     ["ADD a 3", "ADD b 1", "ADD c 1", "BORROW m a 0", "BORROW m b 0", "BORROW m c 0", "RETURN m c 5", "RETURN m b 14", "BORROW m c 15", "AVAILABLE a", "AVAILABLE zzz"],
     ["BORROW x nope 1", "ADD nope 1", "ADD nope 1", "AVAILABLE nope", "BORROW x nope 1", "BORROW y nope 1", "BORROW z nope 1", "RETURN x nope 16", "RETURN x nope 16"]]},
   {title: "Change request: membership tiers", brief: ["The library introduces paid PREMIUM membership. Members who never registered are BASIC, so the earlier behaviour must not change.", "PREMIUM members can hold up to 5 books, get 28 days, and pay 2 per day late. BASIC stays at 2 books, 14 days and 5 per day.", "Due dates and fine rates follow the member's tier at the moment they borrowed."],
    cmds: [["MEMBER name tier", "REGISTERED (tier is BASIC or PREMIUM)"]],
    sample: ["MEMBER priya PREMIUM", "ADD a 1", "ADD b 1", "ADD c 1", "BORROW priya a 1", "BORROW priya b 1", "BORROW priya c 1", "RETURN priya a 31", "RETURN priya b 29"],
    tests: [["MEMBER priya PREMIUM", "ADD a 1", "ADD b 1", "ADD c 1", "BORROW priya a 1", "BORROW priya b 1", "BORROW priya c 1", "RETURN priya a 31", "RETURN priya b 29"],
     ["ADD x 9", "MEMBER p PREMIUM", "BORROW p x 0", "MEMBER p BASIC", "RETURN p x 30", "BORROW p x 30", "RETURN p x 50"],
     ["ADD k 10", "ADD l 10", "ADD m 10", "ADD n 10", "ADD o 10", "ADD q 10", "MEMBER v PREMIUM", "BORROW v k 1", "BORROW v l 1", "BORROW v m 1", "BORROW v n 1", "BORROW v o 1", "BORROW v q 1", "BORROW w k 1", "BORROW w l 1", "BORROW w m 1"]]},
   {title: "Change request: reservations", brief: ["Members want to reserve a book that's out.", "RESERVE puts the member in a queue for that book when no copy is free. When a copy comes back and the queue isn't empty, the copy is held for the first member in the queue, who leaves the queue.", "Held copies don't count in AVAILABLE, and only the member it's held for can borrow it. Limits still apply to them."],
    cmds: [["RESERVE member book", "RESERVED, AVAILABLE NOW (a copy is free, nothing reserved) or ALREADY RESERVED"]],
    sample: ["ADD dune 1", "BORROW asha dune 1", "RESERVE ravi dune", "RESERVE ravi dune", "RETURN asha dune 5", "AVAILABLE dune", "BORROW meera dune 6", "BORROW ravi dune 6"],
    tests: [["ADD dune 1", "BORROW asha dune 1", "RESERVE ravi dune", "RESERVE ravi dune", "RETURN asha dune 5", "AVAILABLE dune", "BORROW meera dune 6", "BORROW ravi dune 6"],
     ["ADD b 2", "RESERVE z b", "BORROW x b 0", "BORROW y b 0", "RESERVE z b", "RESERVE w b", "RETURN x b 3", "RETURN y b 4", "AVAILABLE b", "BORROW w b 5", "BORROW z b 5", "AVAILABLE b"],
     ["ADD p 1", "ADD q 1", "ADD r 1", "BORROW a p 0", "RESERVE b p", "BORROW b q 0", "BORROW b r 0", "RETURN a p 2", "BORROW b p 3", "RETURN b q 4", "BORROW b p 5", "AVAILABLE p"]]}
  ]},
 {id: "cache", title: "Cache", blurb: "An LRU cache. Then keys that expire, then a switchable eviction policy.",
  stages: [
   {title: "Base version", brief: ["Build an in-memory cache with a fixed capacity that evicts the least recently used key.", "A GET hit makes the key the most recently used. Updating an existing key changes its value, makes it most recent and never evicts."],
    cmds: [["CAP n", "OK. Sets the capacity and empties the cache"], ["PUT key value", "OK, or OK EVICTED k when a new key pushed out the least recently used one"], ["GET key", "The value, or MISS"], ["SIZE", "Number of keys stored"]],
    sample: ["CAP 2", "PUT a 1", "PUT b 2", "GET a", "PUT c 3", "GET b", "SIZE"],
    tests: [["CAP 2", "PUT a 1", "PUT b 2", "GET a", "PUT c 3", "GET b", "SIZE"],
     ["CAP 1", "PUT x 5", "PUT x 6", "GET x", "PUT y 7", "GET x", "GET y", "SIZE"],
     ["CAP 3", "PUT a 1", "PUT b 2", "PUT c 3", "PUT a 10", "PUT d 4", "GET a", "GET b", "GET c", "PUT e 5", "GET d", "SIZE"]]},
   {title: "Change request: expiry", brief: ["Some keys should expire. Time is given by commands; it starts at 0 and only moves forward.", "PUT takes an optional ttl: the key disappears at time (put time + ttl). A PUT without ttl never expires, and clears an earlier ttl.", "Expired keys count as missing: GET returns MISS and SIZE doesn't count them. They're removed before any LRU eviction, with no EVICTED message."],
    cmds: [["TIME t", "OK. Sets the current time"], ["PUT key value ttl", "Like PUT, with an expiry"]],
    sample: ["CAP 2", "PUT a 1 5", "PUT b 2", "TIME 4", "GET a", "TIME 6", "GET a", "SIZE", "PUT c 3", "PUT d 4"],
    tests: [["CAP 2", "PUT a 1 5", "PUT b 2", "TIME 4", "GET a", "TIME 6", "GET a", "SIZE", "PUT c 3", "PUT d 4"],
     ["CAP 2", "PUT k 1 3", "PUT k 2", "TIME 10", "GET k", "PUT j 9 1", "TIME 11", "PUT m 1", "PUT n 2", "SIZE"],
     ["CAP 3", "PUT a 1 2", "PUT b 2 4", "PUT c 3 6", "TIME 3", "SIZE", "PUT d 4", "PUT e 5", "GET b", "TIME 4", "GET b", "GET c", "PUT f 6", "GET d"]]},
   {title: "Change request: stats and LFU", brief: ["Product wants hit rates, and to try least-frequently-used eviction without touching the callers.", "STATS reports hits, misses and evictions (evictions by policy only, not expiries). A GET of an expired key is a miss.", "Under LFU, evict the key with the fewest uses: adding a key counts as 1, and each GET hit and each update adds 1. Ties go to the least recently used key."],
    cmds: [["STATS", "HITS h MISSES m EVICTIONS e"], ["POLICY LFU / POLICY LRU", "OK. Switches the eviction policy"]],
    sample: ["CAP 2", "POLICY LFU", "PUT a 1", "PUT b 2", "GET a", "GET a", "GET b", "PUT c 3", "GET b", "STATS"],
    tests: [["CAP 2", "POLICY LFU", "PUT a 1", "PUT b 2", "GET a", "GET a", "GET b", "PUT c 3", "GET b", "STATS"],
     ["CAP 2", "PUT a 1", "PUT b 2", "GET a", "GET z", "PUT c 3", "STATS", "POLICY LFU", "GET a", "PUT d 4", "GET c", "STATS"],
     ["CAP 3", "POLICY LFU", "PUT x 1", "PUT y 2", "PUT z 3", "GET y", "GET z", "PUT w 4", "GET x", "PUT y 20", "PUT v 5", "GET w", "POLICY LRU", "PUT u 6", "GET z", "STATS"]]}
  ]}
];

/* ---------- 6. Machine coding rounds (90 minutes, command driven) ---------- */
const MC = [
 {id: "splitwise", title: "Expense sharing app", company: "Asked in the style of Indian product companies",
  brief: ["Build the core of an expense sharing app. Your main(lines) gets every command and returns the output lines in order. Only SHOW and invalid expenses print anything.", "Amounts have up to 2 decimals. For EQUAL splits, divide in paise; if it doesn't divide evenly, the first participants get one extra paisa each.", "Balances are netted per pair: if A owes B 300 and B owes A 100, show A owes B: 200. Print whole amounts without decimals (250), others with two (33.34)."],
  cmds: [["EXPENSE payer amount n u1 … un EQUAL", "Split equally among the n users (the payer may be one of them)"], ["EXPENSE payer amount n u1 … un EXACT a1 … an", "Each user's exact share; INVALID if they don't add up to amount"], ["EXPENSE payer amount n u1 … un PERCENT p1 … pn", "Shares in percent; INVALID if they don't add up to 100"], ["SHOW", "Every non-zero balance as A owes B: x, sorted by A then B, or No balances"], ["SHOW user", "Only the balances involving that user, same format"]],
  must: ["All three split types with validation", "SHOW and SHOW user exactly as specified", "Correct rounding in paise"],
  good: ["Adding a new split type (say, SHARES) needs a new class, not edits everywhere", "Parsing kept separate from the expense logic", "Clear error handling for bad input"],
  sample: ["SHOW", "EXPENSE u1 1000 4 u1 u2 u3 u4 EQUAL", "SHOW u4", "SHOW u1", "EXPENSE u1 1250 2 u2 u3 EXACT 370 880", "EXPENSE u4 1200 4 u1 u2 u3 u4 PERCENT 40 20 20 20", "SHOW u1", "SHOW"],
  tests: [["SHOW", "EXPENSE u1 1000 4 u1 u2 u3 u4 EQUAL", "SHOW u4", "SHOW u1", "EXPENSE u1 1250 2 u2 u3 EXACT 370 880", "EXPENSE u4 1200 4 u1 u2 u3 u4 PERCENT 40 20 20 20", "SHOW u1", "SHOW"],
   ["EXPENSE a 100 3 a b c EQUAL", "SHOW", "EXPENSE b 10 2 a b EXACT 5 6", "EXPENSE c 50 2 a c PERCENT 50 40", "SHOW a"],
   ["EXPENSE x 300 2 y z EQUAL", "EXPENSE y 100 1 x EXACT 100", "EXPENSE z 150 1 x EQUAL", "SHOW", "SHOW x", "EXPENSE x 50 1 z EQUAL", "SHOW z"],
   ["EXPENSE p 99.99 3 p q r EQUAL", "EXPENSE q 0.5 2 p q PERCENT 50 50", "SHOW", "SHOW r", "SHOW s"]]},
 {id: "snakes", title: "Snake and ladder", company: "A classic first machine coding round",
  brief: ["Simulate a snake and ladder game on a board from 1 to 100. Setup lines come first: snakes, ladders and players. Then each ROLL moves the current player, in the order players were added.", "Everyone starts at 0. A roll that would go past 100 doesn't move the player. Landing on a snake's head takes you to its tail; landing on a ladder's start takes you to its end (keep applying if you land on another).", "The first player to reach exactly 100 wins and the game ends."],
  cmds: [["SNAKE head tail", "Adds a snake (head > tail). No output"], ["LADDER start end", "Adds a ladder (end > start). No output"], ["PLAYER name", "Adds a player. No output"], ["ROLL n", "name rolled a n and moved from a to b, then name wins the game if they reached 100. After the game ends: GAME OVER"]],
  must: ["Turn order and movement rules exactly as specified", "Snakes and ladders, including one leading to another", "Win detection and GAME OVER"],
  good: ["Board, player, dice and game as separate parts", "Easy to add a rule like 'a 6 gives another turn'", "Input validation (snake head must be above its tail)"],
  sample: ["SNAKE 14 7", "SNAKE 99 1", "LADDER 3 22", "LADDER 8 98", "PLAYER Asha", "PLAYER Ravi", "ROLL 3", "ROLL 6", "ROLL 6", "ROLL 2", "ROLL 2", "ROLL 6", "ROLL 2"],
  tests: [["SNAKE 14 7", "SNAKE 99 1", "LADDER 3 22", "LADDER 8 98", "PLAYER Asha", "PLAYER Ravi", "ROLL 3", "ROLL 6", "ROLL 6", "ROLL 2", "ROLL 2", "ROLL 6", "ROLL 2"],
   ["LADDER 2 50", "LADDER 50 95", "SNAKE 97 10", "PLAYER A", "ROLL 2", "ROLL 6", "ROLL 2", "ROLL 1", "ROLL 3", "ROLL 2", "ROLL 4"],
   ["PLAYER Solo", "LADDER 1 96", "ROLL 1", "ROLL 5", "ROLL 6", "ROLL 4", "ROLL 1"],
   ["SNAKE 5 2", "SNAKE 2 1", "PLAYER P", "PLAYER Q", "PLAYER R", "ROLL 5", "ROLL 2", "ROLL 1", "ROLL 4", "ROLL 6"]]},
 {id: "kvstore", title: "Key-value store with transactions", company: "Common in backend machine coding rounds",
  brief: ["Build an in-memory key-value store with nested transactions. Only GET, COUNT and transaction errors print anything.", "BEGIN opens a transaction inside any open one. ROLLBACK undoes everything in the innermost transaction. COMMIT makes all open transactions permanent at once.", "COUNT v returns how many keys currently hold the value v."],
  cmds: [["SET key value", "No output"], ["GET key", "The value, or NULL"], ["DELETE key", "No output"], ["COUNT value", "Number of keys with that value"], ["BEGIN / ROLLBACK / COMMIT", "No output, or NO TRANSACTION when none is open"]],
  must: ["SET, GET, DELETE and COUNT", "Nested BEGIN with ROLLBACK of only the innermost", "COMMIT of all open transactions"],
  good: ["COUNT in O(1) using a value index", "Transactions store only what changed, not full copies", "Commands dispatched without a long if-else chain"],
  sample: ["SET a 10", "SET b 10", "COUNT 10", "BEGIN", "SET a 20", "GET a", "COUNT 10", "BEGIN", "DELETE a", "GET a", "ROLLBACK", "GET a", "ROLLBACK", "GET a", "ROLLBACK"],
  tests: [["SET a 10", "SET b 10", "COUNT 10", "BEGIN", "SET a 20", "GET a", "COUNT 10", "BEGIN", "DELETE a", "GET a", "ROLLBACK", "GET a", "ROLLBACK", "GET a", "ROLLBACK"],
   ["BEGIN", "SET x 1", "BEGIN", "SET x 2", "COMMIT", "GET x", "ROLLBACK", "COUNT 2", "COMMIT"],
   ["GET q", "DELETE q", "SET q 5", "BEGIN", "SET q 6", "SET r 6", "COUNT 6", "BEGIN", "SET q 5", "COUNT 5", "COUNT 6", "ROLLBACK", "COUNT 6", "COMMIT", "GET q", "GET r", "COUNT 5"]]}
];

/* ---------- 7. HLD studio ---------- */
// est: daily users (millions), writes per user per day, reads per write, KB per write, years kept
const HLD = {
 "URL shortener": {est: {dau: 100, writes: .1, ratio: 100, kb: .5, years: 5}, flows: "Client -> Load balancer -> API\nAPI -> Cache\nAPI -> Database\nAPI -> ID generator",
  curve: [["A link goes viral: a million clicks a minute on one short code. What breaks first, and what do you change?", ["Serve redirects from cache or the CDN edge; replicate the hot key", "The read path never touches the primary database", "Protect the origin with rate limits; 301 vs 302 decides whether you still see clicks"]],
   ["Two servers create the same short code at the same moment. How do you prevent collisions?", ["Unique IDs from a counter service or ID ranges handed to each server", "Base62-encode a unique ID instead of hashing randomly", "If hashing, insert with a unique constraint and retry on conflict"]],
   ["Marketing wants click counts per link in near real time. How do you add that without slowing redirects?", ["Emit click events asynchronously to a queue or log", "Aggregate them in a stream processor into counters", "Keep synchronous writes off the redirect path"]]]},
 "Chat system": {est: {dau: 50, writes: 40, ratio: 2, kb: .2, years: 3}, flows: "Client -> WebSocket gateway -> Chat service\nChat service -> Message store\nChat service -> Presence (Redis)\nChat service -> Push notifications",
  curve: [["A user is offline for three days, then opens the app. How do they get every missed message, in order?", ["Messages stored per conversation with sequence numbers", "Client syncs from its last seen sequence number (a cursor)", "Push notification only wakes the app; content is pulled"]],
   ["Group chat messages show up in different orders for different people. How do you guarantee ordering?", ["Order per conversation, not globally", "One owner per conversation assigns increasing sequence numbers", "Clients sort by sequence and drop duplicates by message ID"]],
   ["A chat server holding 100,000 WebSocket connections crashes. What happens next?", ["Clients reconnect with backoff through the load balancer", "The connection-to-server map (in Redis) is updated", "Unacknowledged messages are re-sent from storage; message IDs make it idempotent"]]]},
 "News feed": {est: {dau: 200, writes: 2, ratio: 50, kb: 1, years: 5}, flows: "Client -> Load balancer -> Feed service\nFeed service -> Feed cache\nPost service -> Fan-out workers -> Feed cache\nPost service -> Post database\nClient -> CDN",
  curve: [["A celebrity with 50 million followers posts. Fan-out on write would take forever. Now what?", ["Hybrid: fan-out on write for normal users, on read for celebrities", "Merge celebrity posts in at read time", "Run fan-out asynchronously from a queue"]],
   ["The feed must load in under 200 ms on a phone. What do you cache, and where?", ["Precomputed lists of post IDs per user in a cache", "Post objects hydrated from a separate cache", "Media on a CDN; cursor pagination"]],
   ["A user deletes a post. How do you remove it from millions of feeds?", ["Mark it deleted and filter at read time", "Clean up lazily in the background", "Never rewrite every feed synchronously"]]]},
 "Rate limiter": {est: {dau: 20, writes: 500, ratio: 0, kb: .1, years: 0}, flows: "Client -> API gateway -> Rate limiter -> Services\nRate limiter -> Redis",
  curve: [["You run 20 API servers. How do they share one user's limit?", ["A central counter store (Redis) with atomic increments or a Lua script", "Or local limits that sync approximately, accepting small errors", "Keys per user or API key and per window"]],
   ["Redis goes down. Do you block all traffic, or allow all of it?", ["Choose fail-open or fail-closed per endpoint (login vs reads)", "Fall back to an in-memory limiter per server", "Alert, and run Redis with replicas"]],
   ["With fixed windows, users can send twice the limit around the window boundary. How do you fix it?", ["Sliding window log or sliding window counter", "Token bucket allows controlled bursts", "Trade-off between memory and accuracy"]]]},
 "Notification service": {est: {dau: 100, writes: 5, ratio: 0, kb: 1, years: 1}, flows: "Services -> Notification API -> Queue\nQueue -> Workers -> SMS provider\nWorkers -> Push provider\nWorkers -> Email provider\nNotification API -> Preferences DB",
  curve: [["Your SMS provider is down for 20 minutes. What happens to the notifications?", ["A queue per channel with retries and exponential backoff", "Circuit breaker, then fail over to a second provider", "Dead-letter queue and alerts"]],
   ["A bug sends the same notification five times. How do you prevent duplicates?", ["An idempotency key per notification, checked in a dedupe store with a TTL", "At-least-once delivery with idempotent consumers", "Delivery status tracked per user and notification"]],
   ["Marketing wants 50 million pushes at 9 AM. How do you keep OTPs fast?", ["Separate queues: transactional ahead of bulk", "Throttle and spread bulk sends", "Respect user preferences and quiet hours"]]]},
 "Ride booking": {est: {dau: 20, writes: 3, ratio: 20, kb: 1, years: 3}, flows: "Rider app -> API gateway -> Trip service\nDriver app -> Location service -> Geo index (Redis)\nTrip service -> Matching service -> Geo index (Redis)\nTrip service -> Trips DB",
  curve: [["Drivers send their location every 4 seconds. How do you find the nearest drivers quickly?", ["A geospatial index (geohash, quadtree or H3 cells) in memory", "Keep only the latest location hot; history goes to cold storage", "Search the neighbouring cells too"]],
   ["Two riders are matched to the same driver at the same time. How do you stop that?", ["Atomic driver state change (compare-and-set or a lock with a TTL)", "One matcher per region or partition", "Offer, then accept, with a timeout"]],
   ["Demand is five times supply in one area. What does the system do?", ["Price per cell from supply and demand", "Queue or batch the matching", "Degrade gracefully: honest ETAs and retries"]]]},
 "Payment system": {est: {dau: 10, writes: 2, ratio: 5, kb: 2, years: 7}, flows: "Client -> Payment API -> Payment service\nPayment service -> Ledger DB\nPayment service -> Bank / PSP\nPayment service -> Outbox -> Event queue",
  curve: [["The bank times out but may have charged the user. The user taps Pay again. What now?", ["An idempotency key per payment attempt", "A payment state machine (pending, success, failed) plus reconciliation", "Ask the provider for the status before retrying"]],
   ["How do you make sure the ledger never loses or double-counts money?", ["Double-entry ledger, append-only and immutable", "ACID transactions for ledger writes", "Daily reconciliation against bank statements"]],
   ["The primary database fails during transactions. What's the impact?", ["Synchronous replication for the ledger; failover without data loss", "In-flight payments settled by reconciliation", "Outbox pattern so events aren't lost"]]]},
 "File storage & sync": {est: {dau: 30, writes: 2, ratio: 3, kb: 2000, years: 5}, flows: "Client -> API -> Metadata DB\nClient -> Block service -> Object storage\nAPI -> Notification service -> Client",
  curve: [["A user changes one paragraph of a 2 GB file. Do you upload 2 GB again?", ["Split files into chunks (say 4 MB) with content hashes", "Upload only the changed chunks", "Deduplicate identical chunks"]],
   ["The same file is edited on two offline laptops. Both come online. What happens?", ["Detect the conflict using the base version (or version vectors)", "Keep both: save a conflicted copy", "Last-writer-wins only for simple metadata"]],
   ["How do clients learn about changes quickly without polling every second?", ["Long polling or a WebSocket notification channel", "Then fetch the change log since their cursor", "Batch change events"]]]},
 "Search autocomplete": {est: {dau: 100, writes: 10, ratio: 5, kb: .1, years: 1}, flows: "Client -> CDN -> Suggest service -> Trie cache\nSearch logs -> Stream processor -> Trie builder -> Trie cache",
  curve: [["Suggestions must appear within 100 ms of each keystroke. How?", ["A prefix index (trie) with the top results stored at each node", "Serve from memory; cache popular prefixes at the CDN", "Debounce keystrokes on the client"]],
   ["A breaking-news term appears. How fast can it show up in suggestions?", ["A streaming pipeline updates counts in near real time", "Periodic rebuild plus a real-time overlay", "Decay old counts"]],
   ["How do you keep offensive suggestions out?", ["Filters and block lists at build time and serve time", "A human review loop for reports", "Policies per region"]]]},
 "Video streaming": {est: {dau: 100, writes: .01, ratio: 2000, kb: 500000, years: 5}, flows: "Uploader -> Upload service -> Raw storage\nRaw storage -> Transcode workers -> Video storage\nViewer -> CDN -> Video storage\nViewer -> Metadata API -> Metadata DB",
  curve: [["A new episode drops at 8 PM and 10 million people press play at once. What happens?", ["CDN edge caching, with content pushed out in advance", "Adaptive bitrate streaming in small segments", "Origin shielding; protect the metadata APIs"]],
   ["How do you serve viewers on 2G as well as on fibre?", ["Transcode into several bitrates and resolutions", "Switch bitrate per segment on the client", "Segment length trades start time against efficiency"]],
   ["A 4K upload takes two hours to transcode. How do you make it faster?", ["Split into chunks and transcode them in parallel", "A queue with autoscaling workers", "Publish lower resolutions first"]]]}
};

/* ---------- 8. Stories: behavioural and project deep dives ---------- */
const COMPETENCIES = {
 "Ownership": ["Tell me about a time you took responsibility for something outside your role.", "Describe a problem you fixed that nobody asked you to fix.", "Tell me about a project you owned from start to finish."],
 "Customer focus": ["Tell me about a time you went beyond what a customer or user asked for.", "Describe a time you balanced what users needed against a deadline.", "Tell me about user feedback that changed how you built something."],
 "Dive deep": ["Tell me about the hardest bug you've debugged.", "Describe a time the data said something different from what everyone believed.", "Tell me about finding the root cause of a problem that kept coming back."],
 "Deliver results": ["Tell me about delivering under a tight deadline.", "Describe a time you cut scope to ship on time.", "What's the most impactful thing you delivered in the last year?"],
 "Disagree and commit": ["Tell me about a time you disagreed with your manager or a senior engineer.", "Describe a conflict with a teammate and how it was resolved.", "Tell me about committing to a decision you disagreed with."],
 "Failure": ["Tell me about a mistake you made at work and what you learned.", "Describe a project that didn't go as planned.", "Tell me about a time you missed a deadline."],
 "Leadership": ["Tell me about helping a junior engineer grow.", "Describe a time you led without formal authority.", "Tell me about raising the quality bar for your team."],
 "Learn fast": ["Tell me about learning a new technology quickly for a project.", "Describe working in a domain you knew nothing about.", "Tell me about a time you were wrong and changed your mind."],
 "Ambiguity": ["Tell me about a time the requirements were unclear. What did you do?", "Describe a decision you made with incomplete data.", "Tell me about a time priorities changed suddenly."],
 "Bias for action": ["Tell me about a quick decision you made. How did it turn out?", "Describe a calculated risk you took.", "Tell me about unblocking yourself instead of waiting."]
};
const PROBES = ["What exactly did you do, as opposed to the team?", "How did you measure the result?", "What would you do differently now?", "What was the hardest moment, and how did you handle it?", "Who disagreed with you, and why?", "What happened afterwards? Did the change last?"];
const PROJECT_Q = ["Walk me through the architecture of {p} in two minutes.", "Why did you choose this database or storage for {p}? What else did you consider?", "What was the hardest bug in {p}, and how did you find it?", "Which numbers describe {p}: users, requests per second, data size, latency?", "What would break first if {p} had ten times the traffic?", "Which part of {p} are you least proud of, and why?", "How did you test {p}? What reached production broken anyway?", "If you rebuilt {p} today, what would you change?", "How did you decide what to build first in {p}?", "Which trade-off in {p} did you argue about with someone?"];

/* ---------- 10. Engineering: debugging, review, concurrency, SQL, CS basics ---------- */
const DEBUG = [
 {id: "lower-bound", title: "First index at least target", fn: "firstAtLeast", py: "first_at_least", params: ["nums", "target"], cmp: "exact",
  brief: "Return the first index i where nums[i] ≥ target in the sorted array nums, or nums.length if there's none. The code below hangs on some inputs and is wrong on others.",
  js: "function firstAtLeast(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] < target) {\n      lo = mid;\n    } else {\n      hi = mid - 1;\n    }\n  }\n  return lo;\n}\n",
  pyc: "def first_at_least(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if nums[mid] < target:\n            lo = mid\n        else:\n            hi = mid - 1\n    return lo\n",
  tests: [[[1, 3, 5, 7], 5], [[1, 3, 5, 7], 4], [[1, 3, 5, 7], 8], [[], 3], [[2, 2, 2], 2], [[1, 2, 3], 0], [[1, 4, 4, 4, 9], 4]],
  bugs: ["hi should start at nums.length, because the answer can be past the end", "lo = mid never moves when hi = lo + 1, so the loop spins forever; use lo = mid + 1", "hi = mid − 1 can skip the answer; use hi = mid"]},
 {id: "merge-meetings", title: "Merge busy meetings", fn: "mergeMeetings", py: "merge_meetings", params: ["meetings"], cmp: "exact",
  brief: "Given meetings [start, end] in any order, return the merged busy blocks sorted by start. Meetings that touch (one ends when the next starts) merge.",
  js: "function mergeMeetings(meetings) {\n  const out = [];\n  for (const m of meetings) {\n    const last = out[out.length - 1];\n    if (last && m[0] < last[1]) {\n      last[1] = m[1];\n    } else {\n      out.push(m);\n    }\n  }\n  return out;\n}\n",
  pyc: "def merge_meetings(meetings):\n    out = []\n    for m in meetings:\n        last = out[-1] if out else None\n        if last and m[0] < last[1]:\n            last[1] = m[1]\n        else:\n            out.append(m)\n    return out\n",
  tests: [[[[1, 3], [2, 4]]], [[[5, 6], [1, 2]]], [[[1, 2], [2, 3]]], [[[1, 10], [2, 3]]], [[[4, 5], [1, 2], [2, 4], [8, 9]]], [[]]],
  bugs: ["The meetings are never sorted by start", "Touching meetings need <=, not <", "last[1] = m[1] shrinks a block when m sits inside it; use the max"]},
 {id: "lru-run", title: "LRU cache simulator", fn: "lruRun", py: "lru_run", params: ["capacity", "ops"], cmp: "exact",
  brief: "Simulate an LRU cache. Each op is [\"put\", key, value] or [\"get\", key]. Return the result of every get: the value, or -1.",
  js: "function lruRun(capacity, ops) {\n  const cache = new Map();\n  const out = [];\n  for (const op of ops) {\n    if (op[0] === \"get\") {\n      out.push(cache.has(op[1]) ? cache.get(op[1]) : -1);\n    } else {\n      const [, key, value] = op;\n      if (cache.size >= capacity) {\n        const newest = [...cache.keys()].pop();\n        cache.delete(newest);\n      }\n      cache.set(key, value);\n    }\n  }\n  return out;\n}\n",
  pyc: "def lru_run(capacity, ops):\n    cache = {}\n    out = []\n    for op in ops:\n        if op[0] == \"get\":\n            out.append(cache[op[1]] if op[1] in cache else -1)\n        else:\n            _, key, value = op\n            if len(cache) >= capacity:\n                newest = list(cache.keys())[-1]\n                del cache[newest]\n            cache[key] = value\n    return out\n",
  tests: [[2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]], [1, [["put", 1, 1], ["put", 1, 5], ["get", 1]]], [2, [["put", 1, 1], ["put", 2, 2], ["put", 1, 9], ["put", 3, 3], ["get", 1], ["get", 2]]], [2, [["get", 7], ["put", 7, 1], ["get", 7]]]],
  bugs: ["A get must make the key most recent (delete and re-insert)", "Eviction removes the newest key instead of the oldest", "Updating an existing key shouldn't evict anything, and should refresh its recency"]},
 {id: "top-words", title: "Most frequent words", fn: "topWords", py: "top_words", params: ["text", "k"], cmp: "exact",
  brief: "Return the k most frequent words in text. Words are runs of letters a–z, compared in lowercase. Most frequent first; ties in alphabetical order.",
  js: "function topWords(text, k) {\n  const counts = {};\n  for (const w of text.split(\" \")) {\n    counts[w] = (counts[w] || 0) + 1;\n  }\n  return Object.keys(counts)\n    .sort((a, b) => counts[a] - counts[b])\n    .slice(0, k);\n}\n",
  pyc: "def top_words(text, k):\n    counts = {}\n    for w in text.split(\" \"):\n        counts[w] = counts.get(w, 0) + 1\n    return sorted(counts, key=lambda w: counts[w])[:k]\n",
  tests: [["the cat and the hat", 1], ["Go go GO stop", 2], ["a, b. a! c? b a", 3], ["  spaced   out  words ", 2], ["", 2], ["beta alpha beta alpha gamma", 2]],
  bugs: ["Words must be lowercased", "Splitting on single spaces keeps punctuation and empty strings; match letter runs instead", "The sort is ascending and has no alphabetical tie-break"]}
];

const REVIEWS = [
 {id: "orders-api", title: "Order API handler", lang: "JavaScript (Node.js)",
  code: ["app.post(\"/orders\", async (req, res) => {", "  const { userId, items } = req.body;", "  const user = await db.query(\"SELECT * FROM users WHERE id = \" + userId);", "  let total = 0;", "  for (const item of items) {", "    const product = await db.query(\"SELECT price FROM products WHERE id = $1\", [item.id]);", "    total += product.rows[0].price * item.qty;", "  }", "  if (total > 50000) {", "    notifyFraudTeam(user);", "  }", "  try {", "    db.query(\"INSERT INTO orders(user_id, total) VALUES ($1, $2)\", [userId, total]);", "  } catch (e) {}", "  res.json({ ok: true, total: total });", "});"],
  issues: [[3, "SQL injection", "userId is concatenated into the query. Use a parameter ($1)."], [6, "N+1 queries", "One query per item. Fetch all prices in one query (WHERE id = ANY($1))."], [7, "No input validation", "qty can be negative or missing, and a missing product crashes on rows[0]."], [9, "Magic number", "50000 should be a named, configurable threshold."], [13, "Missing await", "The insert isn't awaited, so the response goes out before the write, and its errors are lost."], [14, "Swallowed error", "An empty catch hides failures, and the user is told ok: true anyway."]]},
 {id: "py-utils", title: "Python helpers", lang: "Python",
  code: ["def add_tag(post, tag, tags=[]):", "    tags.append(tag)", "    post[\"tags\"] = tags", "    return post", "", "def load_users(path):", "    f = open(path)", "    users = []", "    for line in f.readlines():", "        try:", "            users.append(json.loads(line))", "        except:", "            pass", "    return users", "", "def find_duplicates(emails):", "    seen = []", "    dups = []", "    for e in emails:", "        if e in seen:", "            dups.append(e)", "        seen.append(e)", "    return dups"],
  issues: [[1, "Mutable default argument", "tags=[] is shared between calls, so tags leak from one post to the next. Use None."], [7, "File never closed", "Use with open(path) as f."], [12, "Bare except", "Catches everything, even KeyboardInterrupt. Catch json.JSONDecodeError."], [13, "Silent data loss", "Bad lines vanish without a log or count."], [20, "O(n²) membership", "e in seen scans a list. Use a set."], [21, "Repeated duplicates", "An email seen three times is reported twice."]]},
 {id: "react-list", title: "React order list", lang: "JavaScript (React)",
  code: ["function OrderList({ userId }) {", "  const [orders, setOrders] = useState([]);", "  useEffect(() => {", "    fetch(\"/api/orders?user=\" + userId)", "      .then(r => r.json())", "      .then(data => setOrders(data));", "  });", "  function markPaid(order) {", "    order.paid = true;", "    setOrders(orders);", "  }", "  return (", "    <ul>", "      {orders.map(o => (", "        <li onClick={() => markPaid(o)}>", "          <span dangerouslySetInnerHTML={{ __html: o.note }} />", "          {o.amount / 100}", "        </li>", "      ))}", "    </ul>", "  );", "}"],
  issues: [[7, "Effect runs on every render", "No dependency array, and setOrders re-renders, so it fetches forever. Use [userId]."], [4, "No error handling or cleanup", "A failed fetch is ignored, and a slow old response can overwrite a newer one. Abort on cleanup."], [9, "Mutating state", "The order object in state is changed in place."], [10, "Same array reference", "setOrders(orders) passes the same array, so React may not re-render. Create a new array."], [15, "Missing key", "List items need a stable key, like o.id."], [16, "XSS risk", "Rendering user-written notes as HTML lets scripts in."]]}
];

const CONC = [
 {q: "What does this print?", code: "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");", opts: ["A D C B", "A B C D", "A D B C", "A C D B"], why: "Synchronous code runs first (A, D). Then microtasks like promise callbacks (C), then timers (B)."},
 {q: "Two requests run this at the same moment with stock = 1. What can happen?", code: "if (stock > 0) {\n  stock = stock - 1;\n  createOrder();\n}", opts: ["Both pass the check and two orders are created", "Exactly one order, always", "Both requests fail", "The language prevents it"], why: "Check-then-act is a race. Make it atomic: UPDATE items SET stock = stock - 1 WHERE id = ? AND stock > 0, or use a lock."},
 {q: "Thread 1 locks A then B. Thread 2 locks B then A. What's the risk, and the simplest fix?", code: "", opts: ["Deadlock; always take locks in one global order", "Starvation; add more threads", "A data race; remove the locks", "Livelock; add sleeps"], why: "Each thread can hold one lock and wait forever for the other. A fixed lock order breaks the circular wait."},
 {q: "What's wrong with this?", code: "async function saveAll(items) {\n  items.forEach(async (item) => {\n    await save(item);\n  });\n  console.log(\"all saved\");\n}", opts: ["\"all saved\" prints before the saves finish", "forEach can't take async functions (syntax error)", "The saves run one by one and are too slow", "Nothing is wrong"], why: "forEach ignores the promises. Use for…of with await, or await Promise.all(items.map(save))."},
 {q: "Three independent calls take 300, 200 and 100 ms. Roughly how long do sequential awaits take, and Promise.all?", code: "await a(); await b(); await c();\n// vs\nawait Promise.all([a(), b(), c()]);", opts: ["600 ms and 300 ms", "300 ms and 300 ms", "600 ms and 600 ms", "100 ms and 300 ms"], why: "Sequential awaits add up. Promise.all waits for the slowest call."},
 {q: "A payment request times out on the client, which retries. The server had already processed the first one. How do you avoid charging twice?", code: "", opts: ["The client sends an idempotency key; the server returns the stored result on a retry", "Retry less often", "Use a faster server", "Ask the user to check their bank"], why: "The same key means the same operation, so a retry returns the first result instead of charging again."},
 {q: "In CPython, four threads do pure CPU math. What speed-up do you get?", code: "", opts: ["Almost none, because of the GIL; use multiprocessing", "About 4x", "About 2x", "The threads crash"], why: "The Global Interpreter Lock lets one thread run Python bytecode at a time. Processes get separate interpreters."},
 {q: "Many servers update a counter like this. What goes wrong, and what's the fix?", code: "n = redis.get(\"views\")\nredis.set(\"views\", n + 1)", opts: ["Lost updates; use the atomic INCR command", "Nothing, Redis is single-threaded", "Redis runs out of memory", "The counter becomes a string"], why: "Two servers can read the same n and both write n + 1. INCR does the read and write atomically."}
];

const SQL_SCHEMA = `CREATE TABLE departments(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE employees(id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER, salary INTEGER, manager_id INTEGER, joined TEXT);
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, city TEXT, email TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, amount INTEGER, created TEXT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Sales'),(3,'Support'),(4,'Design');
INSERT INTO employees VALUES
 (1,'Meera',1,210000,NULL,'2019-04-01'),(2,'Arjun',1,150000,1,'2020-07-15'),(3,'Kabir',1,160000,1,'2021-01-10'),
 (4,'Sana',2,120000,NULL,'2018-09-01'),(5,'Rohit',2,125000,4,'2022-03-21'),(6,'Isha',2,90000,4,'2023-06-30'),
 (7,'Vikram',3,80000,NULL,'2020-02-11'),(8,'Neha',3,82000,7,'2021-11-05'),(9,'Tara',4,130000,NULL,'2019-12-12'),
 (10,'Dev',1,160000,2,'2023-08-08'),(11,'Anil',3,70000,7,'2024-01-15'),(12,'Riya',1,95000,2,'2024-05-20');
INSERT INTO customers VALUES
 (1,'Aarav','Ranchi','aarav@mail.in'),(2,'Bina','Garhwa','bina@mail.in'),(3,'Chirag','Patna','chirag@mail.in'),
 (4,'Divya','Ranchi','divya@mail.in'),(5,'Eshan','Delhi','aarav@mail.in'),(6,'Farah','Garhwa','farah@mail.in'),
 (7,'Gopal','Patna','divya@mail.in'),(8,'Hema','Delhi','hema@mail.in');
INSERT INTO orders VALUES
 (1,1,1200,'2026-01-03'),(2,1,800,'2026-01-09'),(3,2,450,'2026-01-10'),(4,3,3000,'2026-01-12'),(5,1,150,'2026-02-01'),
 (6,4,990,'2026-02-02'),(7,2,1200,'2026-02-14'),(8,6,75,'2026-02-20'),(9,3,640,'2026-03-01'),(10,1,2200,'2026-03-05'),
 (11,4,310,'2026-03-07'),(12,6,1800,'2026-03-15'),(13,3,90,'2026-03-20'),(14,1,500,'2026-04-01');`;
const SQL_TASKS = [
 {id: "second-salary", title: "Second highest salary", prompt: "Return the second highest distinct salary in employees, in one column named salary.", ref: "SELECT MAX(salary) AS salary FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)", ordered: false},
 {id: "no-orders", title: "Customers who never ordered", prompt: "List the names of customers who have no orders at all, sorted by name.", ref: "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL ORDER BY c.name", ordered: true},
 {id: "dept-avg", title: "Average salary by department", prompt: "Show each department's name and its average salary rounded to whole rupees, only for departments with at least 2 employees, highest average first.", ref: "SELECT d.name, ROUND(AVG(e.salary)) AS avg_salary FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.id HAVING COUNT(*) >= 2 ORDER BY avg_salary DESC", ordered: true},
 {id: "dup-email", title: "Duplicate emails", prompt: "Find emails used by more than one customer, with how many customers use each.", ref: "SELECT email, COUNT(*) AS times FROM customers GROUP BY email HAVING COUNT(*) > 1", ordered: false},
 {id: "above-manager", title: "Earning more than their manager", prompt: "List the names of employees who earn more than their own manager.", ref: "SELECT e.name FROM employees e JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary", ordered: false},
 {id: "running-total", title: "Running total", prompt: "For customer 1, list each order's id, amount and a running total of amount, ordered by created date.", ref: "SELECT id, amount, SUM(amount) OVER (ORDER BY created, id) AS running_total FROM orders WHERE customer_id = 1 ORDER BY created, id", ordered: true},
 {id: "top-earner", title: "Top earner per department", prompt: "For each department, show the department name and the name of its highest-paid employee. Include everyone tied for the top.", ref: "SELECT d.name AS dept, e.name FROM employees e JOIN departments d ON d.id = e.dept_id WHERE e.salary = (SELECT MAX(salary) FROM employees x WHERE x.dept_id = e.dept_id)", ordered: false}
];

// [topic, question, options (correct first; shuffled on screen), why]
const CSQ = [
 ["OS", "What's the main difference between a process and a thread?", ["Threads of one process share memory; processes have separate address spaces", "Processes are always faster than threads", "Threads can never run in parallel", "A process can only have one thread"], "Threads share the heap and globals of their process, which makes them cheap to create but prone to races."],
 ["OS", "What does virtual memory let an operating system do?", ["Give each process its own address space and use disk to extend RAM", "Make RAM physically faster", "Skip the CPU cache", "Run programs without an OS"], "Each process sees its own addresses, mapped to physical pages, with rarely used pages moved to disk."],
 ["OS", "Which of these is NOT one of the four conditions for deadlock?", ["Preemption", "Mutual exclusion", "Hold and wait", "Circular wait"], "The fourth condition is no preemption. If resources can be taken away, deadlock can be broken."],
 ["OS", "What is a context switch?", ["Saving one task's CPU state and loading another's", "Switching between user accounts", "Changing the CPU clock speed", "Moving a file between disks"], "Switches cost time: registers, stacks and caches all change."],
 ["OS", "Thrashing happens when…", ["The system spends most of its time swapping pages instead of doing work", "The CPU overheats", "Too many files are open", "A thread holds a lock too long"], "The working sets don't fit in RAM, so pages are swapped in and out constantly."],
 ["OS", "Mutex vs semaphore?", ["A mutex lets one holder in; a counting semaphore lets up to N in", "They are exactly the same", "A semaphore can only be used by one thread", "A mutex works across machines"], "Use a semaphore to cap concurrent access, like 10 database connections."],
 ["DBMS", "What does the I in ACID guarantee?", ["Isolation: concurrent transactions don't see each other's partial work", "Integrity of foreign keys", "Indexing of every column", "Idempotency of writes"], "Isolation levels (read committed, repeatable read, serializable) trade safety for speed."],
 ["DBMS", "When does an index help a query least?", ["When most rows match because the column has very few distinct values", "When the table is large", "When you filter on the indexed column", "When you sort by the indexed column"], "Scanning the table can be cheaper than jumping through the index for most rows."],
 ["DBMS", "What is a dirty read?", ["Reading another transaction's uncommitted changes", "Reading deleted rows", "Reading without an index", "Reading from a replica"], "Read committed isolation and above prevent it."],
 ["DBMS", "What does normalisation mainly aim to do?", ["Remove redundancy and update anomalies", "Speed up every query", "Encrypt sensitive data", "Add more indexes"], "Denormalising later for read speed is a deliberate trade-off."],
 ["DBMS", "What is a clustered index?", ["It sets the physical order of rows in the table, so there's one per table", "An index spread across a cluster of servers", "Any index with more than one column", "An index stored only in memory"], "Range scans on the clustered key are fast."],
 ["DBMS", "When would you choose a document store over SQL?", ["Flexible, nested data read by key at large scale with simple queries", "When you need multi-row transactions everywhere", "When data is highly relational with many joins", "When you need strict schemas"], "Model by access pattern, and accept weaker joins and transactions."],
 ["Networks", "TCP vs UDP?", ["TCP is connection-based, reliable and ordered; UDP has no delivery guarantee", "UDP is always more secure", "TCP can't carry video", "They are the same with different ports"], "UDP suits voice, games and video, where late data is useless anyway."],
 ["Networks", "You type a URL and press Enter. What happens first?", ["A DNS lookup to find the server's IP address", "The TLS handshake", "The HTTP response", "The page renders"], "DNS, then TCP connect, then TLS, then the HTTP request and response."],
 ["Networks", "HTTP 301 vs 302?", ["301 is a permanent redirect that browsers cache; 302 is temporary", "301 is an error, 302 is success", "302 is permanent", "They are identical"], "URL shorteners pick 302 when they want to count every click."],
 ["Networks", "Layer 4 vs layer 7 load balancing?", ["L4 routes by IP and port; L7 can route by path, headers or cookies", "L7 is always faster", "L4 can read HTTP headers", "There is no difference"], "L7 enables smart routing and TLS termination at some CPU cost."],
 ["Networks", "Why use HTTPS?", ["It encrypts traffic and proves the server's identity", "It makes pages load faster", "It compresses images", "It replaces DNS"], "TLS certificates prove the server is who it claims to be."],
 ["Networks", "What does the TCP three-way handshake do?", ["Agrees on starting sequence numbers and confirms both sides can send and receive", "Encrypts the connection", "Finds the server's IP", "Compresses data"], "SYN, SYN-ACK, ACK."],
 ["LLD", "Which SOLID principle says a class should have one reason to change?", ["Single responsibility", "Open/closed", "Liskov substitution", "Dependency inversion"], "Smaller, focused classes are easier to change safely."],
 ["LLD", "What does the open/closed principle mean?", ["Add new behaviour by extending code, not by editing tested code", "Classes should be public", "Every method should be open to override", "Close files after opening them"], "This is exactly what the change requests in the LLD labs test."],
 ["LLD", "Which pattern fits choosing a pricing rule at runtime?", ["Strategy", "Singleton", "Observer", "Adapter"], "Each pricing rule is its own class behind a shared interface."],
 ["LLD", "Which pattern fits notifying many subscribers when an order ships?", ["Observer", "Factory", "Decorator", "Builder"], "Publishers don't need to know who is listening."],
 ["HLD", "Which caching approach fits data that's read often and changes rarely?", ["Cache-aside with a TTL", "Write-through with no TTL for everything", "No cache, always read the database", "Cache only on the client"], "Read from cache, fall back to the database on a miss, then fill the cache."],
 ["HLD", "Why use consistent hashing?", ["Adding or removing a node moves only a small share of keys", "It encrypts keys", "It makes every lookup O(1) without a hash", "It removes the need for replicas"], "Plain modulo hashing remaps almost every key when the node count changes."],
 ["HLD", "Under CAP, during a network partition you must choose between…", ["Consistency and availability", "Cost and performance", "Caching and sharding", "Latency and throughput"], "Without a partition you can have both; the choice appears when nodes can't talk."],
 ["HLD", "Why put a message queue between two services?", ["To decouple them, absorb bursts and retry failed work", "To make every call synchronous", "To store data permanently instead of a database", "To avoid authentication"], "The producer keeps working even if the consumer is slow or down."],
 ["HLD", "Read replicas mainly help with…", ["Scaling reads, with possible replication lag", "Scaling writes", "Reducing storage", "Stronger consistency"], "Reads after a write may need to go to the primary."],
 ["HLD", "When is sharding by user_id risky?", ["When a few users create most of the traffic (hot shards)", "When there are many users", "When user IDs are numbers", "When you use SQL"], "Celebrity accounts or big tenants need special handling."]
];
const PLACEMENT_QUIZ = [18, 20, 22, 23, 26, 0, 6, 12];

return {HINTS, LABS, MC, HLD, COMPETENCIES, PROBES, PROJECT_Q, DEBUG, REVIEWS, CONC, SQL_SCHEMA, SQL_TASKS, CSQ, PLACEMENT_QUIZ};
})();
