/* Codility trainer — topic "lead": Leader & max slice.
   Ladder: count -> more than half -> dict counts -> most common -> ties
   -> leader with a dict -> candidate trick -> check the candidate -> Dominator
   -> running count -> left part leader -> both parts -> EquiLeader
   -> min so far -> best profit -> MaxProfit -> best slice ending here
   -> MaxSliceSum -> slice positions -> length at least 2 -> slice may be empty
   -> left array -> right array -> MaxDoubleSliceSum
   -> window minimum with a deque -> best slice of length at most K. */
(function () {
  window.CODILITY = window.CODILITY || [];
  window.CODILITY.push(

  { topic: 'lead',
    id: 'lead-01',
    title: 'Count how often X appears',
    idea: 'Walk through the list once. Add 1 to a counter each time you see X.',
    brief: 'You get a list A and a value X. Return how many times X appears in A. A can be empty. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3], 3)', out: '5' },
      { in: 'solution([1, 2], 7)', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3], 3)', expect: '5' },
      { call: 'solution([1, 2], 7)', expect: '0', name: 'not there' },
      { call: 'solution([7], 7)', expect: '1', name: 'one element' },
      { call: 'solution([], 7)', expect: '0', name: 'empty', hidden: true },
      { call: 'solution([-1, -1, 0], -1)', expect: '2', name: 'negative values' },
      { call: 'solution(BIG, 1)', expect: '33333', name: 'big input', hidden: true }
    ],
    setup: 'BIG = [i % 3 for i in range(100000)]\n',
    hint: 'Start a counter at 0 and add 1 inside the loop when the element equals X.',
    solution: 'def solution(A, X):\n    count = 0\n    for v in A:\n        if v == X:\n            count += 1\n    return count\n',
    walk: 'The loop looks at every element once. When the element equals X we add one to the counter. At the end the counter is the answer.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-02',
    title: 'More than half the time?',
    idea: 'Compare the count with half the length. "More than half" means count > len(A) // 2.',
    brief: 'You get a list A and a value X. Return True if X appears more than half the time, otherwise False. An empty list gives False. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # count X as in the last lesson, then compare\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3], 3)', out: 'True' },
      { in: 'solution([1, 2], 1)', out: 'False' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3], 3)', expect: 'True' },
      { call: 'solution([1, 2], 1)', expect: 'False', name: 'exactly half is not enough' },
      { call: 'solution([1, 1, 2], 1)', expect: 'True', name: '2 of 3' },
      { call: 'solution([5], 5)', expect: 'True', name: 'one element' },
      { call: 'solution([], 5)', expect: 'False', name: 'empty', hidden: true },
      { call: 'solution(BIG_YES, 5)', expect: 'True', name: 'big input', hidden: true },
      { call: 'solution(BIG_NO, 5)', expect: 'False', name: 'big input, exactly half', hidden: true }
    ],
    setup: 'BIG_YES = [5] * 50001 + [6] * 49999\nBIG_NO = [5] * 50000 + [6] * 50000\n',
    hint: 'Count X as before, then return count > len(A) // 2.',
    solution: 'def solution(A, X):\n    count = 0\n    for v in A:\n        if v == X:\n            count += 1\n    return count > len(A) // 2\n',
    walk: 'len(A) // 2 is half the length, rounded down. With 8 elements it is 4, so the count must be at least 5. Exactly half is not enough.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-03',
    title: 'Count every value at once',
    idea: 'Use a dict as a counter. counts.get(v, 0) gives 0 the first time you see v.',
    brief: 'You get a list A. Return a dict that maps each value to how many times it appears. An empty list gives an empty dict. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 1])', out: '{1: 2, 2: 1}' },
      { in: 'solution([])', out: '{}' }
    ],
    tests: [
      { call: 'solution([1, 2, 1])', expect: '{1: 2, 2: 1}' },
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', expect: '{3: 5, 4: 1, 2: 1, -1: 1}', name: 'several values' },
      { call: 'solution([7])', expect: '{7: 1}', name: 'one element' },
      { call: 'solution([])', expect: '{}', name: 'empty', hidden: true },
      { call: 'solution([2, 2, 2])', expect: '{2: 3}', name: 'all the same' },
      { call: 'solution(BIG)', expect: 'BIG_COUNTS', name: 'big input', hidden: true }
    ],
    setup: 'import collections\nBIG = [i % 100 for i in range(100000)]\nBIG_COUNTS = dict(collections.Counter(BIG))\n',
    hint: 'Inside the loop write counts[v] = counts.get(v, 0) + 1.',
    solution: 'def solution(A):\n    counts = {}\n    for v in A:\n        counts[v] = counts.get(v, 0) + 1\n    return counts\n',
    walk: 'A dict keeps one counter per value. counts.get(v, 0) reads the current count, or 0 if v is new. One pass over A fills every counter.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-04',
    title: 'The most common value',
    idea: 'Loop over the (value, count) pairs in the dict. Keep the pair with the biggest count.',
    brief: 'You get a non-empty list A. One value appears more often than any other. Return that value. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # build the dict of counts first\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3])', out: '2' },
      { in: 'solution([-4, 9, -4])', out: '-4' }
    ],
    tests: [
      { call: 'solution([1, 2, 2, 3])', expect: '2' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([2, 1, 2, 3, 2])', expect: '2', name: 'spread out' },
      { call: 'solution([1, 1, 2])', expect: '1', name: 'winner first' },
      { call: 'solution([-4, 9, -4])', expect: '-4', name: 'negative value' },
      { call: 'solution([7, 7, 7])', expect: '7', name: 'all the same', hidden: true },
      { call: 'solution(BIG)', expect: '42', name: 'big input', hidden: true }
    ],
    setup: 'BIG = [i % 100 for i in range(100000)] + [42]\n',
    hint: 'Keep best_value and best_count, and replace both when a count is bigger.',
    solution: 'def solution(A):\n    counts = {}\n    for v in A:\n        counts[v] = counts.get(v, 0) + 1\n    best_value = None\n    best_count = 0\n    for v, c in counts.items():\n        if c > best_count:\n            best_value = v\n            best_count = c\n    return best_value\n',
    walk: 'First build the counts as before. Then one more loop over counts.items() finds the pair with the largest count. Two passes over the data is still O(N).',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-05',
    title: 'Ties go to the smaller value',
    idea: 'When two values have the same count, keep the smaller value. Add that case to the compare.',
    brief: 'You get a non-empty list A. Return the value that appears most often. If two values tie, return the smaller one. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # last lesson plus one more case in the if\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 2, 3])', out: '2' },
      { in: 'solution([1, 2])', out: '1' }
    ],
    tests: [
      { call: 'solution([1, 2, 2, 3])', expect: '2' },
      { call: 'solution([1, 2])', expect: '1', name: 'tie, smaller wins' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([3, 3, 1, 1, 2])', expect: '1', name: 'tie not in first place' },
      { call: 'solution([-4, 9, -4])', expect: '-4', name: 'negative value' },
      { call: 'solution(BIG)', expect: '42', name: 'big input', hidden: true },
      { call: 'solution(BIG_TIE)', expect: '0', name: 'big input, all tied', hidden: true }
    ],
    setup: 'BIG = [i % 100 for i in range(100000)] + [42]\nBIG_TIE = [i % 100 for i in range(100000)]\n',
    hint: 'Replace when the count is bigger, or equal with a smaller value.',
    solution: 'def solution(A):\n    counts = {}\n    for v in A:\n        counts[v] = counts.get(v, 0) + 1\n    best_value = None\n    best_count = 0\n    for v, c in counts.items():\n        if c > best_count or (c == best_count and v < best_value):\n            best_value = v\n            best_count = c\n    return best_value\n',
    walk: 'The compare now has two parts. A bigger count always wins. An equal count wins only when the value is smaller.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-06',
    title: 'The leader, using the dict',
    idea: 'A leader is a value that appears more than len(A) // 2 times. At most one value can do that.',
    brief: 'You get a list A. Return the leader: the value that appears more than len(A) // 2 times. If there is no leader, return -1. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # count with a dict, then test count > len(A) // 2\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', out: '3' },
      { in: 'solution([1, 2])', out: '-1' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', expect: '3' },
      { call: 'solution([1, 2])', expect: '-1', name: 'no leader' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([])', expect: '-1', name: 'empty', hidden: true },
      { call: 'solution([2, 2, 1, 1])', expect: '-1', name: 'exactly half' },
      { call: 'solution([-2, -2, 5])', expect: '-2', name: 'leader is negative', hidden: true },
      { call: 'solution(BIG_YES)', expect: '7', name: 'big input', hidden: true },
      { call: 'solution(BIG_NO)', expect: '-1', name: 'big input, no leader', hidden: true }
    ],
    setup: 'BIG_YES = [7 if i % 3 else i for i in range(100000)]\nBIG_NO = list(range(100000))\n',
    hint: 'Loop over the counts and return the first value whose count is more than len(A) // 2, else -1.',
    solution: 'def solution(A):\n    counts = {}\n    for v in A:\n        counts[v] = counts.get(v, 0) + 1\n    for v, c in counts.items():\n        if c > len(A) // 2:\n            return v\n    return -1\n',
    walk: 'Two values cannot both appear more than half the time. So the first value that passes the bar is the only answer. If none passes, return -1.',
    complexity: 'O(N) time, O(N) memory' },

  { topic: 'lead',
    id: 'lead-07',
    title: 'The candidate trick',
    idea: 'Find a leader candidate with two variables, candidate and size. Same value: size + 1; different: size - 1; size 0: new candidate.',
    brief: 'You get a list A that has a leader. Return the leader using only a candidate and a size, no dict. If A is empty return -1. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # candidate = -1, size = 0, then one loop\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', out: '3' },
      { in: 'solution([2, 2, 1])', out: '2' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', expect: '3' },
      { call: 'solution([2, 2, 1])', expect: '2', name: 'leader first' },
      { call: 'solution([1, 2, 1, 2, 1])', expect: '1', name: 'alternating' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([])', expect: '-1', name: 'empty', hidden: true },
      { call: 'solution([5, 6, 7, 5, 5])', expect: '5', name: 'candidate changes twice' },
      { call: 'solution(BIG)', expect: '7', name: 'big input', hidden: true },
      { call: 'solution(BIG_MIX)', expect: '7', name: 'big input, alternating', hidden: true }
    ],
    setup: 'BIG = [7 if i % 3 else i for i in range(100000)]\nBIG_MIX = [1, 7] * 33333 + [7]\n',
    hint: 'Three cases in the loop: size == 0 (take v, size = 1), v == candidate (size += 1), else (size -= 1).',
    solution: 'def solution(A):\n    candidate = -1\n    size = 0\n    for v in A:\n        if size == 0:\n            candidate = v\n            size = 1\n        elif v == candidate:\n            size += 1\n        else:\n            size -= 1\n    return candidate\n',
    walk: 'Each different value cancels one copy of the candidate. The leader has more copies than all other values together, so it can never be fully cancelled. If A has no leader the result is only a guess; the next lesson fixes that.',
    complexity: 'O(N) time, O(1) memory' },

  { topic: 'lead',
    id: 'lead-08',
    title: 'Check the candidate',
    idea: 'After the trick, count the candidate for real. Return it only if the count is more than len(A) // 2.',
    brief: 'You get a list A. Return its leader, or -1 if there is none. Use the candidate trick, then check the candidate with a real count. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # 1. find the candidate  2. count it  3. compare with len(A) // 2\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', out: '3' },
      { in: 'solution([1, 2, 3])', out: '-1' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3])', expect: '3' },
      { call: 'solution([1, 2, 3])', expect: '-1', name: 'no leader' },
      { call: 'solution([1, 2])', expect: '-1', name: 'exactly half' },
      { call: 'solution([2, 2, 1, 1])', expect: '-1', name: 'candidate is wrong' },
      { call: 'solution([1])', expect: '1', name: 'one element' },
      { call: 'solution([])', expect: '-1', name: 'empty', hidden: true },
      { call: 'solution(BIG)', expect: '7', name: 'big input', hidden: true },
      { call: 'solution(BIG_NO)', expect: '-1', name: 'big input, no leader', hidden: true },
      { call: 'solution(BIG_HALF)', expect: '-1', name: 'big input, exactly half', hidden: true }
    ],
    setup: 'BIG = [7 if i % 3 else i for i in range(100000)]\nBIG_NO = list(range(100000))\nBIG_HALF = [1, 2] * 50000\n',
    hint: 'After the loop, compare A.count(candidate) with len(A) // 2.',
    solution: 'def solution(A):\n    candidate = -1\n    size = 0\n    for v in A:\n        if size == 0:\n            candidate = v\n            size = 1\n        elif v == candidate:\n            size += 1\n        else:\n            size -= 1\n    if A.count(candidate) > len(A) // 2:\n        return candidate\n    return -1\n',
    walk: 'If a leader exists, the trick finds it, and the count confirms it. If no leader exists, the candidate fails the count and we return -1. Two passes and two variables: this is the full leader algorithm.',
    complexity: 'O(N) time, O(1) memory' },

  { topic: 'lead',
    id: 'lead-09',
    title: 'Dominator (Codility)',
    idea: 'Return a position of the leader, not its value. After the check, A.index(candidate) is one valid position.',
    brief: 'Codility task Dominator. The dominator is the value that appears in more than half of A. Return the index of any element that holds it, or -1 if there is none. N is from 0 to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # find and check the candidate, then return a position of it\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 4, 3, 2, 3, -1, 3, 3]) in {0, 2, 4, 6, 7}', out: 'True' },
      { in: 'solution([1, 2])', out: '-1' }
    ],
    tests: [
      { call: 'solution([3, 4, 3, 2, 3, -1, 3, 3]) in {0, 2, 4, 6, 7}', expect: 'True', name: 'any index of 3' },
      { call: 'solution([])', expect: '-1', name: 'empty' },
      { call: 'solution([1])', expect: '0', name: 'one element' },
      { call: 'solution([1, 2])', expect: '-1', name: 'no dominator' },
      { call: 'solution([2, 1, 1]) in {1, 2}', expect: 'True', name: 'dominator at the end' },
      { call: 'solution([2147483647, -2147483648, 2147483647]) in {0, 2}', expect: 'True', name: 'extreme values', hidden: true },
      { call: 'solution(BIG) in BIG_IDX', expect: 'True', name: 'big input', hidden: true },
      { call: 'solution(BIG_NO)', expect: '-1', name: 'big input, no dominator', hidden: true }
    ],
    setup: 'BIG = [7 if i % 3 else i for i in range(100000)]\nBIG_IDX = set(i for i, v in enumerate(BIG) if v == 7)\nBIG_NO = list(range(100000))\n',
    hint: 'Once the candidate passes the count, return A.index(candidate).',
    solution: 'def solution(A):\n    candidate = -1\n    size = 0\n    for v in A:\n        if size == 0:\n            candidate = v\n            size = 1\n        elif v == candidate:\n            size += 1\n        else:\n            size -= 1\n    if A.count(candidate) > len(A) // 2:\n        return A.index(candidate)\n    return -1\n',
    walk: 'This is the last lesson with a different last line. A.index(candidate) gives the first position of the dominator, and any position is accepted. An empty list gives -1, because a count of 0 is not more than 0.',
    complexity: 'O(N) time, O(1) memory' },

  { topic: 'lead',
    id: 'lead-10',
    title: 'Count L so far',
    idea: 'Keep a running count. After each element, append how many copies of L you have seen so far.',
    brief: 'You get a list A and a value L. Return a list where position i holds how many times L appears in A[0] to A[i]. The result has the same length as A. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, L)',
    starter: 'def solution(A, L):\n    # keep a counter and append it after each element\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 3, 4, 4, 4, 2], 4)', out: '[1, 1, 2, 3, 4, 4]' }
    ],
    tests: [
      { call: 'solution([4, 3, 4, 4, 4, 2], 4)', expect: '[1, 1, 2, 3, 4, 4]' },
      { call: 'solution([4], 4)', expect: '[1]', name: 'one element' },
      { call: 'solution([1, 2], 4)', expect: '[0, 0]', name: 'L never appears' },
      { call: 'solution([], 4)', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([4, 4, 4], 4)', expect: '[1, 2, 3]', name: 'all L' },
      { call: 'solution(BIG, 4)', expect: 'BIG_PREFIX', name: 'big input', hidden: true }
    ],
    setup: 'import itertools\nBIG = [4 if i % 3 else i for i in range(100000)]\nBIG_PREFIX = list(itertools.accumulate(1 if v == 4 else 0 for v in BIG))\n',
    hint: 'Add 1 to seen when v == L, then append seen on every step.',
    solution: 'def solution(A, L):\n    out = []\n    seen = 0\n    for v in A:\n        if v == L:\n            seen += 1\n        out.append(seen)\n    return out\n',
    walk: 'The counter seen grows only when the element is L. We record it after every element. So out[i] is the number of copies of L in the left part, up to i.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-11',
    title: 'Splits where the left part has leader L',
    idea: 'Cut after position S. The left part has S + 1 elements, so L leads it when left > (S + 1) // 2.',
    brief: 'You get a list A and a value L. For each split S from 0 to N - 2, the left part is A[0] to A[S]. Return how many splits have L as the leader of the left part. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, L)',
    starter: 'def solution(A, L):\n    # running count of L, then test each split\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 3, 4, 4, 4, 2], 4)', out: '4' },
      { in: 'solution([2, 1, 1], 1)', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 3, 4, 4, 4, 2], 4)', expect: '4' },
      { call: 'solution([2, 1, 1], 1)', expect: '0', name: 'L comes too late' },
      { call: 'solution([4, 4], 4)', expect: '1', name: 'two equal' },
      { call: 'solution([1], 1)', expect: '0', name: 'one element, no split' },
      { call: 'solution([1, 2, 1, 2], 1)', expect: '2', name: 'alternating' },
      { call: 'solution([1, 1, 1, 1, 1, 1], 1)', expect: '5', name: 'all the same' },
      { call: 'solution(BIG, 4)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_SAME, 1)', expect: '99999', name: 'big input, all the same', hidden: true }
    ],
    setup: 'def _leftlead(A, L):\n    out = 0\n    seen = 0\n    for S in range(len(A) - 1):\n        if A[S] == L:\n            seen += 1\n        if seen > (S + 1) // 2:\n            out += 1\n    return out\nBIG = [4 if i % 3 else i for i in range(100000)]\nBIG_EXP = _leftlead(BIG, 4)\nBIG_SAME = [1] * 100000\n',
    hint: 'Keep the running count, and for each S below N - 1 add 1 to the answer when left > (S + 1) // 2.',
    solution: 'def solution(A, L):\n    N = len(A)\n    out = 0\n    left = 0\n    for S in range(N - 1):\n        if A[S] == L:\n            left += 1\n        if left > (S + 1) // 2:\n            out += 1\n    return out\n',
    walk: 'The left part at split S holds S + 1 elements. The running count from the last lesson says how many of them are L. We apply the strict more-than-half test at each split.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-12',
    title: 'Leader on both sides of the split',
    idea: 'The right part holds total - left copies of L. Test the right part too: right > (N - S - 1) // 2.',
    brief: 'You get a list A and a value L. For each split S from 0 to N - 2, the right part is A[S + 1] to A[N - 1]. Return how many splits have L as the leader of both parts. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, L)',
    starter: 'def solution(A, L):\n    # total = count of L; at each split right = total - left\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 3, 4, 4, 4, 2], 4)', out: '2' },
      { in: 'solution([1, 2, 1, 2], 1)', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 3, 4, 4, 4, 2], 4)', expect: '2' },
      { call: 'solution([1, 2, 1, 2], 1)', expect: '0', name: 'exactly half on one side' },
      { call: 'solution([4, 4], 4)', expect: '1', name: 'two equal' },
      { call: 'solution([1], 1)', expect: '0', name: 'one element, no split' },
      { call: 'solution([1, 1, 1, 1, 1, 1], 1)', expect: '5', name: 'all the same' },
      { call: 'solution([1, 2, 1, 1, 2, 1], 1)', expect: '3', name: 'several splits' },
      { call: 'solution(BIG, 4)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_SAME, 1)', expect: '99999', name: 'big input, all the same', hidden: true }
    ],
    setup: 'def _bothlead(A, L):\n    N = len(A)\n    total = A.count(L)\n    out = 0\n    left = 0\n    for S in range(N - 1):\n        if A[S] == L:\n            left += 1\n        right = total - left\n        if left > (S + 1) // 2 and right > (N - S - 1) // 2:\n            out += 1\n    return out\nBIG = [4 if i % 3 else i for i in range(100000)]\nBIG_EXP = _bothlead(BIG, 4)\nBIG_SAME = [1] * 100000\n',
    hint: 'Count L once to get total; at each split the right count is total - left.',
    solution: 'def solution(A, L):\n    N = len(A)\n    total = A.count(L)\n    out = 0\n    left = 0\n    for S in range(N - 1):\n        if A[S] == L:\n            left += 1\n        right = total - left\n        if left > (S + 1) // 2 and right > (N - S - 1) // 2:\n            out += 1\n    return out\n',
    walk: 'We do not need a second running count for the right part. The copies of L that are not on the left are on the right, so right = total - left. A split counts when both parts pass the strict test.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-13',
    title: 'EquiLeader (Codility)',
    idea: 'Both parts can only share the leader of the whole list. Find it first; if there is none, the answer is 0.',
    brief: 'Codility task EquiLeader. An equi leader is a split S where A[0] to A[S] and A[S + 1] to A[N - 1] have the same leader. Return the number of equi leaders. N is from 1 to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # 1. leader of the whole list (or return 0)\n    # 2. count the splits as in the last lesson\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 3, 4, 4, 4, 2])', out: '2' },
      { in: 'solution([1, 2])', out: '0' }
    ],
    tests: [
      { call: 'solution([4, 3, 4, 4, 4, 2])', expect: '2' },
      { call: 'solution([1, 2])', expect: '0', name: 'no leader' },
      { call: 'solution([4, 4])', expect: '1', name: 'two equal' },
      { call: 'solution([1])', expect: '0', name: 'one element' },
      { call: 'solution([1, 2, 1, 2])', expect: '0', name: 'exactly half' },
      { call: 'solution([1, 1, 1, 1, 1, 1])', expect: '5', name: 'all the same' },
      { call: 'solution([1, 2, 1, 1, 2, 1])', expect: '3', name: 'several splits' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_SAME)', expect: '99999', name: 'big input, all the same', hidden: true }
    ],
    setup: 'def _equi(A):\n    N = len(A)\n    counts = {}\n    for v in A:\n        counts[v] = counts.get(v, 0) + 1\n    leader = None\n    for v, c in counts.items():\n        if c > N // 2:\n            leader = v\n    if leader is None:\n        return 0\n    total = counts[leader]\n    out = 0\n    left = 0\n    for S in range(N):\n        if A[S] == leader:\n            left += 1\n        if left * 2 > S + 1 and (total - left) * 2 > N - S - 1:\n            out += 1\n    return out\nBIG = [4 if i % 3 else i for i in range(100000)]\nBIG_EXP = _equi(BIG)\nBIG_SAME = [1] * 100000\n',
    hint: 'Find and check the leader as in Dominator, return 0 if there is none, then count the splits as in the last lesson.',
    solution: 'def solution(A):\n    N = len(A)\n    candidate = -1\n    size = 0\n    for v in A:\n        if size == 0:\n            candidate = v\n            size = 1\n        elif v == candidate:\n            size += 1\n        else:\n            size -= 1\n    total = A.count(candidate)\n    if total <= N // 2:\n        return 0\n    equi = 0\n    left = 0\n    for S in range(N - 1):\n        if A[S] == candidate:\n            left += 1\n        right = total - left\n        if left > (S + 1) // 2 and right > (N - S - 1) // 2:\n            equi += 1\n    return equi\n',
    walk: 'If both parts have the same leader, that value has more than half of each part, so more than half of the whole list. So only the leader of the whole list can work. Find it with the candidate trick, then count the splits.',
    complexity: 'O(N) time, O(1) memory' },

  { topic: 'lead',
    id: 'lead-14',
    title: 'Minimum so far',
    idea: 'Keep the smallest value seen so far. Update it at every step and record it.',
    brief: 'You get a list A. Return a list where position i holds the smallest value in A[0] to A[i]. The result has the same length as A. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([5, 3, 4, 1, 2])', out: '[5, 3, 3, 1, 1]' }
    ],
    tests: [
      { call: 'solution([5, 3, 4, 1, 2])', expect: '[5, 3, 3, 1, 1]' },
      { call: 'solution([7])', expect: '[7]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([1, 2, 3])', expect: '[1, 1, 1]', name: 'rising' },
      { call: 'solution([3, 2, 1])', expect: '[3, 2, 1]', name: 'falling' },
      { call: 'solution([-1, 0, -2])', expect: '[-1, -1, -2]', name: 'negative values' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'import itertools\nBIG = [(i * 7919) % 100003 for i in range(100000)]\nBIG_EXP = list(itertools.accumulate(BIG, min))\n',
    hint: 'Start min_so_far at A[0] and use min_so_far = min(min_so_far, v) on every element.',
    solution: 'def solution(A):\n    out = []\n    min_so_far = None\n    for v in A:\n        if min_so_far is None or v < min_so_far:\n            min_so_far = v\n        out.append(min_so_far)\n    return out\n',
    walk: 'min_so_far only ever goes down. After each element we append the current minimum. So out[i] is the smallest value up to and including i.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-15',
    title: 'Best profit with min so far',
    idea: 'Selling on day i after buying on the cheapest earlier day gives A[i] - min_so_far. Keep the biggest of these.',
    brief: 'A holds a share price for each day, with at least 2 days. Buy on one day and sell on a later day. Return the best possible A[sell] - A[buy]; it may be negative. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # min_so_far is the cheapest EARLIER day\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([23171, 21011, 21123, 21366, 21013, 21367])', out: '356' },
      { in: 'solution([5, 4, 3])', out: '-1' }
    ],
    tests: [
      { call: 'solution([23171, 21011, 21123, 21366, 21013, 21367])', expect: '356' },
      { call: 'solution([5, 4, 3])', expect: '-1', name: 'prices only fall' },
      { call: 'solution([1, 2])', expect: '1', name: 'two days' },
      { call: 'solution([3, 3])', expect: '0', name: 'no change' },
      { call: 'solution([8, 1, 9])', expect: '8', name: 'buy after a drop' },
      { call: 'solution([9, 1, 5, 0, 2])', expect: '4', name: 'minimum moves after the best sale' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_DOWN)', expect: '-1', name: 'big input, falling', hidden: true }
    ],
    setup: 'def _profit(A):\n    m = A[0]\n    best = A[1] - A[0]\n    for v in A[1:]:\n        best = max(best, v - m)\n        m = min(m, v)\n    return best\nBIG = [(i * 7919) % 200001 for i in range(100000)]\nBIG_EXP = _profit(BIG)\nBIG_DOWN = list(range(100000, 0, -1))\n',
    hint: 'For each day from index 1 on, first compare A[i] - min_so_far with best, then update min_so_far.',
    solution: 'def solution(A):\n    min_so_far = A[0]\n    best = A[1] - A[0]\n    for i in range(1, len(A)):\n        best = max(best, A[i] - min_so_far)\n        min_so_far = min(min_so_far, A[i])\n    return best\n',
    walk: 'To sell on day i for the most money, buy on the cheapest day before i. min_so_far is exactly that price. Compute the profit first and update min_so_far after, so you never buy and sell on the same day.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-16',
    title: 'MaxProfit (Codility)',
    idea: 'Never lose money. Start best at 0, so a losing trade is never chosen.',
    brief: 'Codility task MaxProfit. A[i] is the price of a share on day i. Return the biggest profit from one buy and one later sell, or 0 if no profit is possible. N is from 0 to 400,000 and prices are from 0 to 200,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # like the last lesson, but best starts at 0\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([23171, 21011, 21123, 21366, 21013, 21367])', out: '356' },
      { in: 'solution([5, 4, 3])', out: '0' }
    ],
    tests: [
      { call: 'solution([23171, 21011, 21123, 21366, 21013, 21367])', expect: '356' },
      { call: 'solution([5, 4, 3])', expect: '0', name: 'prices only fall' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([1])', expect: '0', name: 'one day' },
      { call: 'solution([0, 200000])', expect: '200000', name: 'extreme prices' },
      { call: 'solution([3, 3, 3])', expect: '0', name: 'flat' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_DOWN)', expect: '0', name: 'big input, falling', hidden: true }
    ],
    setup: 'def _profit(A):\n    m = A[0] if A else 0\n    best = 0\n    for v in A:\n        best = max(best, v - m)\n        m = min(m, v)\n    return best\nBIG = [(i * 7919) % 200001 for i in range(400000)]\nBIG_EXP = _profit(BIG)\nBIG_DOWN = list(range(400000, 0, -1))\n',
    hint: 'Set best = 0 before the loop, then the usual two lines per day.',
    solution: 'def solution(A):\n    best = 0\n    min_so_far = A[0] if A else 0\n    for price in A:\n        best = max(best, price - min_so_far)\n        min_so_far = min(min_so_far, price)\n    return best\n',
    walk: 'Starting best at 0 means a losing trade is never chosen. With no days or one day the loop finds nothing better than 0. No special case is needed.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-17',
    title: 'Best slice ending exactly here',
    idea: 'The best slice ending at i is A[i] alone, or A[i] added to the best slice ending at i - 1.',
    brief: 'You get a list A. A slice is a run of one or more neighbouring elements. For every position i, return the largest sum of a slice that ends exactly at i, as a list. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # ending_here = max(A[i], ending_here + A[i])\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0])', out: '[3, 5, -1, 4, 4]' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0])', expect: '[3, 5, -1, 4, 4]' },
      { call: 'solution([-10])', expect: '[-10]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([-2, -3, -1])', expect: '[-2, -3, -1]', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '[1, 3, 6]', name: 'all positive' },
      { call: 'solution([2, -5, 3])', expect: '[2, -3, 3]', name: 'restart after a drop' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'import itertools\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = list(itertools.accumulate(BIG, lambda e, v: max(v, e + v)))\n',
    hint: 'Start with ending_here = 0; at each element set ending_here = max(v, ending_here + v) and append it.',
    solution: 'def solution(A):\n    out = []\n    ending_here = 0\n    for v in A:\n        ending_here = max(v, ending_here + v)\n        out.append(ending_here)\n    return out\n',
    walk: 'If the best slice ending at i - 1 has a negative sum, adding it only hurts. So max(v, ending_here + v) drops it and starts fresh at v. Starting ending_here at 0 makes the first step give A[0].',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-18',
    title: 'MaxSliceSum (Codility)',
    idea: 'The answer is the largest ending_here value. Keep a running best instead of a list.',
    brief: 'Codility task MaxSliceSum. Return the largest sum of any non-empty slice of A. If all values are negative, the answer is the largest single element. N is from 1 to 1,000,000 and values are from -1,000,000 to 1,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # keep ending_here and best\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0])', out: '5' },
      { in: 'solution([-2, -3, -1])', out: '-1' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0])', expect: '5' },
      { call: 'solution([-10])', expect: '-10', name: 'one element' },
      { call: 'solution([-2, -3, -1])', expect: '-1', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '6', name: 'whole list' },
      { call: 'solution([5, -1, 5])', expect: '9', name: 'worth crossing a dip' },
      { call: 'solution([-1000000, 1000000])', expect: '1000000', name: 'extreme values', hidden: true },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG_NEG)', expect: '-1', name: 'big input, all negative', hidden: true }
    ],
    setup: 'import itertools\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = max(itertools.accumulate(BIG, lambda e, v: max(v, e + v)))\nBIG_NEG = [-(i % 50) - 1 for i in range(100000)]\n',
    hint: 'Start best at A[0], not 0, so an all-negative list still gives the right answer.',
    solution: 'def solution(A):\n    ending_here = A[0]\n    best = A[0]\n    for v in A[1:]:\n        ending_here = max(v, ending_here + v)\n        best = max(best, ending_here)\n    return best\n',
    walk: 'Every slice ends somewhere, so the best slice is the best ending_here over all positions. We keep the running maximum instead of the list. Start best at A[0], because with only negative numbers a 0 start would hide the answer.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-19',
    title: 'Where is the best slice?',
    idea: 'Remember positions as well as sums. Keep run_start, the index where the current run began, and record it when best improves.',
    brief: 'You get a non-empty list A. Return [start, end] of the slice with the largest sum. On a tie, pick the slice that ends first, then the one that starts first. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # start fresh only when ending_here < 0; update best only when strictly better\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0])', out: '[0, 1]' },
      { in: 'solution([-2, -3, -1])', out: '[2, 2]' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0])', expect: '[0, 1]' },
      { call: 'solution([-10])', expect: '[0, 0]', name: 'one element' },
      { call: 'solution([-2, -3, -1])', expect: '[2, 2]', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '[0, 2]', name: 'whole list' },
      { call: 'solution([1, -1, 1])', expect: '[0, 0]', name: 'tie, ends first' },
      { call: 'solution([0, 5])', expect: '[0, 1]', name: 'tie, starts first' },
      { call: 'solution([-1, 4, -2, 4, -9])', expect: '[1, 3]', name: 'crosses a dip' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _where(A):\n    ending = A[0]\n    run_start = 0\n    best = A[0]\n    bs, be = 0, 0\n    for i in range(1, len(A)):\n        if ending < 0:\n            ending = A[i]\n            run_start = i\n        else:\n            ending += A[i]\n        if ending > best:\n            best = ending\n            bs, be = run_start, i\n    return [bs, be]\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _where(BIG)\n',
    hint: 'Write the max as an if: when ending_here < 0 start a new run at i, otherwise extend it.',
    solution: 'def solution(A):\n    ending_here = A[0]\n    run_start = 0\n    best = A[0]\n    best_start, best_end = 0, 0\n    for i in range(1, len(A)):\n        if ending_here < 0:\n            ending_here = A[i]\n            run_start = i\n        else:\n            ending_here += A[i]\n        if ending_here > best:\n            best = ending_here\n            best_start, best_end = run_start, i\n    return [best_start, best_end]\n',
    walk: 'The max from the last lesson hides a choice: extend the run or restart it. Written as an if, we can move run_start when we restart. Restart only when ending_here is below 0, and update best only when strictly larger, to keep the tie rules.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-20',
    title: 'Best slice of length at least 2',
    idea: 'A slice of 2 or more ending at i is A[i] plus a slice ending earlier. Test ending_here + A[i] before updating ending_here.',
    brief: 'You get a list A with at least 2 elements. Return the largest sum of a slice that has at least 2 elements. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # best = max(best, ending_here + A[i]), then update ending_here\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0])', out: '5' },
      { in: 'solution([1, -2, 3])', out: '2' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0])', expect: '5' },
      { call: 'solution([1, -2, 3])', expect: '2', name: 'must cross the dip' },
      { call: 'solution([1, 2])', expect: '3', name: 'two elements' },
      { call: 'solution([-1, -2])', expect: '-3', name: 'both negative' },
      { call: 'solution([5, -10, 5])', expect: '0', name: 'whole list beats a pair' },
      { call: 'solution([4, -1, -1, 4])', expect: '6', name: 'crosses two dips' },
      { call: 'solution([10, -1, 10, -20, 1, 1])', expect: '19', name: 'ignore a lone peak' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _atleast2(A):\n    P = [0]\n    for v in A:\n        P.append(P[-1] + v)\n    best = None\n    low = P[0]\n    for i in range(2, len(P)):\n        low = min(low, P[i - 2])\n        cand = P[i] - low\n        if best is None or cand > best:\n            best = cand\n    return best\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _atleast2(BIG)\n',
    hint: 'Inside the loop from i = 1, first best = max(best, ending_here + A[i]), then update ending_here as usual.',
    solution: 'def solution(A):\n    ending_here = A[0]\n    best = A[0] + A[1]\n    for i in range(1, len(A)):\n        best = max(best, ending_here + A[i])\n        ending_here = max(A[i], ending_here + A[i])\n    return best\n',
    walk: 'ending_here is the best slice of any length ending at i - 1. Adding A[i] forces the slice to reach back at least one step, so it has 2 or more elements. Record that, then update ending_here for the next round.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-21',
    title: 'A slice that may be empty',
    idea: 'An empty slice has sum 0, so the best is never below 0. Use max(0, ending_here + A[i]).',
    brief: 'You get a list A. For each position i, find the largest sum of a slice that ends at i, where the slice may be empty (sum 0). Return these values as a list. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # ending_here = max(0, ending_here + A[i])\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', out: '[3, 5, 11, 10, 14, 19, 18, 20]' },
      { in: 'solution([2, -5, 3])', out: '[2, 0, 3]' }
    ],
    tests: [
      { call: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', expect: '[3, 5, 11, 10, 14, 19, 18, 20]' },
      { call: 'solution([2, -5, 3])', expect: '[2, 0, 3]', name: 'reset after a drop' },
      { call: 'solution([5])', expect: '[5]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([-1, -1, -1])', expect: '[0, 0, 0]', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '[1, 3, 6]', name: 'all positive' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _maybe_empty(A):\n    out = []\n    e = 0\n    for v in A:\n        e = max(0, e + v)\n        out.append(e)\n    return out\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _maybe_empty(BIG)\n',
    hint: 'Start ending_here at 0 and set ending_here = max(0, ending_here + v) at each step.',
    solution: 'def solution(A):\n    out = []\n    ending_here = 0\n    for v in A:\n        ending_here = max(0, ending_here + v)\n        out.append(ending_here)\n    return out\n',
    walk: 'This is lesson 17 with 0 in place of v inside the max. When the running sum turns negative, the empty slice is better, so we reset to 0. The result is never negative.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-22',
    title: 'Left array for the double slice',
    idea: 'Index 0 is never allowed in the slice. So left[0] is 0 and the loop starts at i = 1.',
    brief: 'You get a list A. Return the list left, same length as A, where left[i] is the largest sum of a slice that ends at i, may be empty, and does not use index 0. So left[0] is 0. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # left[0] = 0; left[i] = max(0, left[i - 1] + A[i])\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', out: '[0, 2, 8, 7, 11, 16, 15, 17]' }
    ],
    tests: [
      { call: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', expect: '[0, 2, 8, 7, 11, 16, 15, 17]' },
      { call: 'solution([5])', expect: '[0]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([-1, -1, -1])', expect: '[0, 0, 0]', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '[0, 2, 5]', name: 'index 0 is skipped' },
      { call: 'solution([2, -5, 3])', expect: '[0, 0, 3]', name: 'restart after a drop' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _left(A):\n    out = [0] * len(A)\n    for i in range(1, len(A)):\n        out[i] = max(0, out[i - 1] + A[i])\n    return out\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _left(BIG)\n',
    hint: 'Make a list of zeros of length N and fill positions 1 to N - 1 from left to right.',
    solution: 'def solution(A):\n    N = len(A)\n    left = [0] * N\n    for i in range(1, N):\n        left[i] = max(0, left[i - 1] + A[i])\n    return left\n',
    walk: 'In the double slice task the first part sits between X and Y, so it can never hold A[0]. That is why index 0 is skipped. The rest is the last lesson.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-23',
    title: 'Right array for the double slice',
    idea: 'Do the same from the other end. right[i] is the best slice starting at i, may be empty, not using the last index.',
    brief: 'You get a list A. Return the list right, same length as A, where right[i] is the largest sum of a slice that starts at i, may be empty, and does not use the last index. So right[N - 1] is 0. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # right[N - 1] = 0; right[i] = max(0, right[i + 1] + A[i])\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', out: '[19, 16, 14, 8, 9, 5, 0, 0]' }
    ],
    tests: [
      { call: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', expect: '[19, 16, 14, 8, 9, 5, 0, 0]' },
      { call: 'solution([5])', expect: '[0]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([-1, -1, -1])', expect: '[0, 0, 0]', name: 'all negative' },
      { call: 'solution([1, 2, 3])', expect: '[3, 2, 0]', name: 'last index is skipped' },
      { call: 'solution([3, -5, 2])', expect: '[3, 0, 0]', name: 'restart after a drop' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _right(A):\n    out = [0] * len(A)\n    for i in range(len(A) - 2, -1, -1):\n        out[i] = max(0, out[i + 1] + A[i])\n    return out\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _right(BIG)\n',
    hint: 'Loop i from N - 2 down to 0 with right[i] = max(0, right[i + 1] + A[i]).',
    solution: 'def solution(A):\n    N = len(A)\n    right = [0] * N\n    for i in range(N - 2, -1, -1):\n        right[i] = max(0, right[i + 1] + A[i])\n    return right\n',
    walk: 'It is the mirror of the left array. We fill from the right end, so right[i + 1] is known before right[i]. The last index is skipped because the second part of a double slice ends before Z.',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-24',
    title: 'MaxDoubleSliceSum (Codility)',
    idea: 'Join the two arrays at the gap Y. The answer is the largest left[Y - 1] + right[Y + 1] over the middle positions.',
    brief: 'Codility task MaxDoubleSliceSum. A double slice is three indexes X < Y < Z; its sum is the elements strictly between X and Y plus those strictly between Y and Z. Return the largest double slice sum. N is from 3 to 100,000 and values are from -10,000 to 10,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # left[] and right[] as before, then max over Y of left[Y - 1] + right[Y + 1]\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', out: '17' },
      { in: 'solution([5, 5, 5])', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 2, 6, -1, 4, 5, -1, 2])', expect: '17' },
      { call: 'solution([0, 0, 0])', expect: '0', name: 'zeros' },
      { call: 'solution([-1, -1, -1])', expect: '0', name: 'all negative' },
      { call: 'solution([5, 5, 5])', expect: '0', name: 'N = 3, both parts empty' },
      { call: 'solution([5, 5, 5, 5])', expect: '5', name: 'N = 4' },
      { call: 'solution([1, 2, 3, 4, 5])', expect: '7', name: 'skip one in the middle' },
      { call: 'solution([-1, 10, -1, 10, -1])', expect: '20', name: 'the gap removes a dip' },
      { call: 'solution(BIG)', expect: 'BIG_EXP', name: 'big input', hidden: true }
    ],
    setup: 'def _double(A):\n    N = len(A)\n    left = [0] * N\n    right = [0] * N\n    for i in range(1, N):\n        left[i] = max(0, left[i - 1] + A[i])\n    for i in range(N - 2, -1, -1):\n        right[i] = max(0, right[i + 1] + A[i])\n    best = 0\n    for Y in range(1, N - 1):\n        best = max(best, left[Y - 1] + right[Y + 1])\n    return best\nBIG = [(i * 7919) % 20001 - 10000 for i in range(100000)]\nBIG_EXP = _double(BIG)\n',
    hint: 'Build left and right as in the last two lessons, then loop Y from 1 to N - 2.',
    solution: 'def solution(A):\n    N = len(A)\n    left = [0] * N\n    right = [0] * N\n    for i in range(1, N):\n        left[i] = max(0, left[i - 1] + A[i])\n    for i in range(N - 2, -1, -1):\n        right[i] = max(0, right[i + 1] + A[i])\n    best = 0\n    for Y in range(1, N - 1):\n        best = max(best, left[Y - 1] + right[Y + 1])\n    return best\n',
    walk: 'Fix the gap Y. The first part is the best slice ending at Y - 1, which is left[Y - 1], and the second part is right[Y + 1]. Try every Y and keep the largest total; three passes, all linear.',
    complexity: 'O(N) time, O(N) memory' },

  { topic: 'lead',
    id: 'lead-25',
    title: 'Smallest of the last K values',
    idea: 'A deque is a list you can pop at both ends. Use one to keep the smallest of the last K values.',
    brief: 'You get a list A and a number K >= 1. For each position i, find the smallest value among A[i] and the K - 1 values before it (fewer at the start). Return these as a list. N is up to 100,000 and a double loop is too slow.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # from collections import deque; keep INDEXES in it\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0], 2)', out: '[3, 2, -6, -6, 0]' },
      { in: 'solution([1, 2, 3, 4], 3)', out: '[1, 1, 1, 2]' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0], 2)', expect: '[3, 2, -6, -6, 0]' },
      { call: 'solution([3, 2, -6, 4, 0], 1)', expect: '[3, 2, -6, 4, 0]', name: 'K = 1 is the list itself' },
      { call: 'solution([1, 2, 3, 4], 3)', expect: '[1, 1, 1, 2]', name: 'rising' },
      { call: 'solution([5, 4, 3, 2, 1], 3)', expect: '[5, 4, 3, 2, 1]', name: 'falling' },
      { call: 'solution([7], 1)', expect: '[7]', name: 'one element' },
      { call: 'solution([], 2)', expect: '[]', name: 'empty', hidden: true },
      { call: 'solution([1, 2, 3, 4], 10)', expect: '[1, 1, 1, 1]', name: 'K larger than N' },
      { call: 'solution(BIG, 1000)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG, 100000)', expect: 'BIG_ALL', name: 'big input, K = N', hidden: true }
    ],
    setup: 'from collections import deque\nimport itertools\ndef _winmin(A, K):\n    dq = deque()\n    out = []\n    for i, v in enumerate(A):\n        while dq and A[dq[-1]] >= v:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - K:\n            dq.popleft()\n        out.append(A[dq[0]])\n    return out\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _winmin(BIG, 1000)\nBIG_ALL = list(itertools.accumulate(BIG, min))\n',
    hint: 'Keep indexes in the deque with their values rising from front to back, and drop the front once it is older than i - K + 1.',
    solution: 'from collections import deque\n\ndef solution(A, K):\n    dq = deque()\n    out = []\n    for i, v in enumerate(A):\n        while dq and A[dq[-1]] >= v:\n            dq.pop()\n        dq.append(i)\n        if dq[0] <= i - K:\n            dq.popleft()\n        out.append(A[dq[0]])\n    return out\n',
    walk: 'A value that is bigger than a newer value can never be the minimum again, so we pop it from the back. The front is the oldest useful index, and we drop it when it leaves the window. Each index goes in and out once, so the whole thing is O(N).',
    complexity: 'O(N)' },

  { topic: 'lead',
    id: 'lead-26',
    title: 'Best slice of length at most K',
    idea: 'With prefix sums P, a slice sum is P[e + 1] - P[s]. For each end, subtract the smallest P among the last K starts.',
    brief: 'You get a non-empty list A and a number K >= 1. Return the largest sum of a slice that has at most K elements. N is up to 100,000, K may be as large as N, and a double loop is too slow.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # 1. prefix sums P (P[0] = 0)\n    # 2. for each i from 1 to N: best = max(best, P[i] - min of P[i - K] to P[i - 1])\n    #    keep that min with the deque from the last lesson\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 2, -6, 4, 0], 2)', out: '5' },
      { in: 'solution([1, 2, 3, 4], 2)', out: '7' }
    ],
    tests: [
      { call: 'solution([3, 2, -6, 4, 0], 2)', expect: '5' },
      { call: 'solution([3, 2, -6, 4, 0], 1)', expect: '4', name: 'K = 1 is the largest element' },
      { call: 'solution([-10], 1)', expect: '-10', name: 'one element' },
      { call: 'solution([1, 2, 3, 4], 2)', expect: '7', name: 'last two' },
      { call: 'solution([1, 2, 3, 4], 10)', expect: '10', name: 'K larger than N' },
      { call: 'solution([5, -1, 5], 2)', expect: '5', name: 'the dip does not fit' },
      { call: 'solution([5, -1, 5], 3)', expect: '9', name: 'the dip fits' },
      { call: 'solution([-3, -1, -2], 2)', expect: '-1', name: 'all negative' },
      { call: 'solution(BIG, 1000)', expect: 'BIG_EXP', name: 'big input', hidden: true },
      { call: 'solution(BIG, 100000)', expect: 'BIG_ALL', name: 'big input, K = N', hidden: true }
    ],
    setup: 'from collections import deque\ndef _atmost(A, K):\n    N = len(A)\n    P = [0] * (N + 1)\n    for i in range(N):\n        P[i + 1] = P[i] + A[i]\n    dq = deque([0])\n    best = A[0]\n    for i in range(1, N + 1):\n        while dq[0] < i - K:\n            dq.popleft()\n        best = max(best, P[i] - P[dq[0]])\n        while dq and P[dq[-1]] >= P[i]:\n            dq.pop()\n        dq.append(i)\n    return best\nBIG = [(i * 7919) % 21 - 10 for i in range(100000)]\nBIG_EXP = _atmost(BIG, 1000)\nBIG_ALL = _atmost(BIG, 100000)\n',
    hint: 'Build P with P[0] = 0 and P[i + 1] = P[i] + A[i], then for each i from 1 to N take P[i] minus the smallest P among P[i - K] to P[i - 1], using the deque.',
    solution: 'from collections import deque\n\ndef solution(A, K):\n    N = len(A)\n    P = [0] * (N + 1)\n    for i in range(N):\n        P[i + 1] = P[i] + A[i]\n    dq = deque([0])\n    best = A[0]\n    for i in range(1, N + 1):\n        while dq[0] < i - K:\n            dq.popleft()\n        best = max(best, P[i] - P[dq[0]])\n        while dq and P[dq[-1]] >= P[i]:\n            dq.pop()\n        dq.append(i)\n    return best\n',
    walk: 'P[i] is the sum of the first i elements, so a slice that ends at i - 1 and starts at s has sum P[i] - P[s]. Length at most K means s is at least i - K. The deque from the last lesson gives the smallest P[s] in that window, so every step is cheap.',
    complexity: 'O(N) time, O(N) memory' }

  );
})();
