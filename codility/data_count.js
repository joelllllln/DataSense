/* Codility trainer - topic "count" (Counting elements).
   Ladder: in / set / counting list / seen set -> FrogRiverOne, PermCheck,
   MissingInteger, MaxCounters, then counting with dicts and queries.
   One new thing per lesson. See SPEC.md for the lesson shape. */
(function () {
  window.CODILITY = window.CODILITY || [];
  window.CODILITY.push(

  /* ---------------------------------------------------------------- 01 */
  { topic: 'count',
    id: 'count-01',
    title: 'Is X in the list?',
    idea: 'The word in asks "is this value in the list?". X in A is True or False.',
    brief: 'A is a list of numbers (maybe empty) and X is a number. Return True if X is in A, else False. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 4], 4)', out: 'True' },
      { in: 'solution([3, 1, 4], 5)', out: 'False' }
    ],
    tests: [
      { call: 'solution([3, 1, 4], 4)', expect: 'True' },
      { call: 'solution([3, 1, 4], 5)', expect: 'False' },
      { call: 'solution([7], 7)', expect: 'True', name: 'one element' },
      { call: 'solution([], 1)', expect: 'False', name: 'empty' },
      { call: 'solution([2, 2, 2], 2)', expect: 'True', name: 'repeated value' },
      { call: 'solution(list(range(100000)), 99999)', expect: 'True', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)), 100000)', expect: 'False', name: 'big input, not there', hidden: true }
    ],
    hint: 'The whole answer is one in test.',
    solution: 'def solution(A, X):\n    return X in A\n',
    walk: 'X in A walks along A and stops as soon as it finds X. The answer is already True or False, so return it as it is. On a list, in may look at every element, so it costs O(N).',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 02 */
  { topic: 'count',
    id: 'count-02',
    title: 'How many different values?',
    idea: 'A set keeps each value only once. set(A) throws away the repeats.',
    brief: 'A is a list of numbers (maybe empty). Return how many different values it holds; [2, 1, 1, 2, 3, 1] has three. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([2, 1, 1, 2, 3, 1])', out: '3' }
    ],
    tests: [
      { call: 'solution([2, 1, 1, 2, 3, 1])', expect: '3' },
      { call: 'solution([5])', expect: '1', name: 'one element' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([1, 1, 1, 1])', expect: '1', name: 'all the same' },
      { call: 'solution([1, 2, 3, 4])', expect: '4', name: 'all different' },
      { call: 'solution(list(range(50000)) * 2)', expect: '50000', name: 'big input', hidden: true }
    ],
    hint: 'Turn the list into a set, then measure its length.',
    solution: 'def solution(A):\n    return len(set(A))\n',
    walk: 'set(A) builds a collection with no repeats: every value from A is in it once. len() of that set is the number of different values. Remember the pair: set to drop repeats, len to count.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 03 */
  { topic: 'count',
    id: 'count-03',
    title: 'The counting list',
    idea: 'The counting list. Make M + 1 zeros and use each value as an index: count[v] += 1.',
    brief: 'A is a list of values from 1 to M (maybe empty), and M is given. Return a list count of length M + 1 where count[v] is how many times v appears in A; count[0] stays 0. A and M are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, M)',
    starter: 'def solution(A, M):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 1, 3], 3)', out: '[0, 2, 1, 1]' }
    ],
    setup: 'BIG = [(i * 7) % 100 + 1 for i in range(100000)]\nBIGC = [BIG.count(v) for v in range(101)]\n',
    tests: [
      { call: 'solution([1, 2, 1, 3], 3)', expect: '[0, 2, 1, 1]' },
      { call: 'solution([2], 2)', expect: '[0, 0, 1]', name: 'one element' },
      { call: 'solution([], 2)', expect: '[0, 0, 0]', name: 'empty' },
      { call: 'solution([3, 3, 3], 3)', expect: '[0, 0, 0, 3]', name: 'all the same' },
      { call: 'solution([1], 1)', expect: '[0, 1]', name: 'M = 1' },
      { call: 'solution(BIG, 100)', expect: 'BIGC', name: 'big input', hidden: true }
    ],
    hint: 'Start with [0] * (M + 1), then add 1 at position v for every v in A.',
    solution: 'def solution(A, M):\n    count = [0] * (M + 1)\n    for v in A:\n        count[v] += 1\n    return count\n',
    walk: '[0] * (M + 1) makes M + 1 zeros, so every value v from 0 to M has its own slot. Each time you meet v, add 1 to count[v]. The trick: the value is the index, which only works for small whole numbers.',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 04 */
  { topic: 'count',
    id: 'count-04',
    title: 'The biggest tally',
    idea: 'max(count) is the biggest number in the counting list: how often the most common value appears.',
    brief: 'A is a non-empty list of values from 1 to M, and M is given. Return how many times the most common value appears. A and M are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, M)',
    starter: 'def solution(A, M):\n    # build the counting list first\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3], 3)', out: '2' },
      { in: 'solution([1, 2, 3], 3)', out: '1' }
    ],
    setup: 'BIG = [(i * 7) % 100 + 1 for i in range(100000)]\nBIG2 = BIG + [42]\n',
    tests: [
      { call: 'solution([1, 2, 2, 3], 3)', expect: '2' },
      { call: 'solution([1, 2, 3], 3)', expect: '1', name: 'all tied' },
      { call: 'solution([5], 5)', expect: '1', name: 'one element' },
      { call: 'solution([3, 3, 1, 1, 1], 3)', expect: '3', name: 'three of a kind' },
      { call: 'solution([2, 2, 2, 2], 2)', expect: '4', name: 'all the same' },
      { call: 'solution(BIG, 100)', expect: '1000', name: 'big input, all tied', hidden: true },
      { call: 'solution(BIG2, 100)', expect: '1001', name: 'big input, one winner', hidden: true }
    ],
    hint: 'Build the counting list, then ask max() for its biggest entry.',
    solution: 'def solution(A, M):\n    count = [0] * (M + 1)\n    for v in A:\n        count[v] += 1\n    return max(count)\n',
    walk: 'The counting list holds one tally per value. The biggest tally is its biggest entry, and max() finds it. Building the list is O(N) and max is O(M).',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 05 */
  { topic: 'count',
    id: 'count-05',
    title: 'The most common value',
    idea: 'count.index(x) gives the first position holding x. The first position with the biggest tally is the most common value.',
    brief: 'A is a non-empty list of values from 1 to M, and M is given. Return the value that appears most often; if several tie, return the smallest. A and M are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, M)',
    starter: 'def solution(A, M):\n    # build the counting list first\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3], 3)', out: '2' },
      { in: 'solution([1, 2, 3], 3)', out: '1' }
    ],
    setup: 'BIG = [(i * 7) % 100 + 1 for i in range(100000)]\nBIG2 = BIG + [42]\n',
    tests: [
      { call: 'solution([1, 2, 2, 3], 3)', expect: '2' },
      { call: 'solution([1, 2, 3], 3)', expect: '1', name: 'tie, smallest wins' },
      { call: 'solution([5], 5)', expect: '5', name: 'one element' },
      { call: 'solution([3, 3, 1, 1, 1], 3)', expect: '1', name: 'last value is not the winner' },
      { call: 'solution([2, 1, 2, 1], 2)', expect: '1', name: 'tie of two' },
      { call: 'solution(BIG, 100)', expect: '1', name: 'big input, all tied', hidden: true },
      { call: 'solution(BIG2, 100)', expect: '42', name: 'big input, one winner', hidden: true }
    ],
    hint: 'max(count) is the biggest tally; count.index gives the first position where it sits.',
    solution: 'def solution(A, M):\n    count = [0] * (M + 1)\n    for v in A:\n        count[v] += 1\n    return count.index(max(count))\n',
    walk: 'max(count) is the biggest tally, as in the last lesson. count.index(that number) gives the first index holding it, and lower indexes are smaller values, so a tie goes to the smallest. Index 0 is never picked because count[0] stays 0.',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 06 */
  { topic: 'count',
    id: 'count-06',
    title: 'Does any value repeat?',
    idea: 'A seen set remembers the values you have met. Before adding v, ask if v is already in it.',
    brief: 'A is a list of numbers of any size (maybe empty). Return True if some value appears at least twice, else False. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 1])', out: 'True' },
      { in: 'solution([1, 2, 3])', out: 'False' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 1])', expect: 'True' },
      { call: 'solution([1, 2, 3])', expect: 'False' },
      { call: 'solution([4])', expect: 'False', name: 'one element' },
      { call: 'solution([])', expect: 'False', name: 'empty' },
      { call: 'solution([2, 2])', expect: 'True', name: 'two equal' },
      { call: 'solution([1000000000, 5, 1000000000])', expect: 'True', name: 'huge values' },
      { call: 'solution(list(range(100000)))', expect: 'False', name: 'big input, no repeat', hidden: true },
      { call: 'solution(list(range(100000)) + [0])', expect: 'True', name: 'big input, repeat at the end', hidden: true }
    ],
    hint: 'Keep a set of values seen so far; if the next value is already in it, return True.',
    solution: 'def solution(A):\n    seen = set()\n    for v in A:\n        if v in seen:\n            return True\n        seen.add(v)\n    return False\n',
    walk: 'Walk along A. If v is already in seen you have found a repeat, so return True at once; otherwise add v. A set answers v in seen in O(1), so the loop is O(N); a list instead of a set would make it O(N * N) and time out.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 07 */
  { topic: 'count',
    id: 'count-07',
    title: 'Where is the first repeat?',
    idea: 'enumerate(A) gives the index and the value together, so you can return the position.',
    brief: 'A is a list of numbers (maybe empty). Return the index of the first element whose value appeared earlier, or -1 if none does; in [1, 2, 3, 2, 1] the answer is 3. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # seen set, as before, but return the index\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 2, 1])', out: '3' },
      { in: 'solution([1, 2, 3])', out: '-1' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 2, 1])', expect: '3' },
      { call: 'solution([1, 2, 3])', expect: '-1', name: 'no repeat' },
      { call: 'solution([1, 1])', expect: '1', name: 'repeat at index 1' },
      { call: 'solution([9])', expect: '-1', name: 'one element' },
      { call: 'solution([])', expect: '-1', name: 'empty' },
      { call: 'solution([5, 5, 5])', expect: '1', name: 'first repeat, not the last' },
      { call: 'solution(list(range(100000)))', expect: '-1', name: 'big input, no repeat', hidden: true },
      { call: 'solution(list(range(100000)) + [0])', expect: '100000', name: 'big input, repeat at the end', hidden: true }
    ],
    hint: 'for k, v in enumerate(A) gives the index k and the value v; return k when v is already in seen.',
    solution: 'def solution(A):\n    seen = set()\n    for k, v in enumerate(A):\n        if v in seen:\n            return k\n        seen.add(v)\n    return -1\n',
    walk: 'Same loop as the last lesson, but enumerate hands you k (the index) next to v (the value). When v is already in seen, return k. If you reach the end, return -1.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 08 */
  { topic: 'count',
    id: 'count-08',
    title: 'When have we seen all of 1..X?',
    idea: 'len(seen) is how many different values you have met. When it reaches X, all of 1..X have appeared.',
    brief: 'X is a number and A is a list of values from 1 to X (maybe empty). Return the first index k such that every number from 1 to X appears in A[0..k], or -1 if that never happens. X and the length of A are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(X, A)',
    starter: 'def solution(X, A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(3, [1, 3, 1, 2, 3])', out: '3' },
      { in: 'solution(2, [1, 1, 1])', out: '-1' }
    ],
    tests: [
      { call: 'solution(3, [1, 3, 1, 2, 3])', expect: '3' },
      { call: 'solution(2, [1, 1, 1])', expect: '-1', name: 'never complete' },
      { call: 'solution(1, [1])', expect: '0', name: 'one element' },
      { call: 'solution(2, [])', expect: '-1', name: 'empty' },
      { call: 'solution(3, [3, 2, 1, 1])', expect: '2', name: 'complete before the end' },
      { call: 'solution(100000, list(range(1, 100001)))', expect: '99999', name: 'big input', hidden: true },
      { call: 'solution(100000, [1] * 100000)', expect: '-1', name: 'big input, never complete', hidden: true }
    ],
    hint: 'Add each value to a set and check len(seen) == X after each add.',
    solution: 'def solution(X, A):\n    seen = set()\n    for k, v in enumerate(A):\n        seen.add(v)\n        if len(seen) == X:\n            return k\n    return -1\n',
    walk: 'Add every value to seen; a repeat changes nothing, so the set only grows on a new number. All values are from 1 to X, so len(seen) == X means all of them are present. The first k where that holds is the answer.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 09 */
  { topic: 'count',
    id: 'count-09',
    title: 'FrogRiverOne',
    idea: 'Nothing new in the code. The new skill is reading a story and seeing the task you already solved.',
    brief: 'Codility task FrogRiverOne. A frog at position 0 must reach X + 1; at second k a leaf lands on position A[k], and the frog can cross once every position 1..X has a leaf. Return the earliest second it can cross, or -1; N and X are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(X, A)',
    starter: 'def solution(X, A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5, [1, 3, 1, 4, 2, 3, 5, 4])', out: '6' }
    ],
    setup: 'BIG = list(range(1, 100001))\nBIGLATE = [1] * 50000 + list(range(1, 100001))\nBIGNEVER = [2] * 100000\n',
    tests: [
      { call: 'solution(5, [1, 3, 1, 4, 2, 3, 5, 4])', expect: '6' },
      { call: 'solution(5, [1, 3, 1, 4, 2, 3, 4])', expect: '-1', name: 'never crosses' },
      { call: 'solution(1, [1])', expect: '0', name: 'X = 1, one leaf' },
      { call: 'solution(2, [2, 2, 2, 1])', expect: '3', name: 'last leaf completes it' },
      { call: 'solution(3, [1, 2, 3])', expect: '2', name: 'exactly one leaf per position' },
      { call: 'solution(100000, BIG)', expect: '99999', name: 'big input', hidden: true },
      { call: 'solution(100000, BIGLATE)', expect: '149999', name: 'big input, slow start', hidden: true },
      { call: 'solution(3, BIGNEVER)', expect: '-1', name: 'big input, never crosses', hidden: true }
    ],
    hint: 'This is exactly the last lesson: positions are values, seconds are indexes.',
    solution: 'def solution(X, A):\n    seen = set()\n    for k, v in enumerate(A):\n        seen.add(v)\n        if len(seen) == X:\n            return k\n    return -1\n',
    walk: 'Each second k drops a leaf on position A[k]; add it to seen. The frog needs all X positions, which is len(seen) == X. The first second where that holds is the answer, else -1.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 10 */
  { topic: 'count',
    id: 'count-10',
    title: 'Is it a permutation? (sorting version)',
    idea: 'A permutation of 1..N is the numbers 1 to N, each once, in any order. Sorted, it must equal list(range(1, N + 1)).',
    brief: 'A is a non-empty list of N whole numbers. Return 1 if A is a permutation of 1..N, else 0 (Codility wants 1 and 0, not True and False). N is up to 100,000 and values are up to 1,000,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 1, 3, 2])', out: '1' },
      { in: 'solution([4, 1, 3])', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 1, 3, 2])', expect: '1' },
      { call: 'solution([4, 1, 3])', expect: '0', name: 'missing 2' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([2])', expect: '0', name: 'one element, wrong value' },
      { call: 'solution([1, 1])', expect: '0', name: 'duplicate' },
      { call: 'solution([1, 2, 1000000000])', expect: '0', name: 'huge value' },
      { call: 'solution(list(range(100000, 0, -1)))', expect: '1', name: 'big input', hidden: true },
      { call: 'solution([1] * 100000)', expect: '0', name: 'big input, all ones', hidden: true }
    ],
    hint: 'Sorted, a permutation of 1..N must look exactly like [1, 2, ..., N].',
    solution: 'def solution(A):\n    N = len(A)\n    if sorted(A) == list(range(1, N + 1)):\n        return 1\n    return 0\n',
    walk: 'If A holds 1..N once each, sorting it must give [1, 2, ..., N]. Anything missing, repeated or too big makes the sorted list differ somewhere. sorted() costs O(N log N), which is fast enough here.',
    complexity: 'O(N log N)' },

  /* ---------------------------------------------------------------- 11 */
  { topic: 'count',
    id: 'count-11',
    title: 'Are all values in range?',
    idea: 'A range check. A value v is bad when v < 1 or v > N; return 0 as soon as you see one.',
    brief: 'A is a non-empty list of N whole numbers. Return 1 if every value is from 1 to N, else 0. N is up to 100,000 and values can be 0, negative, or up to 1,000,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # N = len(A)\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 1, 3, 2])', out: '1' },
      { in: 'solution([4, 1, 5])', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 1, 3, 2])', expect: '1' },
      { call: 'solution([4, 1, 5])', expect: '0', name: 'too big' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([2])', expect: '0', name: 'one element, too big' },
      { call: 'solution([0, 1, 2])', expect: '0', name: 'zero is too small' },
      { call: 'solution([-1, 2])', expect: '0', name: 'negative' },
      { call: 'solution([1, 1])', expect: '1', name: 'repeats are fine here' },
      { call: 'solution([3, 2, 1000000000])', expect: '0', name: 'huge value' },
      { call: 'solution(list(range(100000, 0, -1)))', expect: '1', name: 'big input', hidden: true },
      { call: 'solution(list(range(1, 100000)) + [100001])', expect: '0', name: 'big input, last one too big', hidden: true }
    ],
    hint: 'N = len(A); loop and return 0 when v < 1 or v > N; return 1 at the end.',
    solution: 'def solution(A):\n    N = len(A)\n    for v in A:\n        if v < 1 or v > N:\n            return 0\n    return 1\n',
    walk: 'N is the length of A, and each value must be from 1 to N. The first value outside that range ends the loop with 0. If none is bad, return 1; one pass, O(N).',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 12 */
  { topic: 'count',
    id: 'count-12',
    title: 'PermCheck in one pass',
    idea: 'Add the seen set. N values, all from 1 to N, with no repeats, must be exactly 1..N.',
    brief: 'Codility task PermCheck. A is a non-empty list of N whole numbers; return 1 if A is a permutation of 1..N, else 0, in O(N) without sorting. N is up to 100,000 and values are up to 1,000,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # N = len(A); a value is bad if it is < 1, > N, or already seen\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 1, 3, 2])', out: '1' },
      { in: 'solution([4, 1, 3])', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 1, 3, 2])', expect: '1' },
      { call: 'solution([4, 1, 3])', expect: '0', name: 'missing 2' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([2])', expect: '0', name: 'one element, wrong value' },
      { call: 'solution([1, 1])', expect: '0', name: 'duplicate' },
      { call: 'solution([0, 1, 2])', expect: '0', name: 'zero is not allowed' },
      { call: 'solution([3, 2, 1000000000])', expect: '0', name: 'huge value' },
      { call: 'solution(list(range(100000, 0, -1)))', expect: '1', name: 'big input', hidden: true },
      { call: 'solution(list(range(1, 100000)) + [1])', expect: '0', name: 'big input, repeat at the end', hidden: true }
    ],
    hint: 'Loop once; return 0 when v is out of range or in seen, else add it; return 1 at the end.',
    solution: 'def solution(A):\n    N = len(A)\n    seen = set()\n    for v in A:\n        if v < 1 or v > N or v in seen:\n            return 0\n        seen.add(v)\n    return 1\n',
    walk: 'There are N slots and N allowed values. If every value is in range and none repeats, the N values fill all N slots, so A is a permutation. The loop checks both things and stops at the first problem.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 13 */
  { topic: 'count',
    id: 'count-13',
    title: 'Smallest missing positive (first version)',
    idea: 'Count up with a while loop. Start at k = 1 and move up while k is in the set.',
    brief: 'A is a list of whole numbers, all 1 or bigger (maybe empty). Return the smallest positive number (1, 2, 3, ...) that is not in A; for [1, 2, 4] it is 3. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 4])', out: '3' },
      { in: 'solution([2, 3])', out: '1' }
    ],
    setup: 'BIG = list(range(1, 100001))\nBIGHOLE = [v for v in range(1, 100001) if v != 777]\n',
    tests: [
      { call: 'solution([1, 2, 4])', expect: '3' },
      { call: 'solution([2, 3])', expect: '1', name: '1 is missing' },
      { call: 'solution([1, 2, 3])', expect: '4', name: 'nothing missing inside' },
      { call: 'solution([1])', expect: '2', name: 'one element' },
      { call: 'solution([])', expect: '1', name: 'empty' },
      { call: 'solution([5, 1, 1, 3, 2])', expect: '4', name: 'with repeats' },
      { call: 'solution(BIG)', expect: '100001', name: 'big input', hidden: true },
      { call: 'solution(BIGHOLE)', expect: '777', name: 'big input with a hole', hidden: true }
    ],
    hint: 'present = set(A); k = 1; while k in present: k += 1.',
    solution: 'def solution(A):\n    present = set(A)\n    k = 1\n    while k in present:\n        k += 1\n    return k\n',
    walk: 'The set makes "is k present?" an O(1) question. Start at k = 1 and move up while k is present; the first absent k is the answer. The loop runs at most N + 1 times, so the total is O(N).',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 14 */
  { topic: 'count',
    id: 'count-14',
    title: 'MissingInteger',
    idea: 'Now A can hold zero, negatives and values up to a million. Nothing changes: k never reaches them.',
    brief: 'Codility task MissingInteger. A is a non-empty list of N whole numbers from -1,000,000 to 1,000,000; return the smallest positive number (greater than 0) that is not in A. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # set + while loop counting up from 1, as before\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 3, 6, 4, 1, 2])', out: '5' },
      { in: 'solution([1, 2, 3])', out: '4' },
      { in: 'solution([-1, -3])', out: '1' }
    ],
    setup: 'BIG = list(range(1, 100001))\nBIGHOLE = [v for v in range(1, 100001) if v != 54321]\nBIGNEG = [-v for v in range(1, 100001)]\n',
    tests: [
      { call: 'solution([1, 3, 6, 4, 1, 2])', expect: '5' },
      { call: 'solution([1, 2, 3])', expect: '4', name: 'nothing missing inside' },
      { call: 'solution([-1, -3])', expect: '1', name: 'only negatives' },
      { call: 'solution([2])', expect: '1', name: 'one element' },
      { call: 'solution([1000000])', expect: '1', name: 'one huge value' },
      { call: 'solution([0, -5, 1, 2, 1000000])', expect: '3', name: 'mixed values' },
      { call: 'solution(BIG)', expect: '100001', name: 'big input', hidden: true },
      { call: 'solution(BIGHOLE)', expect: '54321', name: 'big input with a hole', hidden: true },
      { call: 'solution(BIGNEG)', expect: '1', name: 'big input, all negative', hidden: true }
    ],
    hint: 'The code from the last lesson already works; think about why negatives do no harm.',
    solution: 'def solution(A):\n    present = set(A)\n    k = 1\n    while k in present:\n        k += 1\n    return k\n',
    walk: 'Zero and negative numbers can never equal a positive k, so they never move the loop. A huge value only matters if every number below it is present, which cannot happen with 100,000 items. So the loop still stops by N + 1.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 15 */
  { topic: 'count',
    id: 'count-15',
    title: 'Counters warm-up',
    idea: 'N counters live in a list of N zeros. Counter number v is at index v - 1.',
    brief: 'N is a number and A is a list of values from 1 to N (maybe empty). Start with N counters at 0; each value v in A adds 1 to counter v. Return the counters at the end; N and the length of A are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(N, A)',
    starter: 'def solution(N, A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5, [3, 4, 4, 1, 4])', out: '[1, 0, 1, 3, 0]' }
    ],
    setup: 'from collections import Counter\nBIG = [(i * i) % 100000 + 1 for i in range(100000)]\n_c = Counter(BIG)\nBIGEXP = [_c[v] for v in range(1, 100001)]\n',
    tests: [
      { call: 'solution(5, [3, 4, 4, 1, 4])', expect: '[1, 0, 1, 3, 0]' },
      { call: 'solution(1, [1, 1, 1])', expect: '[3]', name: 'one counter' },
      { call: 'solution(3, [])', expect: '[0, 0, 0]', name: 'empty' },
      { call: 'solution(2, [2])', expect: '[0, 1]', name: 'one element' },
      { call: 'solution(3, [3, 3, 1])', expect: '[1, 0, 2]', name: 'last counter' },
      { call: 'solution(100000, BIG)', expect: 'BIGEXP', name: 'big input', hidden: true }
    ],
    hint: 'counters = [0] * N, then counters[v - 1] += 1 for each v.',
    solution: 'def solution(N, A):\n    counters = [0] * N\n    for v in A:\n        counters[v - 1] += 1\n    return counters\n',
    walk: 'This is the counting list with one shift: counters are numbered 1..N but indexes run 0..N-1, so counter v is counters[v - 1]. Forgetting the - 1 is the classic mistake here. One pass, O(N + M).',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 16 */
  { topic: 'count',
    id: 'count-16',
    title: 'Add the max counter rule (naive)',
    idea: 'A new operation: the value N + 1 means "set every counter to the biggest one". Compute max(counters) and rebuild the list.',
    brief: 'N is a number and A is a list of values from 1 to N + 1. Values 1..N add 1 to that counter; N + 1 sets every counter to the biggest counter right now. Return the counters at the end; inputs are small here.',
    fn: 'solution',
    sig: 'def solution(N, A)',
    starter: 'def solution(N, A):\n    # if v == N + 1: set every counter to max(counters)\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5, [3, 4, 4, 6, 1, 4, 4])', out: '[3, 2, 2, 4, 2]' }
    ],
    setup: 'MED = []\nfor i in range(500):\n    MED.append(i + 1)\n    MED.append(1001)\nMEDEXP = [500] * 1000\n',
    tests: [
      { call: 'solution(5, [3, 4, 4, 6, 1, 4, 4])', expect: '[3, 2, 2, 4, 2]' },
      { call: 'solution(5, [6, 6, 6])', expect: '[0, 0, 0, 0, 0]', name: 'only max operations' },
      { call: 'solution(3, [1, 2, 3, 1])', expect: '[2, 1, 1]', name: 'no max operations' },
      { call: 'solution(1, [1, 2, 1])', expect: '[2]', name: 'one counter' },
      { call: 'solution(2, [3, 1, 3])', expect: '[1, 1]', name: 'max at the end' },
      { call: 'solution(3, [2, 4])', expect: '[1, 1, 1]', name: 'max lifts the others' },
      { call: 'solution(1000, MED)', expect: 'MEDEXP', name: 'bigger input, 500 max operations', hidden: true }
    ],
    hint: 'Inside the loop: if v == N + 1, find the max and make a new list of N copies of it; else add 1 to counters[v - 1].',
    solution: 'def solution(N, A):\n    counters = [0] * N\n    for v in A:\n        if v == N + 1:\n            top = max(counters)\n            counters = [top] * N\n        else:\n            counters[v - 1] += 1\n    return counters\n',
    walk: 'Two cases per value. A value from 1 to N adds 1 at index v - 1; the value N + 1 finds the biggest counter and replaces the whole list with N copies of it. Each max operation touches all N counters, which is far too slow for the real limits.',
    complexity: 'O(N * M) - too slow for the real limits' },

  /* ---------------------------------------------------------------- 17 */
  { topic: 'count',
    id: 'count-17',
    title: 'The biggest counter',
    idea: 'Track the max as you go. After each increase, if that counter beats cur_max, update cur_max.',
    brief: 'N is a number and A is a list of values from 1 to N (maybe empty). Each value v adds 1 to counter v; return the biggest counter at the end, or 0 if A is empty. N and the length of A are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(N, A)',
    starter: 'def solution(N, A):\n    # cur_max = biggest counter so far\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5, [3, 4, 4, 1, 4])', out: '3' },
      { in: 'solution(3, [])', out: '0' }
    ],
    setup: 'from collections import Counter\nBIG = [(i * i) % 100000 + 1 for i in range(100000)]\n_c = Counter(BIG)\nBIGMAX = max(_c.values())\n',
    tests: [
      { call: 'solution(5, [3, 4, 4, 1, 4])', expect: '3' },
      { call: 'solution(3, [])', expect: '0', name: 'empty' },
      { call: 'solution(1, [1, 1, 1])', expect: '3', name: 'one counter' },
      { call: 'solution(2, [2])', expect: '1', name: 'one element' },
      { call: 'solution(3, [1, 2, 3])', expect: '1', name: 'all tied' },
      { call: 'solution(100000, BIG)', expect: 'BIGMAX', name: 'big input', hidden: true },
      { call: 'solution(100000, [7] * 100000)', expect: '100000', name: 'big input, one counter hit', hidden: true }
    ],
    hint: 'cur_max = 0; after counters[v - 1] += 1, compare that counter with cur_max.',
    solution: 'def solution(N, A):\n    counters = [0] * N\n    cur_max = 0\n    for v in A:\n        counters[v - 1] += 1\n        if counters[v - 1] > cur_max:\n            cur_max = counters[v - 1]\n    return cur_max\n',
    walk: 'Only the counter you just increased can become the new biggest. So compare it with cur_max right after the increase and keep the bigger one. You never scan all the counters, so each step is O(1).',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 18 */
  { topic: 'count',
    id: 'count-18',
    title: 'MaxCounters',
    idea: 'Lazy max. On N + 1 just remember base = cur_max; lift a counter to base only when you next touch it.',
    brief: 'Codility task MaxCounters. N is a number and A is a list of M values: 1..N adds 1 to that counter, N + 1 sets every counter to the biggest one. Return the final counters; N and M are up to 100,000, so rebuilding the list on every max operation is far too slow.',
    fn: 'solution',
    sig: 'def solution(N, A)',
    starter: 'def solution(N, A):\n    # base = floor every counter is at least; cur_max = biggest counter so far\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5, [3, 4, 4, 6, 1, 4, 4])', out: '[3, 2, 2, 4, 2]' }
    ],
    setup: 'BIGN = 100000\nBIG = []\nfor i in range(50000):\n    BIG.append(i + 1)\n    BIG.append(BIGN + 1)\nBIGEXP = [50000] * BIGN\nBIG2 = BIG + [5]\nBIG2EXP = [50000] * BIGN\nBIG2EXP[4] = 50001\nBIGINC = list(range(1, BIGN + 1))\n',
    tests: [
      { call: 'solution(5, [3, 4, 4, 6, 1, 4, 4])', expect: '[3, 2, 2, 4, 2]' },
      { call: 'solution(5, [6, 6, 6])', expect: '[0, 0, 0, 0, 0]', name: 'only max operations' },
      { call: 'solution(3, [1, 2, 3, 1])', expect: '[2, 1, 1]', name: 'no max operations' },
      { call: 'solution(1, [1, 2, 1])', expect: '[2]', name: 'one counter' },
      { call: 'solution(2, [3, 1, 3])', expect: '[1, 1]', name: 'max at the end' },
      { call: 'solution(3, [1, 1, 4, 2, 4, 3])', expect: '[3, 3, 4]', name: 'two max operations' },
      { call: 'solution(BIGN, BIG)', expect: 'BIGEXP', name: 'big input, alternating max operations', hidden: true },
      { call: 'solution(BIGN, BIG2)', expect: 'BIG2EXP', name: 'big input, increase after the last max', hidden: true },
      { call: 'solution(BIGN, BIGINC)', expect: '[1] * BIGN', name: 'big input, no max operations', hidden: true }
    ],
    hint: 'On N + 1 only set base = cur_max; when increasing, lift the counter to base first, then add 1; at the end return max(c, base) for each counter.',
    solution: 'def solution(N, A):\n    counters = [0] * N\n    base = 0\n    cur_max = 0\n    for v in A:\n        if v == N + 1:\n            base = cur_max\n        else:\n            if counters[v - 1] < base:\n                counters[v - 1] = base\n            counters[v - 1] += 1\n            if counters[v - 1] > cur_max:\n                cur_max = counters[v - 1]\n    return [max(c, base) for c in counters]\n',
    walk: 'A max operation promises "every counter is now at least cur_max"; writing that down as base costs O(1). When you later increase a counter, first lift it to base if it is lower, then add 1, and keep cur_max up to date. Counters never touched again still owe the lift, so the last line applies max(c, base) to all of them.',
    complexity: 'O(N + M)' },

  /* ---------------------------------------------------------------- 19 */
  { topic: 'count',
    id: 'count-19',
    title: 'How many are below X?',
    idea: 'A counter variable. Start at 0 and add 1 every time v < X is true.',
    brief: 'A is a list of numbers (maybe empty, maybe negative) and X is a number. Return how many values in A are smaller than X. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 5, 2, 8], 5)', out: '2' }
    ],
    tests: [
      { call: 'solution([1, 5, 2, 8], 5)', expect: '2' },
      { call: 'solution([], 3)', expect: '0', name: 'empty' },
      { call: 'solution([3], 3)', expect: '0', name: 'equal does not count' },
      { call: 'solution([3], 4)', expect: '1', name: 'one element' },
      { call: 'solution([-1, 0, 1], 1)', expect: '2', name: 'negatives' },
      { call: 'solution(list(range(100000)), 50000)', expect: '50000', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)), 0)', expect: '0', name: 'big input, none below', hidden: true }
    ],
    hint: 'below = 0, then below += 1 for every v with v < X.',
    solution: 'def solution(A, X):\n    below = 0\n    for v in A:\n        if v < X:\n            below += 1\n    return below\n',
    walk: 'Look at each value once and add 1 to below when it is smaller than X. A value equal to X does not count. This is the simplest counting pattern: a counter plus a condition inside a loop.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 20 */
  { topic: 'count',
    id: 'count-20',
    title: 'Count with a dict',
    idea: 'A dict can count values of any size. count[v] = count.get(v, 0) + 1 adds 1 to the tally of v.',
    brief: 'A is a list of numbers of any size (maybe empty). Return a dict where each key is a value from A and each entry is how many times it appears. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    count = {}\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3, 3, 3])', out: '{1: 1, 2: 2, 3: 3}' },
      { in: 'solution([])', out: '{}' }
    ],
    tests: [
      { call: 'solution([1, 2, 2, 3, 3, 3])', expect: '{1: 1, 2: 2, 3: 3}' },
      { call: 'solution([])', expect: '{}', name: 'empty' },
      { call: 'solution([7])', expect: '{7: 1}', name: 'one element' },
      { call: 'solution([5, 5])', expect: '{5: 2}', name: 'all the same' },
      { call: 'solution([1000000000, -5, 1000000000])', expect: '{1000000000: 2, -5: 1}', name: 'huge and negative values' },
      { call: 'solution(list(range(50000)) + list(range(25000)))', expect: '{i: (2 if i < 25000 else 1) for i in range(50000)}', name: 'big input', hidden: true }
    ],
    hint: 'count.get(v, 0) gives the tally so far, or 0 if v is new.',
    solution: 'def solution(A):\n    count = {}\n    for v in A:\n        count[v] = count.get(v, 0) + 1\n    return count\n',
    walk: 'A counting list needs small values, because the value is the index. A dict has no such limit: the value is the key. count.get(v, 0) reads the tally, or gives 0 if v is new, and + 1 counts one more.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 21 */
  { topic: 'count',
    id: 'count-21',
    title: 'Values that appear exactly once',
    idea: 'Count first, then filter the tallies. Loop over the dict and count the entries equal to 1.',
    brief: 'A is a list of numbers of any size (maybe empty). Return how many different values appear exactly once; in [1, 2, 2, 3, 3, 3, 4] that is 2. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    count = {}\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3, 3, 3, 4])', out: '2' }
    ],
    tests: [
      { call: 'solution([1, 2, 2, 3, 3, 3, 4])', expect: '2' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([7])', expect: '1', name: 'one element' },
      { call: 'solution([5, 5])', expect: '0', name: 'nothing unique' },
      { call: 'solution([1, 2, 3])', expect: '3', name: 'all unique' },
      { call: 'solution([1000000000, -5, 1000000000])', expect: '1', name: 'huge and negative values' },
      { call: 'solution(list(range(50000)) + list(range(25000)))', expect: '25000', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)))', expect: '100000', name: 'big input, all unique', hidden: true }
    ],
    hint: 'Count with the dict first, then add 1 for every tally equal to 1.',
    solution: 'def solution(A):\n    count = {}\n    for v in A:\n        count[v] = count.get(v, 0) + 1\n    ones = 0\n    for v in count:\n        if count[v] == 1:\n            ones += 1\n    return ones\n',
    walk: 'The first loop builds the dict of tallies from the last lesson. The second loop walks the dict and adds 1 for every tally that equals 1. Two passes, O(N).',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 22 */
  { topic: 'count',
    id: 'count-22',
    title: 'Counting equal pairs',
    idea: 'A value that appears c times makes c * (c - 1) // 2 pairs. Count first, then add that up.',
    brief: 'A is a list of numbers (maybe empty). Return the number of pairs of positions (i, j) with i < j and A[i] == A[j]; in [1, 2, 1, 2] there are 2. A has up to 100,000 numbers with few different values, so checking every pair is far too slow.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # count with a dict first, then use c * (c - 1) // 2 per value\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 1, 2])', out: '2' },
      { in: 'solution([1, 1, 1])', out: '3' }
    ],
    tests: [
      { call: 'solution([1, 2, 1, 2])', expect: '2' },
      { call: 'solution([1, 1, 1])', expect: '3', name: 'three of a kind' },
      { call: 'solution([1, 2, 3])', expect: '0', name: 'no pairs' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([5])', expect: '0', name: 'one element' },
      { call: 'solution([4, 4])', expect: '1', name: 'one pair' },
      { call: 'solution([i % 3 for i in range(100000)])', expect: '33334 * 33333 // 2 + 2 * (33333 * 33332 // 2)', name: 'big input, three values', hidden: true },
      { call: 'solution([7] * 100000)', expect: '100000 * 99999 // 2', name: 'big input, one value', hidden: true }
    ],
    hint: 'Count each value with a dict, then sum c * (c - 1) // 2 over the tallies.',
    solution: 'def solution(A):\n    count = {}\n    for v in A:\n        count[v] = count.get(v, 0) + 1\n    pairs = 0\n    for c in count.values():\n        pairs += c * (c - 1) // 2\n    return pairs\n',
    walk: 'Take one value that appears c times. Each of its c positions can pair with c - 1 others, which counts every pair twice, so there are c * (c - 1) // 2 pairs. Different values never pair, so add this up over all values.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 23 */
  { topic: 'count',
    id: 'count-23',
    title: 'The biggest tally, huge values',
    idea: 'When values go up to a billion, a counting list will not fit in memory. Count in a dict and use count.values().',
    brief: 'A is a non-empty list of whole numbers from 0 to 1,000,000,000. Return how many times the most common value appears. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # dict count, then the biggest tally\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1000000000, 7, 1000000000, 7])', out: '2' },
      { in: 'solution([3, 3, 1, 1, 2])', out: '2' }
    ],
    setup: 'BIG = [(i % 50000) * 20000 + 1 for i in range(100000)]\nBIG2 = BIG + [999980001]\n',
    tests: [
      { call: 'solution([1000000000, 7, 1000000000, 7])', expect: '2' },
      { call: 'solution([3, 3, 1, 1, 2])', expect: '2', name: 'two tied' },
      { call: 'solution([5])', expect: '1', name: 'one element' },
      { call: 'solution([2, 1, 2])', expect: '2', name: 'clear winner' },
      { call: 'solution([1000000000])', expect: '1', name: 'largest allowed value' },
      { call: 'solution([0, 0, 9])', expect: '2', name: 'zero can win' },
      { call: 'solution(BIG)', expect: '2', name: 'big input, all tied', hidden: true },
      { call: 'solution(BIG2)', expect: '3', name: 'big input, huge winner', hidden: true }
    ],
    hint: 'Count with a dict, then take max(count.values()).',
    solution: 'def solution(A):\n    count = {}\n    for v in A:\n        count[v] = count.get(v, 0) + 1\n    return max(count.values())\n',
    walk: 'A counting list sized by the largest value would need a billion slots. A dict only stores the values that occur, at most 100,000 here. count.values() is all the tallies, and max picks the biggest.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 24 */
  { topic: 'count',
    id: 'count-24',
    title: 'Most frequent value, huge values',
    idea: 'Pick the best key by hand. A key replaces best when its tally is bigger, or equal and the key is smaller.',
    brief: 'A is a non-empty list of whole numbers from 0 to 1,000,000,000. Return the value that appears most often; if several tie, return the smallest. A has up to 100,000 numbers.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # dict count, then choose: more often wins; on a tie the smaller value wins\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1000000000, 7, 1000000000, 7])', out: '7' },
      { in: 'solution([3, 3, 1, 1, 2])', out: '1' }
    ],
    setup: 'BIG = [(i % 50000) * 20000 + 1 for i in range(100000)]\nBIG2 = BIG + [999980001]\n',
    tests: [
      { call: 'solution([1000000000, 7, 1000000000, 7])', expect: '7' },
      { call: 'solution([3, 3, 1, 1, 2])', expect: '1', name: 'tie, smallest wins' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([2, 1, 2])', expect: '2', name: 'clear winner' },
      { call: 'solution([1000000000])', expect: '1000000000', name: 'largest allowed value' },
      { call: 'solution([0, 0, 9])', expect: '0', name: 'zero can win' },
      { call: 'solution(BIG)', expect: '1', name: 'big input, all tied', hidden: true },
      { call: 'solution(BIG2)', expect: '999980001', name: 'big input, huge winner', hidden: true }
    ],
    hint: 'Keep best; replace it when count[v] is bigger, or equal with v smaller.',
    solution: 'def solution(A):\n    count = {}\n    for v in A:\n        count[v] = count.get(v, 0) + 1\n    best = None\n    for v in count:\n        if best is None or count[v] > count[best] or (count[v] == count[best] and v < best):\n            best = v\n    return best\n',
    walk: 'Count with a dict as before. Then walk through the keys and keep the best one so far: a key replaces best if its tally is higher, or if the tally is equal and the key is smaller. Starting best at None and accepting the first key handles the start.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 25 */
  { topic: 'count',
    id: 'count-25',
    title: 'Answering many count queries',
    idea: 'Count once, then answer each question with one lookup. Precompute, then query in O(1).',
    brief: 'N is a number, A is a list of values from 0 to N, and Q is a list of queries. For each query q return how many times q appears in A, as a list in query order. A and Q may be empty; N, len(A) and len(Q) are up to 100,000.',
    fn: 'solution',
    sig: 'def solution(N, A, Q)',
    starter: 'def solution(N, A, Q):\n    # build the counting list once, then look up each query\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(3, [0, 1, 1, 3], [1, 2, 3, 0])', out: '[2, 0, 1, 1]' }
    ],
    setup: 'from collections import Counter\nBIGN = 100000\nBIG = [(i * 7) % (BIGN + 1) for i in range(100000)]\nBIGQ = list(range(100000))\n_c = Counter(BIG)\nBIGEXP = [_c[q] for q in BIGQ]\nBIGQ0 = [0] * 100000\n',
    tests: [
      { call: 'solution(3, [0, 1, 1, 3], [1, 2, 3, 0])', expect: '[2, 0, 1, 1]' },
      { call: 'solution(2, [], [0, 1, 2])', expect: '[0, 0, 0]', name: 'empty A' },
      { call: 'solution(1, [1, 1], [])', expect: '[]', name: 'no queries' },
      { call: 'solution(0, [0, 0, 0], [0])', expect: '[3]', name: 'N = 0' },
      { call: 'solution(2, [2], [2, 2, 2])', expect: '[1, 1, 1]', name: 'same query repeated' },
      { call: 'solution(BIGN, BIG, BIGQ)', expect: 'BIGEXP', name: 'big input', hidden: true },
      { call: 'solution(BIGN, BIG, BIGQ0)', expect: '[_c[0]] * 100000', name: 'big input, one query repeated', hidden: true }
    ],
    hint: 'count = [0] * (N + 1) filled once; then return [count[q] for q in Q].',
    solution: 'def solution(N, A, Q):\n    count = [0] * (N + 1)\n    for v in A:\n        count[v] += 1\n    return [count[q] for q in Q]\n',
    walk: 'The counting list answers "how many times does q appear?" in one lookup, count[q]. Build it once, O(N), and each query then costs O(1), so the total is O(N + Q) instead of O(N * Q). Calling A.count(q) for every query would be 10,000,000,000 steps.',
    complexity: 'O(N + Q)' }

  );
})();
