/* Codility trainer — topic "arr": Arrays & time complexity.
   Ladder: index → slice → join → rotate (CyclicRotation) → XOR (OddOccurrencesInArray)
   → dict counting → arithmetic without loops (FrogJmp, PermMissingElem)
   → running totals (TapeEquilibrium). One new thing per lesson. */
(function () {
  window.CODILITY = window.CODILITY || [];
  window.CODILITY.push(

  { topic: 'arr',
    id: 'arr-01',
    title: 'The first element',
    idea: 'A list is a row of boxes. The first box is A[0], because Python counts from 0.',
    brief: 'A is a list of numbers. It is never empty. Return the first element of A.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '3' },
      { in: 'solution([5])', out: '5' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '3' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([-1, 2])', expect: '-1', name: 'negative' },
      { call: 'solution([0, 0])', expect: '0', name: 'zeros' },
      { call: 'solution(list(range(7, 100007)))', expect: '7', name: 'big input', hidden: true }
    ],
    hint: 'Square brackets with a number inside pick one element: A[number].',
    solution: 'def solution(A):\n    return A[0]\n',
    walk: 'A[0] reads the box at position 0, which is the first one. Reading one box takes the same time however long the list is. Remember: the first element is A[0], not A[1].',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-02',
    title: 'The last element',
    idea: 'A minus sign counts from the end. A[-1] is the last element.',
    brief: 'A is a list of numbers. It is never empty. Return the last element of A.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '6' },
      { in: 'solution([5])', out: '5' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '6' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([1, -2])', expect: '-2', name: 'negative' },
      { call: 'solution([4, 4, 4])', expect: '4', name: 'repeats' },
      { call: 'solution(list(range(100000)))', expect: '99999', name: 'big input', hidden: true }
    ],
    hint: 'A negative position counts from the end, so you do not need len(A).',
    solution: 'def solution(A):\n    return A[-1]\n',
    walk: 'A[-1] is the last box. It is the same as A[len(A) - 1], but shorter. Remember: -1 is the last, -2 is the one before it.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-03',
    title: 'First element, or 0 if empty',
    idea: 'A[0] crashes when A is empty. Check len(A) == 0 first.',
    brief: 'A is a list of numbers. It may be empty. Return the first element of A, or 0 if A is empty.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9])', out: '3' },
      { in: 'solution([])', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 8, 9])', expect: '3' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([7])', expect: '7', name: 'one element' },
      { call: 'solution([0, 5])', expect: '0', name: 'first is zero' },
      { call: 'solution([-4, 1])', expect: '-4', name: 'negative' },
      { call: 'solution(list(range(2, 100002)))', expect: '2', name: 'big input', hidden: true }
    ],
    hint: 'Use an if: when len(A) is 0, return 0; otherwise return A[0].',
    solution: 'def solution(A):\n    if len(A) == 0:\n        return 0\n    return A[0]\n',
    walk: 'Reading a box from an empty list is an error. len(A) == 0 is true only for an empty list, so we test it first. Remember: always ask what happens when the input is empty.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-04',
    title: 'Drop the first element',
    idea: 'A slice copies part of a list. A[1:] is everything from position 1 to the end.',
    brief: 'A is a list of numbers, maybe empty. Return a new list: A without its first element. For an empty A return an empty list.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '[8, 9, 7, 6]' },
      { in: 'solution([5])', out: '[]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '[8, 9, 7, 6]' },
      { call: 'solution([5])', expect: '[]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([1, 2])', expect: '[2]', name: 'two elements' },
      { call: 'solution([0, 0, 0])', expect: '[0, 0]', name: 'zeros' },
      { call: 'solution(list(range(100000)))', expect: 'list(range(1, 100000))', name: 'big input', hidden: true }
    ],
    hint: 'A[start:] copies from position start to the end.',
    solution: 'def solution(A):\n    return A[1:]\n',
    walk: 'A[1:] means "from position 1 to the end". It makes a new list and leaves A alone. On an empty list it gives an empty list, so no if is needed.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-05',
    title: 'The last K elements',
    idea: 'A slice can start from the end. A[-K:] is the last K elements.',
    brief: 'A is a list of numbers and K is a number from 1 to len(A). Return a new list with the last K elements of A, in the same order.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6], 2)', out: '[7, 6]' },
      { in: 'solution([3, 8, 9, 7, 6], 5)', out: '[3, 8, 9, 7, 6]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6], 2)', expect: '[7, 6]' },
      { call: 'solution([3, 8, 9, 7, 6], 5)', expect: '[3, 8, 9, 7, 6]', name: 'K is the whole list' },
      { call: 'solution([5], 1)', expect: '[5]', name: 'one element' },
      { call: 'solution([1, 2, 3], 1)', expect: '[3]', name: 'just the last' },
      { call: 'solution([4, 4, 4, 4], 3)', expect: '[4, 4, 4]', name: 'repeats' },
      { call: 'solution(list(range(100000)), 50000)', expect: 'list(range(50000, 100000))', name: 'big input', hidden: true }
    ],
    hint: 'A[-2:] is the last two elements, so put K where the 2 is.',
    solution: 'def solution(A, K):\n    return A[-K:]\n',
    walk: 'A[-K:] starts K places before the end and runs to the end. Watch out: -0 is just 0, so A[-0:] is the whole list. That is why K is at least 1 here.',
    complexity: 'O(K)' },

  { topic: 'arr',
    id: 'arr-06',
    title: 'Drop the last element',
    idea: 'A slice can stop before the end. A[:-1] is everything except the last element.',
    brief: 'A is a list of numbers, maybe empty. Return a new list: A without its last element. For an empty A return an empty list.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '[3, 8, 9, 7]' },
      { in: 'solution([5])', out: '[]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '[3, 8, 9, 7]' },
      { call: 'solution([5])', expect: '[]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([1, 2])', expect: '[1]', name: 'two elements' },
      { call: 'solution([0, 0, 0])', expect: '[0, 0]', name: 'zeros' },
      { call: 'solution(list(range(100000)))', expect: 'list(range(99999))', name: 'big input', hidden: true }
    ],
    hint: 'A[:stop] copies from the start up to, but not including, position stop.',
    solution: 'def solution(A):\n    return A[:-1]\n',
    walk: 'A[:-1] means "from the start, stop one before the end". The last box is left out. On an empty list it gives an empty list.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-07',
    title: 'Rotate right by one',
    idea: 'Plus joins two lists into one. [6] + [3, 8] is [6, 3, 8].',
    brief: 'A is a list of numbers with at least one element. Move the last element to the front; the others shift one place right. Return the new list.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '[6, 3, 8, 9, 7]' },
      { in: 'solution([5])', out: '[5]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '[6, 3, 8, 9, 7]' },
      { call: 'solution([5])', expect: '[5]', name: 'one element' },
      { call: 'solution([1, 2])', expect: '[2, 1]', name: 'two elements' },
      { call: 'solution([0, 0, 0])', expect: '[0, 0, 0]', name: 'all the same' },
      { call: 'solution([1, 2, 3, 4])', expect: '[4, 1, 2, 3]', name: 'four elements' },
      { call: 'solution(list(range(100000)))', expect: '[99999] + list(range(99999))', name: 'big input', hidden: true }
    ],
    hint: 'A[:-1] is everything except the last element; what goes in front of it?',
    solution: 'def solution(A):\n    return A[-1:] + A[:-1]\n',
    walk: 'A[-1:] is a one-element list holding the last value. A[:-1] is the rest. Plus joins them, so the last value lands at the front.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-08',
    title: 'Rotate right by K',
    idea: 'Cut K from the end instead of 1. A[-K:] + A[:-K] rotates right by K places.',
    brief: 'A is a list of numbers and K is a number from 1 to len(A). Rotate A to the right K times; each time the last element moves to the front. Return the new list.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # rotating by one was A[-1:] + A[:-1]\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6], 3)', out: '[9, 7, 6, 3, 8]' },
      { in: 'solution([1, 2, 3, 4], 1)', out: '[4, 1, 2, 3]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6], 3)', expect: '[9, 7, 6, 3, 8]' },
      { call: 'solution([3, 8, 9, 7, 6], 5)', expect: '[3, 8, 9, 7, 6]', name: 'K equals the length' },
      { call: 'solution([1, 2, 3, 4], 1)', expect: '[4, 1, 2, 3]', name: 'K is one' },
      { call: 'solution([5], 1)', expect: '[5]', name: 'one element' },
      { call: 'solution([1, 2, 3, 4], 2)', expect: '[3, 4, 1, 2]', name: 'half way' },
      { call: 'solution(list(range(100000)), 1)', expect: '[99999] + list(range(99999))', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)), 100000)', expect: 'list(range(100000))', name: 'big input, full turn', hidden: true }
    ],
    hint: 'The last K elements go to the front; the first len(A) - K elements follow them.',
    solution: 'def solution(A, K):\n    return A[-K:] + A[:-K]\n',
    walk: 'Rotating K times moves the last K elements, as a block, to the front. A[-K:] is that block and A[:-K] is everything before it. When K equals len(A), the list comes back unchanged, which is right.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-09',
    title: 'Rotate when K is bigger than the list',
    idea: 'The % sign gives the remainder. Rotating by K is the same as rotating by K % len(A).',
    brief: 'A is a list with at least one element. K is 0 or more and may be much bigger than len(A). Rotate A to the right K times and return the new list.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # rotating by K (K <= len(A)) was A[-K:] + A[:-K]\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6], 8)', out: '[9, 7, 6, 3, 8]' },
      { in: 'solution([1, 2, 3, 4], 4)', out: '[1, 2, 3, 4]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6], 8)', expect: '[9, 7, 6, 3, 8]' },
      { call: 'solution([1, 2, 3, 4], 4)', expect: '[1, 2, 3, 4]', name: 'full turn' },
      { call: 'solution([1, 2, 3, 4], 6)', expect: '[3, 4, 1, 2]', name: 'one and a half turns' },
      { call: 'solution([5], 100)', expect: '[5]', name: 'one element, big K' },
      { call: 'solution([1, 2], 0)', expect: '[1, 2]', name: 'K is zero' },
      { call: 'solution([1, 2, 3], 2)', expect: '[2, 3, 1]', name: 'K smaller than length' },
      { call: 'solution(list(range(100000)), 100001)', expect: '[99999] + list(range(99999))', name: 'big input', hidden: true }
    ],
    hint: 'Replace K with K % len(A) before slicing.',
    solution: 'def solution(A, K):\n    K = K % len(A)\n    return A[-K:] + A[:-K]\n',
    walk: 'A full turn of len(A) places changes nothing. K % len(A) throws away the full turns and leaves a number from 0 to len(A) - 1. Then the two slices do the work; a remainder of 0 gives A back unchanged.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-10',
    title: 'CyclicRotation (the real task)',
    idea: 'K % len(A) divides by zero when A is empty. Return early for an empty list.',
    brief: 'Codility task CyclicRotation. A is a list of N whole numbers (maybe empty) and K is 0 or more; rotate A to the right K times and return the result. N and K go up to 100, and we also test N = 100,000.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # K % len(A) crashes when A is empty\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6], 3)', out: '[9, 7, 6, 3, 8]' },
      { in: 'solution([0, 0, 0], 1)', out: '[0, 0, 0]' },
      { in: 'solution([1, 2, 3, 4], 4)', out: '[1, 2, 3, 4]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6], 3)', expect: '[9, 7, 6, 3, 8]' },
      { call: 'solution([0, 0, 0], 1)', expect: '[0, 0, 0]', name: 'all zeros' },
      { call: 'solution([1, 2, 3, 4], 4)', expect: '[1, 2, 3, 4]', name: 'full turn' },
      { call: 'solution([], 5)', expect: '[]', name: 'empty' },
      { call: 'solution([], 0)', expect: '[]', name: 'empty and K zero', hidden: true },
      { call: 'solution([1], 0)', expect: '[1]', name: 'one element, K zero' },
      { call: 'solution([1, 2, 3], 7)', expect: '[3, 1, 2]', name: 'K bigger than length' },
      { call: 'solution(list(range(100000)), 100003)', expect: 'list(range(99997, 100000)) + list(range(99997))', name: 'big input', hidden: true }
    ],
    hint: 'First, if A is empty, return it; then do what you did in the last lesson.',
    solution: 'def solution(A, K):\n    if not A:\n        return A\n    K = K % len(A)\n    return A[-K:] + A[:-K]\n',
    walk: 'An empty list cannot be rotated, and % by zero is an error, so return it at once. For every other list, K % len(A) removes full turns and two slices move the last K elements to the front. Remember: check the empty input first, then apply the formula.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-11',
    title: 'Count a value',
    idea: 'A counting loop. Start a counter at 0 and add 1 each time you see X.',
    brief: 'A is a list of numbers (maybe empty) and X is a number. Return how many times X appears in A. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 8, 6], 8)', out: '2' },
      { in: 'solution([1, 2, 3], 5)', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 8, 6], 8)', expect: '2' },
      { call: 'solution([1, 2, 3], 5)', expect: '0', name: 'not present' },
      { call: 'solution([1, 1, 1], 1)', expect: '3', name: 'all match' },
      { call: 'solution([], 4)', expect: '0', name: 'empty' },
      { call: 'solution([7], 7)', expect: '1', name: 'one element' },
      { call: 'solution([i % 10 for i in range(100000)], 3)', expect: '10000', name: 'big input', hidden: true }
    ],
    hint: 'count = 0, then for every element: if it equals X, add 1 to count.',
    solution: 'def solution(A, X):\n    count = 0\n    for a in A:\n        if a == X:\n            count += 1\n    return count\n',
    walk: 'The loop looks at every element once and adds 1 for each match. Looking at N elements once is called O(N); it is the speed most Codility tasks want. Python also has A.count(X), which does this loop for you.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-12',
    title: 'XOR of two numbers',
    idea: 'The ^ sign is XOR. It compares two numbers bit by bit and keeps a 1 where the bits differ.',
    brief: 'A is a list with exactly two whole numbers. Return A[0] ^ A[1]. For example 9 is 1001 in binary and 7 is 0111, so 9 ^ 7 is 1110, which is 14.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([9, 7])', out: '14' },
      { in: 'solution([5, 5])', out: '0' },
      { in: 'solution([0, 6])', out: '6' }
    ],
    tests: [
      { call: 'solution([9, 7])', expect: '14' },
      { call: 'solution([5, 5])', expect: '0', name: 'equal numbers' },
      { call: 'solution([0, 6])', expect: '6', name: 'xor with zero' },
      { call: 'solution([1, 2])', expect: '3', name: 'no shared bits' },
      { call: 'solution([12, 10])', expect: '6', name: 'some shared bits' },
      { call: 'solution([123456789, 987654321])', expect: '123456789 ^ 987654321', name: 'big input', hidden: true }
    ],
    hint: 'The operator is a caret: a ^ b.',
    solution: 'def solution(A):\n    return A[0] ^ A[1]\n',
    walk: 'XOR gives a 1 bit only where exactly one of the two numbers has a 1. So 12 (1100) ^ 10 (1010) is 0110, which is 6. Two facts to remember: x ^ x is 0, and x ^ 0 is x.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-13',
    title: 'XOR of every element',
    idea: 'A running XOR. Start at 0 and do result ^= a for every element.',
    brief: 'A is a list of whole numbers (maybe empty). Return the XOR of all of them; for an empty list return 0. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([9, 3, 9])', out: '3' },
      { in: 'solution([1, 2, 3])', out: '0' }
    ],
    tests: [
      { call: 'solution([9, 3, 9])', expect: '3' },
      { call: 'solution([1, 2, 3])', expect: '0', name: 'three numbers' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([7, 7])', expect: '0', name: 'a pair' },
      { call: 'solution([4, 4, 4])', expect: '4', name: 'three of the same' },
      { call: 'solution(list(range(100000)))', expect: '0', name: 'big input', hidden: true },
      { call: 'solution(list(range(1, 100001)))', expect: '100000', name: 'big input, 1 to 100000', hidden: true }
    ],
    hint: 'result = 0, then for every element: result ^= a.',
    solution: 'def solution(A):\n    result = 0\n    for a in A:\n        result ^= a\n    return result\n',
    walk: 'Starting at 0 is safe because 0 ^ a is a. Each step folds one more element in. Order does not matter, and a value that appears twice cancels itself: 9 ^ 3 ^ 9 is 3.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-14',
    title: 'OddOccurrencesInArray (the real task)',
    idea: 'Pairs cancel: x ^ x is 0. So the running XOR of the list leaves only the value with no pair.',
    brief: 'Codility task OddOccurrencesInArray. A is a list of positive whole numbers where every value appears an even number of times except one; return that value. N is odd and up to 1,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # x ^ x == 0 and x ^ 0 == x\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([9, 3, 9, 3, 9, 7, 9])', out: '7' },
      { in: 'solution([42])', out: '42' }
    ],
    tests: [
      { call: 'solution([9, 3, 9, 3, 9, 7, 9])', expect: '7' },
      { call: 'solution([42])', expect: '42', name: 'one element' },
      { call: 'solution([1, 1, 2])', expect: '2', name: 'odd one at the end' },
      { call: 'solution([2, 1, 1])', expect: '2', name: 'odd one at the start' },
      { call: 'solution([5, 5, 5, 5, 3])', expect: '3', name: 'a value four times' },
      { call: 'solution([1000000000, 7, 1000000000])', expect: '7', name: 'large values' },
      { call: 'solution([i for i in range(1, 500000)] * 2 + [777777])', expect: '777777', name: 'big input', hidden: true }
    ],
    hint: 'The running XOR from the last lesson already is the answer.',
    solution: 'def solution(A):\n    result = 0\n    for a in A:\n        result ^= a\n    return result\n',
    walk: 'XOR does not care about order, so think of the list sorted: every pair x ^ x becomes 0. What is left is the odd one out. One pass and no extra memory; counting with A.count would be far too slow.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-15',
    title: 'Count with a dict',
    idea: 'A dict can count values. counts[a] = counts.get(a, 0) + 1 adds 1 to the tally of a.',
    brief: 'A is a list of whole numbers (maybe empty). Return a dict where each key is a value from A and each entry is how many times it appears. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    counts = {}\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([9, 3, 9, 3, 9, 7, 9])', out: '{9: 4, 3: 2, 7: 1}' },
      { in: 'solution([])', out: '{}' }
    ],
    tests: [
      { call: 'solution([9, 3, 9, 3, 9, 7, 9])', expect: '{9: 4, 3: 2, 7: 1}' },
      { call: 'solution([])', expect: '{}', name: 'empty' },
      { call: 'solution([42])', expect: '{42: 1}', name: 'one element' },
      { call: 'solution([5, 5, 5])', expect: '{5: 3}', name: 'all the same' },
      { call: 'solution([1, 2, 3])', expect: '{1: 1, 2: 1, 3: 1}', name: 'all different' },
      { call: 'solution(list(range(50000)) * 2)', expect: '{i: 2 for i in range(50000)}', name: 'big input', hidden: true }
    ],
    hint: 'counts.get(a, 0) gives the tally so far, or 0 if a is new.',
    solution: 'def solution(A):\n    counts = {}\n    for a in A:\n        counts[a] = counts.get(a, 0) + 1\n    return counts\n',
    walk: 'A dict maps each key to a value; here the key is the number and the value is its tally. counts.get(a, 0) reads the tally, or gives 0 if a is new, and + 1 counts one more. One pass over A, so O(N).',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-16',
    title: 'OddOccurrencesInArray with a dictionary',
    idea: 'Count first, then look for the odd tally. counts[v] % 2 == 1 means v appears an odd number of times.',
    brief: 'The same task as OddOccurrencesInArray: every value in A appears an even number of times except one. Return that value, but count with a dict instead of using XOR. N is odd and up to 1,000,000.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    counts = {}\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([9, 3, 9, 3, 9, 7, 9])', out: '7' },
      { in: 'solution([42])', out: '42' }
    ],
    tests: [
      { call: 'solution([9, 3, 9, 3, 9, 7, 9])', expect: '7' },
      { call: 'solution([42])', expect: '42', name: 'one element' },
      { call: 'solution([1, 1, 2])', expect: '2', name: 'odd one at the end' },
      { call: 'solution([2, 1, 1])', expect: '2', name: 'odd one at the start' },
      { call: 'solution([5, 5, 5, 5, 3])', expect: '3', name: 'a value four times' },
      { call: 'solution([6, 6, 6, 2, 2])', expect: '6', name: 'odd one appears three times' },
      { call: 'solution([i for i in range(1, 500000)] * 2 + [777777])', expect: '777777', name: 'big input', hidden: true }
    ],
    hint: 'After counting, loop over the dict and return the key whose count % 2 == 1.',
    solution: 'def solution(A):\n    counts = {}\n    for a in A:\n        counts[a] = counts.get(a, 0) + 1\n    for value in counts:\n        if counts[value] % 2 == 1:\n            return value\n',
    walk: 'The first loop builds the tally table from the last lesson. The second loop scans the table for the one odd tally. Both loops are O(N); the dict is the general tool, and XOR is the special trick for this task.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-17',
    title: 'Frog jumps, exact fit',
    idea: 'Whole-number division is //. 30 // 10 is 3, with no loop at all.',
    brief: 'A frog sits at X and wants to reach Y, jumping D forward each time. Y - X is always a multiple of D. Return the number of jumps; values go up to 1,000,000,000, so do not jump one by one.',
    fn: 'solution',
    sig: 'def solution(X, Y, D)',
    starter: 'def solution(X, Y, D):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(10, 40, 10)', out: '3' },
      { in: 'solution(5, 5, 3)', out: '0' }
    ],
    tests: [
      { call: 'solution(10, 40, 10)', expect: '3' },
      { call: 'solution(5, 5, 3)', expect: '0', name: 'already there' },
      { call: 'solution(0, 100, 25)', expect: '4', name: 'from zero' },
      { call: 'solution(7, 19, 4)', expect: '3', name: 'odd start' },
      { call: 'solution(1, 1000000000, 1)', expect: '999999999', name: 'big input, jump of 1', hidden: true },
      { call: 'solution(1, 1000000000, 3)', expect: '333333333', name: 'big input, jump of 3', hidden: true }
    ],
    hint: 'Work out how far it is, then divide that by D using //.',
    solution: 'def solution(X, Y, D):\n    return (Y - X) // D\n',
    walk: 'The distance is Y - X. Each jump covers D, so the number of jumps is the distance divided by D. We use // so the answer is a whole number like 3, not 3.0.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-18',
    title: 'FrogJmp (the real task)',
    idea: 'Round up with whole numbers: (distance + D - 1) // D. A part jump still counts as a jump.',
    brief: 'Codility task FrogJmp. A frog starts at X, jumps D forward each time, and must reach Y or more; return the smallest number of jumps. X, Y and D are from 1 to 1,000,000,000 and X <= Y.',
    fn: 'solution',
    sig: 'def solution(X, Y, D)',
    starter: 'def solution(X, Y, D):\n    # (Y - X) // D rounds down; you need to round up\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(10, 85, 30)', out: '3' },
      { in: 'solution(10, 10, 5)', out: '0' }
    ],
    tests: [
      { call: 'solution(10, 85, 30)', expect: '3' },
      { call: 'solution(10, 10, 5)', expect: '0', name: 'X equals Y' },
      { call: 'solution(10, 11, 30)', expect: '1', name: 'one short jump' },
      { call: 'solution(10, 40, 10)', expect: '3', name: 'exact fit' },
      { call: 'solution(1, 1000000000, 1)', expect: '999999999', name: 'big input, D is 1', hidden: true },
      { call: 'solution(1, 1000000000, 1000000000)', expect: '1', name: 'one giant jump', hidden: true },
      { call: 'solution(3, 1000000000, 7)', expect: '-(-(1000000000 - 3) // 7)', name: 'big input, inexact', hidden: true }
    ],
    hint: 'Add D - 1 to the distance before dividing by D.',
    solution: 'def solution(X, Y, D):\n    return (Y - X + D - 1) // D\n',
    walk: 'Dividing with // rounds down, but a part jump still counts, so we need to round up. Adding D - 1 first pushes any leftover over the line: 75 // 30 is 2, but (75 + 29) // 30 is 3. An exact fit stays right, because D - 1 is not enough to add a jump.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-19',
    title: 'Sum of 1 to N without a loop',
    idea: 'A formula beats a loop. 1 + 2 + ... + N is N * (N + 1) // 2.',
    brief: 'N is a whole number from 0 to 1,000,000,000. Return 1 + 2 + ... + N; for N = 0 return 0. A loop would be far too slow for the biggest N.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(4)', out: '10' },
      { in: 'solution(100)', out: '5050' }
    ],
    tests: [
      { call: 'solution(4)', expect: '10' },
      { call: 'solution(1)', expect: '1', name: 'N is one' },
      { call: 'solution(0)', expect: '0', name: 'N is zero' },
      { call: 'solution(100)', expect: '5050', name: 'one hundred' },
      { call: 'solution(100000)', expect: 'sum(range(100001))', name: 'checked against sum' },
      { call: 'solution(1000000000)', expect: '500000000500000000', name: 'big input', hidden: true }
    ],
    hint: 'Pair the first and last numbers: 1 + N, 2 + (N - 1), ... each pair sums to N + 1.',
    solution: 'def solution(N):\n    return N * (N + 1) // 2\n',
    walk: 'Pair the first and last numbers: 1 + N, then 2 + (N - 1), and so on. Every pair adds up to N + 1, and there are N / 2 pairs. One of N and N + 1 is even, so // gives an exact whole number.',
    complexity: 'O(1)' },

  { topic: 'arr',
    id: 'arr-20',
    title: 'PermMissingElem (the real task)',
    idea: 'Find a missing number by subtracting. The full sum comes from the formula; take away sum(A) and the missing number is left.',
    brief: 'Codility task PermMissingElem. A is a list of N different whole numbers from 1 to N + 1, so exactly one number in that range is missing; return it. N is from 0 to 100,000, and an empty list means the answer is 1.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # the sum 1..M is M * (M + 1) // 2\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([2, 3, 1, 5])', out: '4' },
      { in: 'solution([])', out: '1' }
    ],
    tests: [
      { call: 'solution([2, 3, 1, 5])', expect: '4' },
      { call: 'solution([])', expect: '1', name: 'empty' },
      { call: 'solution([1])', expect: '2', name: 'one element, last missing' },
      { call: 'solution([2])', expect: '1', name: 'one element, first missing' },
      { call: 'solution([1, 2, 3, 4, 5, 6, 7, 8, 10])', expect: '9', name: 'near the end' },
      { call: 'solution([3, 2])', expect: '1', name: 'unsorted' },
      { call: 'solution([i for i in range(1, 100002) if i != 54321])', expect: '54321', name: 'big input', hidden: true },
      { call: 'solution(list(range(1, 100001)))', expect: '100001', name: 'big input, last missing', hidden: true }
    ],
    hint: 'The full set would be 1..len(A) + 1; compare its sum with the sum of A.',
    solution: 'def solution(A):\n    M = len(A) + 1\n    return M * (M + 1) // 2 - sum(A)\n',
    walk: 'With nothing missing the list would hold 1 to M, where M is len(A) + 1, and its sum is M * (M + 1) // 2. Take away sum(A) and the difference is exactly the missing number. sum(A) is one pass, so this is O(N).',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-21',
    title: 'Running totals of the left part',
    idea: 'A running total. Add each element to one variable as you go, and record it after each step.',
    brief: 'A is a list of N whole numbers, N from 2 to 100,000. For each split point P from 1 to N - 1, the left part is the first P elements. Return a list with the sum of the left part for each P, in order.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 2, 4, 3])', out: '[3, 4, 6, 10]' },
      { in: 'solution([1, 2])', out: '[1]' }
    ],
    tests: [
      { call: 'solution([3, 1, 2, 4, 3])', expect: '[3, 4, 6, 10]' },
      { call: 'solution([1, 2])', expect: '[1]', name: 'two elements' },
      { call: 'solution([-1000, 1000])', expect: '[-1000]', name: 'negative' },
      { call: 'solution([5, 5, 5])', expect: '[5, 10]', name: 'repeats' },
      { call: 'solution([0, 0, 0, 0])', expect: '[0, 0, 0]', name: 'zeros' },
      { call: 'solution(BIG)', expect: 'EXPECT_BIG', name: 'big input', hidden: true }
    ],
    setup: 'BIG = list(range(100000))\nEXPECT_BIG = [P * (P - 1) // 2 for P in range(1, 100000)]\n',
    hint: 'left = 0; for each element except the last: left += element, then append left to the answer.',
    solution: 'def solution(A):\n    sums = []\n    left = 0\n    for i in range(len(A) - 1):\n        left += A[i]\n        sums.append(left)\n    return sums\n',
    walk: 'Each left part is the one before it plus one more element, so we never add things up from scratch. The loop stops one short of the end, because the right part must keep at least one element. Calling sum(A[:P]) for every P would be far too slow.',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-22',
    title: 'Running totals of the right part',
    idea: 'Get the right part for free. right = total - left, so you never add up the right part.',
    brief: 'A is a list of N whole numbers, N from 2 to 100,000. For each split point P from 1 to N - 1, the right part is everything after the first P elements. Return a list with the sum of the right part for each P, in order.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # right part = total - left part\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 2, 4, 3])', out: '[10, 9, 7, 3]' },
      { in: 'solution([1, 2])', out: '[2]' }
    ],
    tests: [
      { call: 'solution([3, 1, 2, 4, 3])', expect: '[10, 9, 7, 3]' },
      { call: 'solution([1, 2])', expect: '[2]', name: 'two elements' },
      { call: 'solution([-1000, 1000])', expect: '[1000]', name: 'negative' },
      { call: 'solution([5, 5, 5])', expect: '[10, 5]', name: 'repeats' },
      { call: 'solution([0, 0, 0, 0])', expect: '[0, 0, 0]', name: 'zeros' },
      { call: 'solution(BIG)', expect: 'EXPECT_BIG', name: 'big input', hidden: true }
    ],
    setup: 'BIG = list(range(100000))\n_T = sum(BIG)\nEXPECT_BIG = [_T - P * (P - 1) // 2 for P in range(1, 100000)]\n',
    hint: 'Compute total = sum(A) once; at each step append total - left.',
    solution: 'def solution(A):\n    total = sum(A)\n    sums = []\n    left = 0\n    for i in range(len(A) - 1):\n        left += A[i]\n        sums.append(total - left)\n    return sums\n',
    walk: 'Every element is on the left or on the right, so right is total minus left. Keep the running left total from the last lesson and subtract it from the total each time. Two passes over the list, one for sum and one for the loop, is still O(N).',
    complexity: 'O(N)' },

  { topic: 'arr',
    id: 'arr-23',
    title: 'TapeEquilibrium (the real task)',
    idea: 'Keep the smallest so far. At each split, compute the difference and keep it only if it beats the best.',
    brief: 'Codility task TapeEquilibrium. A is a list of N whole numbers, N from 2 to 100,000, each from -1,000 to 1,000; a split at P makes a left part (the first P elements) and a right part (the rest). Return the smallest value of |sum(left) - sum(right)| over all splits P from 1 to N - 1.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # right part = total - left part\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 2, 4, 3])', out: '1' },
      { in: 'solution([-1000, 1000])', out: '2000' }
    ],
    tests: [
      { call: 'solution([3, 1, 2, 4, 3])', expect: '1' },
      { call: 'solution([1, 2])', expect: '1', name: 'two elements' },
      { call: 'solution([-1000, 1000])', expect: '2000', name: 'extreme values' },
      { call: 'solution([5, 5])', expect: '0', name: 'two equal' },
      { call: 'solution([1, 1, 1, 1])', expect: '0', name: 'perfect middle split' },
      { call: 'solution([2, -2, 2])', expect: '2', name: 'negatives inside' },
      { call: 'solution([1000, -1000, 1000, -1000])', expect: '0', name: 'cancelling pairs', hidden: true },
      { call: 'solution(BIG)', expect: 'EXPECT_BIG', name: 'big input', hidden: true }
    ],
    setup: 'import itertools\nBIG = [(i * 7919) % 2001 - 1000 for i in range(100000)]\n_TOTAL = sum(BIG)\nEXPECT_BIG = min(abs(2 * s - _TOTAL) for s in itertools.accumulate(BIG[:-1]))\n',
    hint: 'Compute total = sum(A) once, then walk left to right keeping left; the difference at each step is abs(left - (total - left)).',
    solution: 'def solution(A):\n    total = sum(A)\n    left = 0\n    best = None\n    for i in range(len(A) - 1):\n        left += A[i]\n        diff = abs(left - (total - left))\n        if best is None or diff < best:\n            best = diff\n    return best\n',
    walk: 'At each split, left is the running total and right is total minus left, so the difference is abs(left - right). Keep best, the smallest difference seen so far, and replace it only when a smaller one shows up. One pass, O(N).',
    complexity: 'O(N)' }

  );
})();
