/* Codility trainer — topic "basics": Python from the ground.
   26 lessons for someone who knows pandas but has never written a plain
   Python loop for real. Ladder: return → arithmetic (//, %) → if → loops
   (for, range, while) → indexing and slicing → enumerate → building lists
   → built-ins → strings → dicts → sets → tuples → nested loops and why
   they are slow → the one-pass lookup that replaces the inner loop.
   Each lesson adds exactly one new thing. See SPEC.md for the lesson shape. */
(function () {
  window.CODILITY = window.CODILITY || [];
  window.CODILITY.push(

  /* ---------------------------------------------------------------- 01 */
  { topic: 'basics',
    id: 'basics-01',
    title: 'Return, not print',
    idea: 'Codility only looks at what your function returns. return hands a value back; print only shows text on the screen.',
    brief: 'You get a number N. Return it unchanged. Do not print it.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(5)', out: '5' },
      { in: 'solution(-3)', out: '-3' }
    ],
    tests: [
      { call: 'solution(5)', expect: '5' },
      { call: 'solution(-3)', expect: '-3', name: 'negative' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(1)', expect: '1', name: 'one' },
      { call: 'solution(100000)', expect: '100000', name: 'big input', hidden: true },
      { call: 'solution(10 ** 18)', expect: '10 ** 18', name: 'very big number', hidden: true }
    ],
    hint: 'The whole body of the function is one line that starts with the word return.',
    solution: 'def solution(N):\n    return N\n',
    walk: 'The line return N ends the function and hands N back. A function with only pass returns None, which fails every test. Codility never reads your prints, only your return value.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 02 */
  { topic: 'basics',
    id: 'basics-02',
    title: 'Add two numbers',
    idea: 'A function can take two inputs, here A and B. You can return the result of a sum straight away.',
    brief: 'You get two numbers A and B. Return their sum.',
    fn: 'solution',
    sig: 'def solution(A, B)',
    starter: 'def solution(A, B):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(2, 3)', out: '5' },
      { in: 'solution(1.5, 2)', out: '3.5' }
    ],
    tests: [
      { call: 'solution(2, 3)', expect: '5' },
      { call: 'solution(1.5, 2)', expect: '3.5', name: 'float' },
      { call: 'solution(-4, 4)', expect: '0', name: 'negative' },
      { call: 'solution(0, 0)', expect: '0', name: 'zeros' },
      { call: 'solution(-7, -8)', expect: '-15', name: 'both negative' },
      { call: 'solution(10 ** 18, 1)', expect: '10 ** 18 + 1', name: 'big input', hidden: true }
    ],
    hint: 'return followed by the two names with a plus sign between them.',
    solution: 'def solution(A, B):\n    return A + B\n',
    walk: 'A + B is worked out first, then return hands that value back. Python whole numbers can be as big as you like, so 10 ** 18 + 1 is exact. A number with a decimal point is a float, and int plus float gives a float.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 03 */
  { topic: 'basics',
    id: 'basics-03',
    title: 'Integer division',
    idea: '// divides and rounds down to a whole number. 7 // 2 is 3, and -7 // 2 is -4.',
    brief: 'You get a whole number N. Return N divided by 2, rounded down to a whole number. N can be negative.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(7)', out: '3' },
      { in: 'solution(-7)', out: '-4' }
    ],
    tests: [
      { call: 'solution(7)', expect: '3' },
      { call: 'solution(8)', expect: '4', name: 'even' },
      { call: 'solution(-7)', expect: '-4', name: 'negative odd' },
      { call: 'solution(-8)', expect: '-4', name: 'negative even' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(1)', expect: '0', name: 'one' },
      { call: 'solution(10 ** 18 + 1)', expect: '5 * 10 ** 17', name: 'big input', hidden: true }
    ],
    hint: 'Two slashes, not one.',
    solution: 'def solution(N):\n    return N // 2\n',
    walk: 'N // 2 is the biggest whole number that is not above N / 2. For -7 that is -4, because down means towards minus infinity. A single / always gives a float, which Codility does not want.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 04 */
  { topic: 'basics',
    id: 'basics-04',
    title: 'The remainder',
    idea: '% gives the remainder after dividing. 17 % 10 is 7, so N % 10 is the last digit.',
    brief: 'You get a whole number N. Return the remainder when N is divided by 10. N can be negative, and Python then still gives a remainder of 0 or more, so -7 % 10 is 3.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(17)', out: '7' },
      { in: 'solution(-7)', out: '3' }
    ],
    tests: [
      { call: 'solution(17)', expect: '7' },
      { call: 'solution(20)', expect: '0', name: 'divides exactly' },
      { call: 'solution(5)', expect: '5', name: 'smaller than 10' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(-7)', expect: '3', name: 'negative' },
      { call: 'solution(-10)', expect: '0', name: 'negative multiple' },
      { call: 'solution(10 ** 18 + 9)', expect: '9', name: 'big input', hidden: true }
    ],
    hint: 'The percent sign is the remainder operator.',
    solution: 'def solution(N):\n    return N % 10\n',
    walk: 'N % 10 is what is left after taking out as many tens as fit. 17 has one ten and 7 left over. For -7 Python takes out -10 and 3 is left, so the answer is never negative.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 05 */
  { topic: 'basics',
    id: 'basics-05',
    title: 'if, elif, else',
    idea: 'if, elif and else pick one branch out of several. The first test that is true wins and the rest are skipped.',
    brief: 'You get a number N. Return the string \'negative\' if N is below 0, \'zero\' if N is 0, and \'positive\' if N is above 0.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(-2)', out: "'negative'" },
      { in: 'solution(0)', out: "'zero'" },
      { in: 'solution(9)', out: "'positive'" }
    ],
    tests: [
      { call: 'solution(-2)', expect: "'negative'" },
      { call: 'solution(0)', expect: "'zero'" },
      { call: 'solution(9)', expect: "'positive'" },
      { call: 'solution(-1)', expect: "'negative'", name: 'minus one' },
      { call: 'solution(1)', expect: "'positive'", name: 'one' },
      { call: 'solution(0.5)', expect: "'positive'", name: 'small float' },
      { call: 'solution(-10 ** 18)', expect: "'negative'", name: 'big input', hidden: true }
    ],
    hint: 'Three branches: if N < 0, elif N == 0, else.',
    solution: 'def solution(N):\n    if N < 0:\n        return \'negative\'\n    elif N == 0:\n        return \'zero\'\n    else:\n        return \'positive\'\n',
    walk: 'Python checks N < 0 first, and if that is true it returns and the function is over. Otherwise it checks N == 0, and if that is also false the else branch runs. Note that == compares two values, while a single = stores a value.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 06 */
  { topic: 'basics',
    id: 'basics-06',
    title: 'Return 1 or 0, not True or False',
    idea: 'N % 2 == 0 gives True or False. Many Codility tasks want the numbers 1 or 0 instead, so return those yourself.',
    brief: 'You get a whole number N. Return 1 if N is even and 0 if N is odd. Return the numbers 1 and 0, not True and False.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(4)', out: '1' },
      { in: 'solution(7)', out: '0' }
    ],
    tests: [
      { call: 'solution(4)', expect: '1' },
      { call: 'solution(7)', expect: '0' },
      { call: 'solution(0)', expect: '1', name: 'zero is even' },
      { call: 'solution(-3)', expect: '0', name: 'negative odd' },
      { call: 'solution(-8)', expect: '1', name: 'negative even' },
      { call: 'solution(1)', expect: '0', name: 'one' },
      { call: 'solution(10 ** 18)', expect: '1', name: 'big input', hidden: true }
    ],
    hint: 'N % 2 == 0 tells you if N is even; now turn that answer into 1 or 0.',
    solution: 'def solution(N):\n    if N % 2 == 0:\n        return 1\n    return 0\n',
    walk: 'N % 2 is 0 for every even number, including 0 and negatives. If it is 0 we return 1, otherwise the function falls through to return 0. A shorter way is return 1 if N % 2 == 0 else 0.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 07 */
  { topic: 'basics',
    id: 'basics-07',
    title: 'A for loop with a running total',
    idea: 'for x in A: visits every element of the list, one at a time, and calls it x. Add each x to a total.',
    brief: 'You get a list of numbers A, which may be empty. Return the sum of its elements using a for loop, not sum(); for an empty list return 0. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 4])', out: '10' },
      { in: 'solution([])', out: '0' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 4])', expect: '10' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([5])', expect: '5', name: 'one element' },
      { call: 'solution([-1, 1, -1, 1])', expect: '0', name: 'negatives' },
      { call: 'solution([0, 0, 0])', expect: '0', name: 'zeros' },
      { call: 'solution(list(range(100000)))', expect: 'sum(range(100000))', name: 'big input', hidden: true },
      { call: 'solution([-1] * 100000)', expect: '-100000', name: 'big negative', hidden: true }
    ],
    hint: 'total = 0 before the loop, total = total + x inside it, return total after it.',
    solution: 'def solution(A):\n    total = 0\n    for x in A:\n        total = total + x\n    return total\n',
    walk: 'total starts at 0, and the loop adds each element to it. When the list is empty the loop body never runs, so total is still 0. The return goes after the loop, at the same indent as the for.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 08 */
  { topic: 'basics',
    id: 'basics-08',
    title: 'range: looping over numbers',
    idea: 'range(1, N + 1) gives the numbers 1, 2, up to N. A for loop over a range is how you count.',
    brief: 'You get a whole number N of 0 or more. Return 1 + 2 + ... + N using a loop over a range; for N of 0 return 0. N is up to 100,000.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(4)', out: '10' },
      { in: 'solution(1)', out: '1' }
    ],
    tests: [
      { call: 'solution(4)', expect: '10' },
      { call: 'solution(1)', expect: '1', name: 'one' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(10)', expect: '55', name: 'ten' },
      { call: 'solution(2)', expect: '3', name: 'two' },
      { call: 'solution(100000)', expect: '100000 * 100001 // 2', name: 'big input', hidden: true }
    ],
    hint: 'for i in range(1, N + 1): adds the numbers 1 up to and including N.',
    solution: 'def solution(N):\n    total = 0\n    for i in range(1, N + 1):\n        total += i\n    return total\n',
    walk: 'range(1, N + 1) starts at 1 and stops just before N + 1, so the last value is N. For N of 0 the range is empty and total stays 0. The stop value of a range is never included, so range(1, N) would miss N.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 09 */
  { topic: 'basics',
    id: 'basics-09',
    title: 'while: loop until something is true',
    idea: 'A while loop keeps going as long as its test is true. Something inside the loop must change, or it never stops.',
    brief: 'You get a whole number N of 0 or more. Keep replacing N with N // 2 until N is 0, and return how many steps that took; 8 becomes 4, 2, 1, 0, which is 4 steps. N can be as big as 10 ** 18.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(8)', out: '4' },
      { in: 'solution(1)', out: '1' }
    ],
    tests: [
      { call: 'solution(8)', expect: '4' },
      { call: 'solution(1)', expect: '1', name: 'one' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(7)', expect: '3', name: 'odd' },
      { call: 'solution(1024)', expect: '11', name: 'power of two' },
      { call: 'solution(10 ** 18)', expect: 'len(bin(10 ** 18)) - 2', name: 'big input', hidden: true }
    ],
    hint: 'steps = 0, then while N > 0: halve N and add one to steps.',
    solution: 'def solution(N):\n    steps = 0\n    while N > 0:\n        N = N // 2\n        steps += 1\n    return steps\n',
    walk: 'Each pass halves N, rounding down, and counts one step. When N reaches 0 the test N > 0 is false and the loop stops. If you forget the line that changes N, the loop runs forever.',
    complexity: 'O(log N)' },

  /* ---------------------------------------------------------------- 10 */
  { topic: 'basics',
    id: 'basics-10',
    title: 'Indexing: first and last',
    idea: 'Square brackets read one element of a list. A[0] is the first element and A[-1] is the last.',
    brief: 'You get a list of numbers A with at least one element. Return the first element plus the last element. With one element, that element is both first and last, so return twice its value.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '9' },
      { in: 'solution([5])', out: '10' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '9' },
      { call: 'solution([5])', expect: '10', name: 'one element' },
      { call: 'solution([1, 2])', expect: '3', name: 'two elements' },
      { call: 'solution([-4, 0, 4])', expect: '0', name: 'negatives' },
      { call: 'solution([0, 9, 0])', expect: '0', name: 'zeros at the ends' },
      { call: 'solution(list(range(100000)))', expect: '99999', name: 'big input', hidden: true }
    ],
    hint: 'A[0] and A[-1]; no loop needed.',
    solution: 'def solution(A):\n    return A[0] + A[-1]\n',
    walk: 'A[0] reads position 0 and A[-1] reads the last position, however long the list is. With one element both read the same box, so [5] gives 10. Python counts from 0, so the first element is A[0], not A[1].',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 11 */
  { topic: 'basics',
    id: 'basics-11',
    title: 'len and the last index',
    idea: 'len(A) is how many elements A has. Positions run from 0 to len(A) - 1, so the last element is A[len(A) - 1].',
    brief: 'You get a list of numbers A with at least one element. Return the last element, written with len(A), not with a negative index.',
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
      { call: 'solution([0])', expect: '0', name: 'zero' },
      { call: 'solution(list(range(100000)))', expect: '99999', name: 'big input', hidden: true }
    ],
    hint: 'The last position is one less than the length.',
    solution: 'def solution(A):\n    return A[len(A) - 1]\n',
    walk: 'A list of 5 elements has positions 0, 1, 2, 3, 4. len(A) is 5, so the last position is len(A) - 1, which is 4. A[len(A)] is one past the end and crashes, which is the most common bug in index loops.',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 12 */
  { topic: 'basics',
    id: 'basics-12',
    title: 'Slicing',
    idea: 'A[start:stop] is a new list from position start up to, but not including, stop. A[1:-1] drops the first and last element.',
    brief: 'You get a list of numbers A. Return a new list with the first and the last element removed. If A has fewer than three elements, return an empty list.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 9, 7, 6])', out: '[8, 9, 7]' },
      { in: 'solution([1, 2])', out: '[]' }
    ],
    tests: [
      { call: 'solution([3, 8, 9, 7, 6])', expect: '[8, 9, 7]' },
      { call: 'solution([1, 2])', expect: '[]', name: 'two elements' },
      { call: 'solution([1])', expect: '[]', name: 'one element' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([1, 2, 3])', expect: '[2]', name: 'three elements' },
      { call: 'solution([-1, -2, -3, -4])', expect: '[-2, -3]', name: 'negatives' },
      { call: 'solution(list(range(100000)))', expect: 'list(range(1, 99999))', name: 'big input', hidden: true }
    ],
    hint: 'One slice with a start of 1 and a stop of -1.',
    solution: 'def solution(A):\n    return A[1:-1]\n',
    walk: 'A[1:-1] starts at position 1, skipping the first element, and stops before the last one. For a list of 2 or fewer the slice is empty, and a slice never crashes. A slice is a copy, so A itself is not changed.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 13 */
  { topic: 'basics',
    id: 'basics-13',
    title: 'enumerate: the position and the value',
    idea: 'for i, x in enumerate(A): gives the position i and the value x together. Use it when the answer is a position.',
    brief: 'You get a list of numbers A and a number X. Return the position of the first element equal to X, or -1 if X is not in A. A may be empty and has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A, X)',
    starter: 'def solution(A, X):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([4, 7, 9, 7], 7)', out: '1' },
      { in: 'solution([4, 7, 9], 5)', out: '-1' }
    ],
    tests: [
      { call: 'solution([4, 7, 9, 7], 7)', expect: '1' },
      { call: 'solution([4, 7, 9], 5)', expect: '-1', name: 'not there' },
      { call: 'solution([], 1)', expect: '-1', name: 'empty' },
      { call: 'solution([3], 3)', expect: '0', name: 'one element' },
      { call: 'solution([1, 2, 3], 3)', expect: '2', name: 'last position' },
      { call: 'solution([0, 0, 0], 0)', expect: '0', name: 'first of many' },
      { call: 'solution(list(range(100000)), 99999)', expect: '99999', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)), -1)', expect: '-1', name: 'big input, missing', hidden: true }
    ],
    hint: 'Loop with enumerate; the moment x == X, return i, and after the loop return -1.',
    solution: 'def solution(A, X):\n    for i, x in enumerate(A):\n        if x == X:\n            return i\n    return -1\n',
    walk: 'enumerate hands out pairs: position 0 with A[0], position 1 with A[1], and so on. The first time x matches we return its position, which also stops the loop. If the loop ends without a match, the line after it returns -1.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 14 */
  { topic: 'basics',
    id: 'basics-14',
    title: 'Building a list with append',
    idea: 'Start with an empty list, result = [], and add to it with result.append(x). That is how you build a list in a loop.',
    brief: 'You get a list of whole numbers A. Return a new list of every even value of A, in the same order; if there are none, return an empty list. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 4, 6])', out: '[2, 4, 6]' },
      { in: 'solution([1, 3])', out: '[]' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 4, 6])', expect: '[2, 4, 6]' },
      { call: 'solution([1, 3])', expect: '[]', name: 'no evens' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([2])', expect: '[2]', name: 'one element' },
      { call: 'solution([0, -2, -3])', expect: '[0, -2]', name: 'zero and negatives' },
      { call: 'solution([4, 4, 1, 4])', expect: '[4, 4, 4]', name: 'repeats' },
      { call: 'solution(list(range(100000)))', expect: 'list(range(0, 100000, 2))', name: 'big input', hidden: true }
    ],
    hint: 'An empty list before the loop, append inside the if, return the list after the loop.',
    solution: 'def solution(A):\n    result = []\n    for x in A:\n        if x % 2 == 0:\n            result.append(x)\n    return result\n',
    walk: 'result starts empty, and every x that passes the even test is appended, so the order of A is kept. append changes the list in place and returns None, so never write result = result.append(x). The return goes after the loop.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 15 */
  { topic: 'basics',
    id: 'basics-15',
    title: 'The same loop as a list comprehension',
    idea: '[x for x in A if x % 2 == 0] builds the same list in one line. This form is called a list comprehension.',
    brief: 'The same task as before: return a new list of every even value of A, in order. This time write it as a list comprehension.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # last time: result = [], a for loop, and append\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 4, 6])', out: '[2, 4, 6]' },
      { in: 'solution([])', out: '[]' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 4, 6])', expect: '[2, 4, 6]' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([1, 3, 5])', expect: '[]', name: 'no evens' },
      { call: 'solution([8])', expect: '[8]', name: 'one element' },
      { call: 'solution([-2, -1, 0])', expect: '[-2, 0]', name: 'negatives and zero' },
      { call: 'solution(list(range(100000)))', expect: 'list(range(0, 100000, 2))', name: 'big input', hidden: true }
    ],
    hint: 'Square brackets around: x for x in A if x % 2 == 0.',
    solution: 'def solution(A):\n    return [x for x in A if x % 2 == 0]\n',
    walk: 'The part before for is what goes into the new list, and the if at the end is the filter. You can also change each value: [x * 2 for x in A] doubles every element. It still visits every element, so it does the same work as the loop, just shorter.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 16 */
  { topic: 'basics',
    id: 'basics-16',
    title: 'min and max',
    idea: 'min(A) and max(A) give the smallest and the biggest value of a list. Both crash on an empty list, so check for that first.',
    brief: 'You get a list of numbers A. Return max(A) - min(A), the gap between the biggest and the smallest value; if A is empty, return 0. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 8, 1, 7])', out: '7' },
      { in: 'solution([])', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 8, 1, 7])', expect: '7' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([5])', expect: '0', name: 'one element' },
      { call: 'solution([-3, 3])', expect: '6', name: 'negatives' },
      { call: 'solution([2, 2, 2])', expect: '0', name: 'all equal' },
      { call: 'solution([-10, -4, -7])', expect: '6', name: 'all negative' },
      { call: 'solution(list(range(100000)))', expect: '99999', name: 'big input', hidden: true }
    ],
    hint: 'Handle the empty list with an if first, then one line with max and min.',
    solution: 'def solution(A):\n    if len(A) == 0:\n        return 0\n    return max(A) - min(A)\n',
    walk: 'The if catches the empty list before max is called on it. With one element max and min are the same value, so the gap is 0. The short way to test for an empty list is if not A: and sum(A) is the built-in for the total.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 17 */
  { topic: 'basics',
    id: 'basics-17',
    title: 'sorted() versus .sort()',
    idea: 'sorted(A) returns a new sorted list and leaves A alone. A.sort() sorts A in place and returns None.',
    brief: 'You get a list of numbers A. Return a new list with the same values in increasing order; A itself must not be changed, and the tests check that. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 2])', out: '[1, 2, 3]' },
      { in: 'solution([])', out: '[]' }
    ],
    tests: [
      { call: 'solution([3, 1, 2])', expect: '[1, 2, 3]' },
      { call: '(lambda a: (solution(a), a))([3, 1, 2])', expect: '([1, 2, 3], [3, 1, 2])', name: 'original unchanged' },
      { call: 'solution([])', expect: '[]', name: 'empty' },
      { call: 'solution([7])', expect: '[7]', name: 'one element' },
      { call: 'solution([2, -5, 0, -5])', expect: '[-5, -5, 0, 2]', name: 'negatives and repeats' },
      { call: 'solution([1, 2, 3])', expect: '[1, 2, 3]', name: 'already sorted' },
      { call: 'solution(list(range(100000, 0, -1)))', expect: 'list(range(1, 100001))', name: 'big input', hidden: true }
    ],
    hint: 'One built-in call that returns a list; not the method on the list.',
    solution: 'def solution(A):\n    return sorted(A)\n',
    walk: 'sorted(A) builds a fresh list, sorts it and returns it, so the caller still has the original A. Writing A.sort() and then return A would fail the test that checks the original. Sorting 100,000 items is fast enough for Codility.',
    complexity: 'O(N log N)' },

  /* ---------------------------------------------------------------- 18 */
  { topic: 'basics',
    id: 'basics-18',
    title: 'Looping over a string',
    idea: 'A string is a row of characters. for ch in S: visits each character, and ch == C compares two characters.',
    brief: 'You get a string S and a string C of exactly one character. Return how many times C appears in S, using a loop; S may be empty. S has up to 100,000 characters.',
    fn: 'solution',
    sig: 'def solution(S, C)',
    starter: 'def solution(S, C):\n    # your code here\n    pass\n',
    examples: [
      { in: "solution('banana', 'a')", out: '3' },
      { in: "solution('banana', 'z')", out: '0' }
    ],
    tests: [
      { call: "solution('banana', 'a')", expect: '3' },
      { call: "solution('banana', 'z')", expect: '0', name: 'not there' },
      { call: "solution('', 'a')", expect: '0', name: 'empty' },
      { call: "solution('a', 'a')", expect: '1', name: 'one character' },
      { call: "solution('aaaa', 'a')", expect: '4', name: 'all matches' },
      { call: "solution('Aa', 'a')", expect: '1', name: 'case matters' },
      { call: "solution('ab' * 50000, 'a')", expect: '50000', name: 'big input', hidden: true }
    ],
    hint: 'count = 0, then for ch in S: add one when ch == C.',
    solution: 'def solution(S, C):\n    count = 0\n    for ch in S:\n        if ch == C:\n            count += 1\n    return count\n',
    walk: 'The loop looks at every character once and adds one to count when it matches. An empty string means the loop body never runs and count stays 0. Upper and lower case are different characters, so A does not match a.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 19 */
  { topic: 'basics',
    id: 'basics-19',
    title: 'Numbers to text and back',
    idea: 'str(N) turns a number into its digits as text. Loop over that text to see one digit at a time.',
    brief: 'You get a whole number N of 0 or more. Return the sum of its digits; 493 gives 4 + 9 + 3, which is 16.',
    fn: 'solution',
    sig: 'def solution(N)',
    starter: 'def solution(N):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(493)', out: '16' },
      { in: 'solution(0)', out: '0' }
    ],
    tests: [
      { call: 'solution(493)', expect: '16' },
      { call: 'solution(0)', expect: '0', name: 'zero' },
      { call: 'solution(7)', expect: '7', name: 'one digit' },
      { call: 'solution(1000)', expect: '1', name: 'zeros inside' },
      { call: 'solution(99)', expect: '18', name: 'carry' },
      { call: 'solution(10 ** 18)', expect: '1', name: 'nineteen digits' },
      { call: "solution(int('9' * 4000))", expect: '36000', name: 'big input', hidden: true }
    ],
    hint: 'for ch in str(N): and add int(ch), the digit turned back into a number, to a running total.',
    solution: 'def solution(N):\n    total = 0\n    for ch in str(N):\n        total += int(ch)\n    return total\n',
    walk: 'str(493) is the text \'493\', and looping over it gives the characters \'4\', \'9\', \'3\'. int(ch) turns each character back into a number so it can be added. Adding the characters without int would glue text together instead.',
    complexity: 'O(number of digits)' },

  /* ---------------------------------------------------------------- 20 */
  { topic: 'basics',
    id: 'basics-20',
    title: 'Counting with a dict',
    idea: 'A dict maps keys to values, like {3: 2, 1: 1}. To count, write d[x] = d.get(x, 0) + 1.',
    brief: 'You get a list of whole numbers A. Return a dict where each distinct value of A is a key and its value is how many times it appears; for an empty list return an empty dict. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 3])', out: '{3: 2, 1: 1}' },
      { in: 'solution([])', out: '{}' }
    ],
    tests: [
      { call: 'solution([3, 1, 3])', expect: '{3: 2, 1: 1}' },
      { call: 'solution([])', expect: '{}', name: 'empty' },
      { call: 'solution([5])', expect: '{5: 1}', name: 'one element' },
      { call: 'solution([2, 2, 2])', expect: '{2: 3}', name: 'all the same' },
      { call: 'solution([-1, 0, -1, 0, 1])', expect: '{-1: 2, 0: 2, 1: 1}', name: 'negatives and zero' },
      { call: 'solution([1, 2, 3])', expect: '{1: 1, 2: 1, 3: 1}', name: 'all distinct' },
      { call: 'solution([i % 100 for i in range(100000)])', expect: '{i: 1000 for i in range(100)}', name: 'big input', hidden: true }
    ],
    hint: 'd = {} before the loop; inside it d[x] = d.get(x, 0) + 1; return d after.',
    solution: 'def solution(A):\n    d = {}\n    for x in A:\n        d[x] = d.get(x, 0) + 1\n    return d\n',
    walk: 'The dict starts empty. For each x, d.get(x, 0) reads the count so far, 0 the first time, and we store that plus one under the key x. d[x] on a missing key crashes, but d.get(x, 0) does not.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 21 */
  { topic: 'basics',
    id: 'basics-21',
    title: 'Looping over a dict',
    idea: 'for value, count in d.items(): visits every key of a dict together with its value.',
    brief: 'You get a list of whole numbers A. Return how many distinct values appear exactly once in A; for an empty list return 0. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # last time: d[x] = d.get(x, 0) + 1 built the counts\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 3, 2])', out: '2' },
      { in: 'solution([5, 5, 5])', out: '0' }
    ],
    tests: [
      { call: 'solution([3, 1, 3, 2])', expect: '2' },
      { call: 'solution([5, 5, 5])', expect: '0', name: 'all repeated' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([7])', expect: '1', name: 'one element' },
      { call: 'solution([-1, 0, -1, 0, 1])', expect: '1', name: 'negatives and zero' },
      { call: 'solution([1, 2, 3])', expect: '3', name: 'all distinct' },
      { call: 'solution(list(range(100000)) + [0])', expect: '99999', name: 'big input', hidden: true },
      { call: 'solution([i % 100 for i in range(100000)])', expect: '0', name: 'big input, all repeated', hidden: true }
    ],
    hint: 'Build the counts as last time, then loop over d.items() and add one for every count that is 1.',
    solution: 'def solution(A):\n    d = {}\n    for x in A:\n        d[x] = d.get(x, 0) + 1\n    result = 0\n    for value, count in d.items():\n        if count == 1:\n            result += 1\n    return result\n',
    walk: 'First pass: count every value into d. Second pass: walk the dict with .items() and add one for each entry whose count is 1. A dict loop visits each distinct value once, so both passes together are still one quick walk.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 22 */
  { topic: 'basics',
    id: 'basics-22',
    title: 'The most common value',
    idea: 'Keep the best entry so far and replace it whenever you find a better one. That is called a running best.',
    brief: 'You get a non-empty list of whole numbers A. Return the value that appears most often; if several values tie, return the smallest of them. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # last time: a loop over d.items() visited every value with its count\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([3, 1, 3, 2])', out: '3' },
      { in: 'solution([3, 1, 3, 1])', out: '1' }
    ],
    tests: [
      { call: 'solution([3, 1, 3, 2])', expect: '3' },
      { call: 'solution([3, 1, 3, 1])', expect: '1', name: 'tie, smallest wins' },
      { call: 'solution([7])', expect: '7', name: 'one element' },
      { call: 'solution([5, 4, 3])', expect: '3', name: 'all tie' },
      { call: 'solution([-2, -2, 9, 9, 9])', expect: '9', name: 'negatives' },
      { call: 'solution([0, 0, 1])', expect: '0', name: 'zero wins' },
      { call: 'solution(list(range(100000)) + [99999])', expect: '99999', name: 'big input', hidden: true },
      { call: 'solution([i % 100 for i in range(100000)])', expect: '0', name: 'big input, all tie', hidden: true }
    ],
    hint: 'Build the counts, then loop over d.items() and replace the best when count is higher, or equal with a smaller value.',
    solution: 'def solution(A):\n    d = {}\n    for x in A:\n        d[x] = d.get(x, 0) + 1\n    best = None\n    best_count = 0\n    for value, count in d.items():\n        if count > best_count or (count == best_count and value < best):\n            best = value\n            best_count = count\n    return best\n',
    walk: 'First count every value into d, then walk d.items(). We replace the best when the count is strictly higher, or when it is equal and the value is smaller, which is the tie rule. best starts as None with count 0, so the first entry always wins and we never compare a value with None.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 23 */
  { topic: 'basics',
    id: 'basics-23',
    title: 'set: distinct values',
    idea: 'set(A) keeps each value once and drops the repeats. So len(set(A)) is the number of distinct values.',
    brief: 'You get a list of whole numbers A. Return how many distinct values it has; for an empty list return 0. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'def solution(A):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([2, 1, 1, 2, 3, 1])', out: '3' },
      { in: 'solution([])', out: '0' }
    ],
    tests: [
      { call: 'solution([2, 1, 1, 2, 3, 1])', expect: '3' },
      { call: 'solution([])', expect: '0', name: 'empty' },
      { call: 'solution([4])', expect: '1', name: 'one element' },
      { call: 'solution([5, 5, 5, 5])', expect: '1', name: 'all the same' },
      { call: 'solution([-1, 1, 0])', expect: '3', name: 'negatives and zero' },
      { call: 'solution([i % 1000 for i in range(100000)])', expect: '1000', name: 'big input', hidden: true },
      { call: 'solution(list(range(100000)))', expect: '100000', name: 'big input, all distinct', hidden: true }
    ],
    hint: 'Turn the list into a set and take its length.',
    solution: 'def solution(A):\n    return len(set(A))\n',
    walk: 'set(A) throws away repeats, and len counts what is left. A set has no order and no duplicates. Checking x in a set is one quick lookup, while x in a list scans every element, and that matters in the last lessons.',
    complexity: 'O(N)' },

  /* ---------------------------------------------------------------- 24 */
  { topic: 'basics',
    id: 'basics-24',
    title: 'Swapping two names',
    idea: 'A, B = B, A swaps two names in one line. Python builds the pair (B, A) and unpacks it into A and B.',
    brief: 'You get two numbers A and B. Return a list of the two numbers in swapped order, [B, A]. Do it by swapping the names with A, B = B, A and then returning the list.',
    fn: 'solution',
    sig: 'def solution(A, B)',
    starter: 'def solution(A, B):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution(1, 2)', out: '[2, 1]' },
      { in: 'solution(5, 5)', out: '[5, 5]' }
    ],
    tests: [
      { call: 'solution(1, 2)', expect: '[2, 1]' },
      { call: 'solution(5, 5)', expect: '[5, 5]', name: 'equal' },
      { call: 'solution(0, -3)', expect: '[-3, 0]', name: 'zero and negative' },
      { call: 'solution(-1, -2)', expect: '[-2, -1]', name: 'both negative' },
      { call: 'solution(2.5, 1)', expect: '[1, 2.5]', name: 'float' },
      { call: 'solution(10 ** 18, 1)', expect: '[1, 10 ** 18]', name: 'big input', hidden: true }
    ],
    hint: 'A, B = B, A on one line, then return [A, B].',
    solution: 'def solution(A, B):\n    A, B = B, A\n    return [A, B]\n',
    walk: 'The right side B, A is worked out first into a pair, called a tuple, then the two values are unpacked into A and B. Without this trick you would need a temporary name. Swapping two list elements works the same way: A[i], A[j] = A[j], A[i].',
    complexity: 'O(1)' },

  /* ---------------------------------------------------------------- 25 */
  { topic: 'basics',
    id: 'basics-25',
    title: 'Nested loops: every pair',
    idea: 'A loop inside a loop visits every pair of positions. For N items that is about N * N / 2 pairs, which is slow.',
    brief: 'You get a list of whole numbers A and a number K. Count the pairs of positions i < j where A[i] + A[j] equals K, using two nested loops, and return the count. This is too slow for 100,000 items, so there is no big test here; the next lesson fixes that.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 4], 5)', out: '2' },
      { in: 'solution([2, 2, 2], 4)', out: '3' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 4], 5)', expect: '2' },
      { call: 'solution([2, 2, 2], 4)', expect: '3', name: 'all equal' },
      { call: 'solution([], 5)', expect: '0', name: 'empty' },
      { call: 'solution([5], 10)', expect: '0', name: 'one element, no pair' },
      { call: 'solution([1, 1, 2], 3)', expect: '2', name: 'repeated value' },
      { call: 'solution([-1, 1, 0], 0)', expect: '1', name: 'negatives' },
      { call: 'solution([1, 2, 3], 10)', expect: '0', name: 'no match' },
      { call: 'solution([1] * 500, 2)', expect: '500 * 499 // 2', name: 'medium input', hidden: true }
    ],
    hint: 'Outer loop over i, inner loop over j starting at i + 1, add one when A[i] + A[j] == K.',
    solution: 'def solution(A, K):\n    count = 0\n    for i in range(len(A)):\n        for j in range(i + 1, len(A)):\n            if A[i] + A[j] == K:\n                count += 1\n    return count\n',
    walk: 'The inner loop starts at i + 1, so each pair is seen once and a position is never paired with itself. For 100,000 items that is about 5,000,000,000 checks, far more than the 10 second budget allows. Whenever you write a loop inside a loop, ask whether the inner loop could be a lookup instead.',
    complexity: 'O(N^2)' },

  /* ---------------------------------------------------------------- 26 */
  { topic: 'basics',
    id: 'basics-26',
    title: 'One pass with a lookup instead of an inner loop',
    idea: 'Replace the inner loop with a dict lookup. For each x, look up its partner K - x in the values seen so far.',
    brief: 'The same task: count the pairs of positions i < j with A[i] + A[j] equal to K, but in one pass. Keep a dict of counts of the values seen so far; for each x add the count of K - x to the answer, then record x. A has up to 100,000 elements.',
    fn: 'solution',
    sig: 'def solution(A, K)',
    starter: 'def solution(A, K):\n    # last time: two loops, one inside the other\n    # this time: one loop, and a dict of what you have seen so far\n    # your code here\n    pass\n',
    examples: [
      { in: 'solution([1, 2, 3, 4], 5)', out: '2' },
      { in: 'solution([2, 2, 2], 4)', out: '3' }
    ],
    tests: [
      { call: 'solution([1, 2, 3, 4], 5)', expect: '2' },
      { call: 'solution([2, 2, 2], 4)', expect: '3', name: 'all equal' },
      { call: 'solution([], 5)', expect: '0', name: 'empty' },
      { call: 'solution([5], 10)', expect: '0', name: 'one element, no pair' },
      { call: 'solution([1, 1, 2], 3)', expect: '2', name: 'repeated value' },
      { call: 'solution([-1, 1, 0], 0)', expect: '1', name: 'negatives' },
      { call: 'solution([1, 2, 3], 10)', expect: '0', name: 'no match' },
      { call: 'solution([1] * 100000, 2)', expect: '100000 * 99999 // 2', name: 'big input', hidden: true },
      { call: 'solution([i % 1000 for i in range(100000)], 999)', expect: '500 * 100 * 100', name: 'big input, mixed', hidden: true },
      { call: 'solution(list(range(100000)), -1)', expect: '0', name: 'big input, no pairs', hidden: true }
    ],
    hint: 'seen = {} and count = 0; for each x: count += seen.get(K - x, 0), then seen[x] = seen.get(x, 0) + 1.',
    solution: 'def solution(A, K):\n    seen = {}\n    count = 0\n    for x in A:\n        count += seen.get(K - x, 0)\n        seen[x] = seen.get(x, 0) + 1\n    return count\n',
    walk: 'When we reach x, every earlier element is already in seen, and each earlier copy of K - x makes one pair with x. Then we record x so later elements can pair with it. A dict lookup takes about the same time whatever its size, so 100,000 items take 100,000 steps instead of five billion.',
    complexity: 'O(N)' }

  );
})();
