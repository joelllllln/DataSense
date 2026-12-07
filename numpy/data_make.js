(function () {
  window.LESSONS = window.LESSONS || [];
  window.LESSONS.push(
  { topic: 'make', id: 'make-01', title: 'A list becomes an array',
    idea: 'np.array(list) turns a Python list into a NumPy array. Arrays do maths on every item at once.',
    brief: 'Return the list A as a NumPy array.', fn: 'solution', sig: 'def solution(A)',
    starter: 'import numpy as np\n\ndef solution(A):\n    # your code here\n    pass\n',
    examples: [{ in: 'solution([1, 2, 3])', out: 'np.array([1, 2, 3])' }],
    tests: [{ call: 'solution([1, 2, 3])', expect: 'np.array([1, 2, 3])' }, { call: 'type(solution([1, 2]))', expect: 'np.ndarray' }, { call: 'solution([])', expect: 'np.array([])', name: 'empty' }, { call: 'solution([1.5, 2.5])', expect: 'np.array([1.5, 2.5])' }, { call: 'solution(list(range(100000))).sum()', expect: '4999950000', name: 'big input', hidden: true }],
    hint: 'np.array(A)', solution: 'import numpy as np\n\ndef solution(A):\n    return np.array(A)\n', walk: 'np.array copies the list into a fixed-type block of numbers.', complexity: 'O(n)' });
})();
