(function () {
  window.LESSONS = window.LESSONS || [];
  window.LESSONS.push(
  { topic: 'basics', id: 'basics-01', title: 'A dict becomes a DataFrame',
    idea: 'pd.DataFrame(dict) makes a table: each key is a column.',
    brief: 'Return a DataFrame built from the dict D.', fn: 'solution', sig: 'def solution(D)',
    starter: 'import pandas as pd\n\ndef solution(D):\n    # your code here\n    pass\n',
    setup: 'import pandas as pd\nD1 = {"a": [1, 2], "b": [3, 4]}',
    examples: [{ in: 'solution({"a": [1, 2], "b": [3, 4]}).shape', out: '(2, 2)' }],
    tests: [{ call: 'solution(D1)', expect: 'pd.DataFrame(D1)' }, { call: 'list(solution(D1).columns)', expect: "['a', 'b']" }, { call: 'solution(D1).shape', expect: '(2, 2)' }, { call: 'solution({"x": []}).shape', expect: '(0, 1)', name: 'empty', hidden: true }],
    hint: 'pd.DataFrame(D)', solution: 'import pandas as pd\n\ndef solution(D):\n    return pd.DataFrame(D)\n', walk: 'Keys become column names, lists become the values.', complexity: 'O(n)' });
})();
