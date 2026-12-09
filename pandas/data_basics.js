/* pandas Trainer — topic "basics": Series & DataFrames (22 lessons, one new thing each). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Shared inputs, built once per lesson before the learner's code runs (np and pd are pre-imported).
  var BASE = 'DF1 = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\n' +
    'DF2 = pd.DataFrame({"name": ["Ann", "Bob", "Cy"], "age": [31, 25, 40], "score": [88.5, 79.25, 92.0]})\n' +
    'DF_LBL = pd.DataFrame({"v": [10, 20]}, index=["x", "y"])\n' +
    'rng = np.random.default_rng(0)\n';
  var SIZES = BASE + 'DF_ONE = pd.DataFrame({"x": [1, 2, 3, 4, 5]})\n' +
    'DF_NOROWS = pd.DataFrame({"a": [], "b": []})\n' +
    'DF_BIG = pd.DataFrame(rng.integers(0, 10, size=(200, 4)))\n';
  var TEN = BASE + 'DF10 = pd.DataFrame({"k": list(range(10)), "sq": [i * i for i in range(10)]})\n' +
    'H2 = pd.DataFrame({"k": [0, 1], "sq": [0, 1]})\n' +
    'T2 = pd.DataFrame({"k": [8, 9], "sq": [64, 81]}, index=[8, 9])\n' +
    'H1 = pd.DataFrame({"k": [0], "sq": [0]})\n' +
    'T1 = pd.DataFrame({"k": [9], "sq": [81]}, index=[9])\n' +
    'EMPTY10 = DF10.iloc[0:0]\n';
  var SORTED = BASE + 'BY_AGE = pd.DataFrame({"name": ["Bob", "Ann", "Cy"], "age": [25, 31, 40], "score": [79.25, 88.5, 92.0]}, index=[1, 0, 2])\n' +
    'BY_SCORE_DESC = pd.DataFrame({"name": ["Cy", "Ann", "Bob"], "age": [40, 31, 25], "score": [92.0, 88.5, 79.25]}, index=[2, 0, 1])\n' +
    'BY_NAME_DESC = pd.DataFrame({"name": ["Cy", "Bob", "Ann"], "age": [40, 25, 31], "score": [92.0, 79.25, 88.5]}, index=[2, 1, 0])\n' +
    'NEG = pd.DataFrame({"t": [3, -5, 0, -1]})\n' +
    'NEG_ASC = pd.DataFrame({"t": [-5, -1, 0, 3]}, index=[1, 3, 2, 0])\n' +
    'NEG_DESC = pd.DataFrame({"t": [3, 0, -1, -5]}, index=[0, 2, 3, 1])\n';
  window.LESSONS.push(

  { topic: 'basics', id: 'basics-01', title: 'A list becomes a Series',
    idea: 'pd.Series(L) turns a list into a Series. A Series is one column of values, each with a label 0, 1, 2, ...',
    brief: 'L is a list. Return it as a Series. Keep the default labels 0, 1, 2, ...', fn: 'solution', sig: 'def solution(L)',
    starter: 'import pandas as pd\n\ndef solution(L):\n    # your code here\n    pass\n',
    setup: 'L1 = list(range(100))\n',
    examples: [{ in: 'solution([1, 2, 3])', out: 'pd.Series([1, 2, 3])' }, { in: 'list(solution([5, 7]).index)', out: '[0, 1]' }],
    tests: [
      { call: 'solution([1, 2, 3])', expect: 'pd.Series([1, 2, 3])' },
      { call: 'type(solution([1, 2]))', expect: 'pd.Series', name: 'returns a Series' },
      { call: 'list(solution([5, 7]).index)', expect: '[0, 1]', name: 'default labels' },
      { call: 'solution(["x", "y", "z"])', expect: 'pd.Series(["x", "y", "z"])', name: 'strings' },
      { call: 'len(solution([]))', expect: '0', name: 'empty', hidden: true },
      { call: 'solution(L1)', expect: 'pd.Series(L1)', name: '100 values', hidden: true }
    ],
    hint: 'pd.Series(L) is the whole answer.',
    solution: 'import pandas as pd\n\ndef solution(L):\n    return pd.Series(L)\n',
    walk: 'pd.Series copies the list into a Series. Each value gets a label; with nothing else given, the labels are 0, 1, 2, ... Every column of a DataFrame is a Series.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-02', title: 'Your own labels with index=',
    idea: 'pd.Series(L, index=labels) gives each value your own label instead of 0, 1, 2.',
    brief: 'L and labels are lists of the same length. Return a Series of the values in L, labelled by labels.', fn: 'solution', sig: 'def solution(L, labels)',
    starter: 'import pandas as pd\n\ndef solution(L, labels):\n    # pd.Series(L, index=...)\n    # your code here\n    pass\n',
    examples: [{ in: 'solution([10, 20], ["a", "b"])', out: 'pd.Series([10, 20], index=["a", "b"])' }, { in: 'list(solution([10, 20], ["a", "b"]).index)', out: '["a", "b"]' }],
    tests: [
      { call: 'solution([10, 20, 30], ["a", "b", "c"])', expect: 'pd.Series([10, 20, 30], index=["a", "b", "c"])' },
      { call: 'list(solution([10, 20, 30], ["a", "b", "c"]).index)', expect: '["a", "b", "c"]', name: 'labels are the index' },
      { call: 'solution([1.5], ["only"])', expect: 'pd.Series([1.5], index=["only"])', name: 'one value' },
      { call: 'solution([7, 8], [10, 20])', expect: 'pd.Series([7, 8], index=[10, 20])', name: 'number labels' },
      { call: 'solution(["p", "q"], ["u", "v"])', expect: 'pd.Series(["p", "q"], index=["u", "v"])', name: 'string values', hidden: true },
      { call: 'len(solution([], []))', expect: '0', name: 'empty', hidden: true }
    ],
    hint: 'Pass index=labels when you build the Series.',
    solution: 'import pandas as pd\n\ndef solution(L, labels):\n    return pd.Series(L, index=labels)\n',
    walk: 'index= sets the labels, one per value. The labels can be words or numbers. They stay with their values from now on.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-03', title: 'Look up one value by label',
    idea: 's[label] gives the value stored at that label, like a dict lookup.',
    brief: 's is a Series with labels. Return the single value stored at the label key.', fn: 'solution', sig: 'def solution(s, key)',
    starter: 'import pandas as pd\n\ndef solution(s, key):\n    # your code here\n    pass\n',
    setup: 'S1 = pd.Series([10, 20, 30], index=["a", "b", "c"])\n' +
      'S_ONE = pd.Series([1.5], index=["only"])\n' +
      'S_TXT = pd.Series(["p", "q"], index=["u", "v"])\n' +
      'S_NEG = pd.Series([-4, -8, 2], index=["x", "y", "z"])\n' +
      'S_NUM = pd.Series([7, 8], index=[10, 20])\n',
    examples: [{ in: 'solution(pd.Series([10, 20, 30], index=["a", "b", "c"]), "b")', out: '20' }],
    tests: [
      { call: 'solution(S1, "b")', expect: '20' },
      { call: 'solution(S1, "c")', expect: '30', name: 'last label' },
      { call: 'solution(S_ONE, "only")', expect: '1.5', name: 'one value' },
      { call: 'solution(S_TXT, "v")', expect: '"q"', name: 'string values' },
      { call: 'solution(S_NEG, "y")', expect: '-8', name: 'negative numbers', hidden: true },
      { call: 'solution(S_NUM, 20)', expect: '8', name: 'number labels', hidden: true }
    ],
    hint: 'Square brackets with the key: s[key].',
    solution: 'import pandas as pd\n\ndef solution(s, key):\n    return s[key]\n',
    walk: 's[key] finds the value with that label and returns it. It works like a dict. s.loc[key] does the same and is clearer when the labels are numbers.',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-04', title: 'A dict of lists becomes a DataFrame',
    idea: 'pd.DataFrame(D) makes a table from a dict. Each key is a column name and each list is that column.',
    brief: 'D is a dict of lists, all the same length. Return a DataFrame whose columns are the keys of D.', fn: 'solution', sig: 'def solution(D)',
    starter: 'import pandas as pd\n\ndef solution(D):\n    # your code here\n    pass\n',
    setup: 'D1 = {"a": [1, 2], "b": [3, 4]}\nD2 = {"name": ["Ann", "Bob", "Cy"], "age": [31, 25, 40], "score": [88.5, 79.25, 92.0]}\n',
    examples: [{ in: 'solution({"a": [1, 2], "b": [3, 4]}).shape', out: '(2, 2)' }, { in: 'list(solution({"a": [1, 2], "b": [3, 4]}).columns)', out: '["a", "b"]' }],
    tests: [
      { call: 'solution(D1)', expect: 'pd.DataFrame({"a": [1, 2], "b": [3, 4]})' },
      { call: 'type(solution(D1))', expect: 'pd.DataFrame', name: 'returns a DataFrame' },
      { call: 'list(solution(D1).columns)', expect: '["a", "b"]', name: 'keys become columns' },
      { call: 'solution(D2)', expect: 'pd.DataFrame({"name": ["Ann", "Bob", "Cy"], "age": [31, 25, 40], "score": [88.5, 79.25, 92.0]})', name: 'mixed types' },
      { call: 'solution({"x": [1, 2, 3, 4, 5]}).shape', expect: '(5, 1)', name: 'single column', hidden: true },
      { call: 'solution({"x": []}).shape', expect: '(0, 1)', name: 'empty', hidden: true }
    ],
    hint: 'pd.DataFrame(D) does it all.',
    solution: 'import pandas as pd\n\ndef solution(D):\n    return pd.DataFrame(D)\n',
    walk: 'A DataFrame is a set of columns that share one index. The dict keys name the columns and the lists fill them. The rows get the default labels 0, 1, 2, ...',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-05', title: 'A list of dicts becomes a DataFrame',
    idea: 'pd.DataFrame(R) also takes a list of dicts. Each dict is one row and its keys are the column names.',
    brief: 'R is a list of dicts. Each dict is one row. Return the DataFrame built from R.', fn: 'solution', sig: 'def solution(R)',
    starter: 'import pandas as pd\n\ndef solution(R):\n    # your code here\n    pass\n',
    setup: 'R1 = [{"a": 1, "b": 2}, {"a": 3, "b": 4}]\n' +
      'R2 = [{"a": 1, "b": 2}, {"a": 3}]\n' +
      'R3 = [{"name": "Ann", "age": 31}, {"name": "Bob", "age": 25}, {"name": "Cy", "age": 40}]\n' +
      'R2_EXP = pd.DataFrame({"a": [1, 3], "b": [2.0, np.nan]})\n',
    examples: [{ in: 'solution([{"a": 1, "b": 2}, {"a": 3, "b": 4}]).shape', out: '(2, 2)' }, { in: 'list(solution([{"a": 1, "b": 2}]).columns)', out: '["a", "b"]' }],
    tests: [
      { call: 'solution(R1)', expect: 'pd.DataFrame({"a": [1, 3], "b": [2, 4]})' },
      { call: 'list(solution(R1).columns)', expect: '["a", "b"]', name: 'keys become columns' },
      { call: 'solution(R3)', expect: 'pd.DataFrame({"name": ["Ann", "Bob", "Cy"], "age": [31, 25, 40]})', name: 'strings and numbers' },
      { call: 'solution(R2)', expect: 'R2_EXP', name: 'missing key becomes NaN' },
      { call: 'solution([{"x": 5}]).shape', expect: '(1, 1)', name: 'one row', hidden: true },
      { call: 'solution([]).shape', expect: '(0, 0)', name: 'empty', hidden: true }
    ],
    hint: 'The same call as last lesson, pd.DataFrame(R).',
    solution: 'import pandas as pd\n\ndef solution(R):\n    return pd.DataFrame(R)\n',
    walk: 'pd.DataFrame looks at what you give it. A dict of lists is read column by column; a list of dicts is read row by row. If a row has no value for a key, that cell is NaN (not a number, the empty marker).',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-06', title: 'How big is it: shape',
    idea: 'df.shape is a tuple (rows, columns).',
    brief: 'Return the shape of df as a tuple (rows, columns).', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: SIZES,
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '(3, 2)' }],
    tests: [
      { call: 'solution(DF1)', expect: '(3, 2)' },
      { call: 'solution(DF_ONE)', expect: '(5, 1)', name: 'single column' },
      { call: 'solution(DF_NOROWS)', expect: '(0, 2)', name: 'no rows' },
      { call: 'solution(pd.DataFrame())', expect: '(0, 0)', name: 'empty frame' },
      { call: 'solution(DF_BIG)', expect: '(200, 4)', name: '200 x 4', hidden: true }
    ],
    hint: 'df.shape, no brackets after it.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return df.shape\n',
    walk: 'shape is a plain tuple: df.shape[0] is the row count and df.shape[1] is the column count. Check the shape first when a result looks wrong.',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-07', title: 'How many rows: len',
    idea: 'len(df) is the number of rows.',
    brief: 'Return the number of rows in df as a plain int.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: SIZES,
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '3' }],
    tests: [
      { call: 'solution(DF1)', expect: '3' },
      { call: 'solution(DF_ONE)', expect: '5', name: 'single column' },
      { call: 'solution(DF_NOROWS)', expect: '0', name: 'no rows' },
      { call: 'solution(pd.DataFrame())', expect: '0', name: 'empty frame' },
      { call: 'solution(DF_BIG)', expect: '200', name: '200 rows', hidden: true }
    ],
    hint: 'Plain Python len works on a DataFrame.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return len(df)\n',
    walk: 'len counts rows only, never cells or columns. It is the same number as df.shape[0].',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-08', title: 'The column names',
    idea: 'df.columns holds the column names. Wrap it in list(...) to get a plain Python list.',
    brief: 'Return the column names of df as a plain list, in order.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_NUM = pd.DataFrame([[1, 2], [3, 4]])\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '["a", "b"]' }],
    tests: [
      { call: 'solution(DF1)', expect: '["a", "b"]' },
      { call: 'solution(DF2)', expect: '["name", "age", "score"]', name: 'three columns' },
      { call: 'solution(pd.DataFrame())', expect: '[]', name: 'empty frame' },
      { call: 'solution(DF_NUM)', expect: '[0, 1]', name: 'number column names' },
      { call: 'type(solution(DF1))', expect: 'list', name: 'a plain list', hidden: true },
      { call: 'solution(DF_LBL)', expect: '["v"]', name: 'one column', hidden: true }
    ],
    hint: 'list(df.columns)',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return list(df.columns)\n',
    walk: 'df.columns is an Index object, a list-like thing with extra powers. list() turns it into a normal list you can compare or print. Column names can be strings or numbers.',
    complexity: 'O(c) for c columns' },

  { topic: 'basics', id: 'basics-09', title: 'The row labels',
    idea: 'df.index holds the row labels. Wrap it in list(...) to get a plain Python list.',
    brief: 'Return the row labels of df as a plain list, in order.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # list(df.columns) gave the column names\n    # your code here\n    pass\n',
    setup: BASE + 'DF_NUM = pd.DataFrame([[1, 2], [3, 4]])\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '[0, 1, 2]' }],
    tests: [
      { call: 'solution(DF1)', expect: '[0, 1, 2]' },
      { call: 'solution(DF_LBL)', expect: '["x", "y"]', name: 'string labels' },
      { call: 'solution(pd.DataFrame())', expect: '[]', name: 'empty frame' },
      { call: 'solution(DF_NUM)', expect: '[0, 1]', name: 'default labels' },
      { call: 'type(solution(DF1))', expect: 'list', name: 'a plain list', hidden: true },
      { call: 'solution(DF2.tail(1))', expect: '[2]', name: 'one row', hidden: true }
    ],
    hint: 'list(df.index)',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return list(df.index)\n',
    walk: 'df.index is the labels down the left side. Like df.columns it is an Index object, so list() makes it a normal list. Labels can be numbers or words.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-10', title: 'What type is each column: dtypes',
    idea: 'df.dtypes lists the data type of each column (int, float, object for text, bool).',
    brief: 'Return a dict from each column name to its type as text, for example {"t": "object"}. Use dict(df.dtypes.astype(str)).', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_FLAG = pd.DataFrame({"ok": [True, False], "n": [1.0, None]})\n' +
      'TYPES1 = dict(DF1.dtypes.astype(str))\n' +
      'TYPES2 = dict(DF2.dtypes.astype(str))\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1.5, 2.5], "t": ["x", "y"]}))', out: '{"a": "float64", "t": "object"}' }],
    tests: [
      { call: 'solution(DF1)', expect: 'TYPES1', name: 'two int columns' },
      { call: 'solution(DF2)', expect: 'TYPES2', name: 'text, int, float' },
      { call: 'solution(DF_FLAG)', expect: '{"ok": "bool", "n": "float64"}', name: 'bool and a missing value' },
      { call: 'solution(pd.DataFrame())', expect: '{}', name: 'empty frame' },
      { call: 'solution(pd.DataFrame({"m": [1, 2.5]}))', expect: '{"m": "float64"}', name: 'int and float mix', hidden: true },
      { call: 'type(solution(DF1)["a"])', expect: 'str', name: 'values are strings', hidden: true }
    ],
    hint: 'df.dtypes is a Series labelled by column name; dict() turns a Series into a dict.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return dict(df.dtypes.astype(str))\n',
    walk: 'Every column has one type. Whole numbers are int, decimals are float, text is object, True/False is bool. A column with a missing value becomes float.',
    complexity: 'O(c) for c columns' },

  { topic: 'basics', id: 'basics-11', title: 'The first rows: head',
    idea: 'df.head(n) returns the first n rows. The row labels do not change.',
    brief: 'Return the first n rows of df as a DataFrame.', fn: 'solution', sig: 'def solution(df, n)',
    starter: 'import pandas as pd\n\ndef solution(df, n):\n    # your code here\n    pass\n',
    setup: TEN,
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3, 4]}), 2)', out: 'pd.DataFrame({"a": [1, 2]})' }],
    tests: [
      { call: 'solution(DF10, 2)', expect: 'H2' },
      { call: 'solution(DF10, 1)', expect: 'H1', name: 'one row' },
      { call: 'list(solution(DF10, 3).index)', expect: '[0, 1, 2]', name: 'labels kept' },
      { call: 'solution(DF10, 20)', expect: 'DF10', name: 'n larger than the frame' },
      { call: 'solution(DF10, 0)', expect: 'EMPTY10', name: 'n is zero', hidden: true },
      { call: 'solution(DF2, 2)', expect: 'pd.DataFrame({"name": ["Ann", "Bob"], "age": [31, 25], "score": [88.5, 79.25]})', name: 'mixed columns', hidden: true }
    ],
    hint: 'df.head(n)',
    solution: 'import pandas as pd\n\ndef solution(df, n):\n    return df.head(n)\n',
    walk: 'head is the quick look at the top of a table. It cuts off the rows after n and keeps the labels. Ask for more rows than there are and you get the whole frame.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-12', title: 'The last rows: tail',
    idea: 'df.tail(n) returns the last n rows. The row labels do not change.',
    brief: 'Return the last n rows of df as a DataFrame.', fn: 'solution', sig: 'def solution(df, n)',
    starter: 'import pandas as pd\n\ndef solution(df, n):\n    # df.head(n) gave the first rows\n    # your code here\n    pass\n',
    setup: TEN,
    examples: [{ in: 'list(solution(pd.DataFrame({"a": [1, 2, 3, 4]}), 2).index)', out: '[2, 3]' }],
    tests: [
      { call: 'solution(DF10, 2)', expect: 'T2' },
      { call: 'solution(DF10, 1)', expect: 'T1', name: 'one row' },
      { call: 'list(solution(DF10, 3).index)', expect: '[7, 8, 9]', name: 'labels kept' },
      { call: 'solution(DF10, 20)', expect: 'DF10', name: 'n larger than the frame' },
      { call: 'solution(DF10, 0)', expect: 'EMPTY10', name: 'n is zero', hidden: true },
      { call: 'solution(DF2, 2)', expect: 'pd.DataFrame({"name": ["Bob", "Cy"], "age": [25, 40], "score": [79.25, 92.0]}, index=[1, 2])', name: 'mixed columns', hidden: true }
    ],
    hint: 'df.tail(n)',
    solution: 'import pandas as pd\n\ndef solution(df, n):\n    return df.tail(n)\n',
    walk: 'tail is head for the bottom of the table. The labels stay, so tail(2) of a 10-row frame has labels 8 and 9.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-13', title: 'One column is a Series',
    idea: 'df[col] picks one column and returns it as a Series. The Series keeps the row labels.',
    brief: 'Return the column named col from df, as a Series.', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2], "b": [3, 4]}), "b")', out: 'pd.Series([3, 4])' }],
    tests: [
      { call: 'solution(DF2, "age")', expect: 'pd.Series([31, 25, 40])' },
      { call: 'type(solution(DF2, "name"))', expect: 'pd.Series', name: 'returns a Series' },
      { call: 'list(solution(DF2, "name"))', expect: '["Ann", "Bob", "Cy"]', name: 'text column' },
      { call: 'solution(DF_LBL, "v")', expect: 'pd.Series([10, 20], index=["x", "y"])', name: 'keeps string labels' },
      { call: 'float(solution(DF2, "score").sum())', expect: '259.75', name: 'can do maths on it', hidden: true },
      { call: 'solution(DF1.head(1), "a")', expect: 'pd.Series([1])', name: 'one row', hidden: true }
    ],
    hint: 'Square brackets with the column name: df[col].',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df[col]\n',
    walk: 'A DataFrame is a set of Series that share an index. df[col] hands you one of them, labels included. You can sum it, sort it, or look values up by label.',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-14', title: 'The raw numbers: to_numpy',
    idea: 'df.to_numpy() returns the data as a 2-D NumPy array, with no labels and no column names.',
    brief: 'Return the contents of df as a NumPy array of shape (rows, columns).', fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nimport pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_F = pd.DataFrame({"x": [0.5, 1.5], "y": [2.5, 3.5]})\n' +
      'DF2_ARR = np.array([["Ann", 31, 88.5], ["Bob", 25, 79.25], ["Cy", 40, 92.0]], dtype=object)\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2], "b": [3, 4]}))', out: 'np.array([[1, 3], [2, 4]])' }],
    tests: [
      { call: 'solution(DF1)', expect: 'np.array([[1, 4], [2, 5], [3, 6]])' },
      { call: 'type(solution(DF1))', expect: 'np.ndarray', name: 'returns an ndarray' },
      { call: 'solution(DF1).shape', expect: '(3, 2)', name: 'shape is rows by columns' },
      { call: 'solution(DF_F)', expect: 'np.array([[0.5, 2.5], [1.5, 3.5]])', name: 'floats' },
      { call: 'solution(DF2)', expect: 'DF2_ARR', name: 'mixed types give object dtype', hidden: true },
      { call: 'solution(pd.DataFrame({"a": []})).shape', expect: '(0, 1)', name: 'no rows', hidden: true }
    ],
    hint: 'df.to_numpy()',
    solution: 'import numpy as np\nimport pandas as pd\n\ndef solution(df):\n    return df.to_numpy()\n',
    walk: 'Under every DataFrame sits a NumPy array. to_numpy() gives it to you, one array row per table row, and drops the labels. If columns have different types the array has object dtype.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-15', title: 'Rename columns with a dict',
    idea: 'df.rename(columns={"old": "new"}) returns a copy with those columns renamed.',
    brief: 'mapping is a dict from old name to new name. Return a copy of df with its columns renamed by mapping.', fn: 'solution', sig: 'def solution(df, mapping)',
    starter: 'import pandas as pd\n\ndef solution(df, mapping):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'list(solution(pd.DataFrame({"a": [1], "b": [2]}), {"a": "x"}).columns)', out: '["x", "b"]' }],
    tests: [
      { call: 'solution(DF1, {"a": "x"})', expect: 'pd.DataFrame({"x": [1, 2, 3], "b": [4, 5, 6]})' },
      { call: 'list(solution(DF1, {"a": "x", "b": "y"}).columns)', expect: '["x", "y"]', name: 'rename both' },
      { call: 'solution(DF2, {"name": "who", "score": "pts"})', expect: 'pd.DataFrame({"who": ["Ann", "Bob", "Cy"], "age": [31, 25, 40], "pts": [88.5, 79.25, 92.0]})', name: 'keeps column order' },
      { call: 'solution(DF1, {"zzz": "q"})', expect: 'DF1', name: 'unknown name is ignored' },
      { call: 'solution(DF1, {})', expect: 'DF1', name: 'empty mapping', hidden: true },
      { call: '(solution(DF1, {"a": "x"}), list(DF1.columns))[1]', expect: '["a", "b"]', name: 'original is unchanged', hidden: true }
    ],
    hint: 'Pass the dict as columns=mapping.',
    solution: 'import pandas as pd\n\ndef solution(df, mapping):\n    return df.rename(columns=mapping)\n',
    walk: 'rename changes only the names in the dict. Column order and the original frame stay as they were. Use columns=, because the first argument would rename the row labels instead.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-16', title: 'A column as the index: set_index',
    idea: 'df.set_index(col) moves a column out of the table and uses its values as the row labels.',
    brief: 'Return a copy of df whose row labels are the values of column col. That column is no longer a column.', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # your code here\n    pass\n',
    setup: BASE + 'IDX_A = pd.DataFrame({"b": [4, 5, 6]}, index=[1, 2, 3])\n' +
      'IDX_NAME = pd.DataFrame({"age": [31, 25, 40], "score": [88.5, 79.25, 92.0]}, index=["Ann", "Bob", "Cy"])\n',
    examples: [{ in: 'list(solution(pd.DataFrame({"id": [7, 8], "v": [1, 2]}), "id").index)', out: '[7, 8]' }],
    tests: [
      { call: 'solution(DF1, "a")', expect: 'IDX_A' },
      { call: 'list(solution(DF1, "a").columns)', expect: '["b"]', name: 'column leaves the table' },
      { call: 'solution(DF2, "name")', expect: 'IDX_NAME', name: 'text labels' },
      { call: 'list(solution(DF2, "name").index)', expect: '["Ann", "Bob", "Cy"]', name: 'values become labels' },
      { call: 'solution(DF1.head(1), "b")', expect: 'pd.DataFrame({"a": [1]}, index=[4])', name: 'one row', hidden: true },
      { call: '(solution(DF1, "a"), list(DF1.columns))[1]', expect: '["a", "b"]', name: 'original is unchanged', hidden: true }
    ],
    hint: 'df.set_index(col)',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df.set_index(col)\n',
    walk: 'set_index takes the column out and puts its values on the left as labels. The frame has one column less. It returns a new frame; the original is untouched.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-17', title: 'Labels back into a column: reset_index',
    idea: 'df.reset_index() moves the row labels back in as the first column and sets the labels to 0, 1, 2, ...',
    brief: 'df has a named index. Return a copy with that index as the first column and fresh labels 0, 1, 2, ...', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # the reverse of set_index\n    # your code here\n    pass\n',
    setup: BASE + 'IDX_A = DF1.set_index("a")\n' +
      'IDX_NAME = DF2.set_index("name")\n' +
      'IDX_AGE = DF2.set_index("age")\n' +
      'BACK_AGE = pd.DataFrame({"age": [31, 25, 40], "name": ["Ann", "Bob", "Cy"], "score": [88.5, 79.25, 92.0]})\n',
    examples: [{ in: 'list(solution(pd.DataFrame({"v": [1, 2]}, index=pd.Index([7, 8], name="id"))).columns)', out: '["id", "v"]' }],
    tests: [
      { call: 'solution(IDX_A)', expect: 'DF1' },
      { call: 'solution(IDX_NAME)', expect: 'DF2', name: 'undoes set_index' },
      { call: 'list(solution(IDX_NAME).index)', expect: '[0, 1, 2]', name: 'labels are 0, 1, 2' },
      { call: 'solution(IDX_AGE)', expect: 'BACK_AGE', name: 'the index becomes the first column' },
      { call: 'solution(DF1.head(1).set_index("b"))', expect: 'pd.DataFrame({"b": [4], "a": [1]})', name: 'one row', hidden: true },
      { call: 'solution(DF_LBL)', expect: 'pd.DataFrame({"index": ["x", "y"], "v": [10, 20]})', name: 'unnamed index gets the name index', hidden: true }
    ],
    hint: 'df.reset_index() with no arguments.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return df.reset_index()\n',
    walk: 'reset_index is the reverse of set_index. The labels become the first column, named after the index, and the rows get 0, 1, 2 again. If the index had no name the new column is called "index".',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-18', title: 'Sort rows by a column: sort_values',
    idea: 'df.sort_values(col) returns the rows ordered by that column, smallest first. Row labels move with their rows.',
    brief: 'Return df sorted by column col, smallest first. Keep the original row labels.', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # your code here\n    pass\n',
    setup: SORTED,
    examples: [{ in: 'list(solution(pd.DataFrame({"v": [3, 1, 2]}), "v")["v"])', out: '[1, 2, 3]' }, { in: 'list(solution(pd.DataFrame({"v": [3, 1, 2]}), "v").index)', out: '[1, 2, 0]' }],
    tests: [
      { call: 'solution(DF2, "age")', expect: 'BY_AGE' },
      { call: 'list(solution(DF2, "age").index)', expect: '[1, 0, 2]', name: 'labels move with rows' },
      { call: 'solution(DF2, "name")', expect: 'DF2', name: 'text already in order' },
      { call: 'solution(NEG, "t")', expect: 'NEG_ASC', name: 'negative numbers' },
      { call: 'solution(DF1, "b")', expect: 'DF1', name: 'already sorted', hidden: true },
      { call: 'solution(DF1.head(1), "b")', expect: 'DF1.head(1)', name: 'one row', hidden: true }
    ],
    hint: 'df.sort_values(col)',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df.sort_values(col)\n',
    walk: 'sort_values reorders whole rows by one column, so the other columns and the labels move too. Text sorts in alphabet order. The labels are not renumbered, which is why you see [1, 0, 2].',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-19', title: 'Largest first with ascending=False',
    idea: 'df.sort_values(col, ascending=False) sorts with the largest value first.',
    brief: 'Return df sorted by column col, largest first. Keep the original row labels.', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # sort_values(col) was smallest first\n    # your code here\n    pass\n',
    setup: SORTED,
    examples: [{ in: 'list(solution(pd.DataFrame({"v": [3, 1, 2]}), "v")["v"])', out: '[3, 2, 1]' }],
    tests: [
      { call: 'solution(DF2, "score")', expect: 'BY_SCORE_DESC' },
      { call: 'list(solution(DF2, "score").index)', expect: '[2, 0, 1]', name: 'labels move with rows' },
      { call: 'solution(DF2, "name")', expect: 'BY_NAME_DESC', name: 'text, last letter first' },
      { call: 'solution(NEG, "t")', expect: 'NEG_DESC', name: 'negative numbers' },
      { call: 'solution(DF1, "b")', expect: 'DF1.iloc[::-1]', name: 'flips a sorted frame', hidden: true },
      { call: 'solution(DF1.head(1), "b")', expect: 'DF1.head(1)', name: 'one row', hidden: true }
    ],
    hint: 'Add ascending=False to sort_values.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df.sort_values(col, ascending=False)\n',
    walk: 'ascending=True is the default and means smallest first. ascending=False flips the order. Everything else about sort_values stays the same.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-20', title: 'Sort rows by their labels: sort_index',
    idea: 'df.sort_index() returns the rows ordered by the row labels, not by a column.',
    brief: 'Return df with its rows sorted by the index, smallest label first.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # sort_values sorts by a column; this sorts by the labels\n    # your code here\n    pass\n',
    setup: BASE + 'MIXED = pd.DataFrame({"v": [30, 10, 20]}, index=[2, 0, 1])\n' +
      'MIXED_SORTED = pd.DataFrame({"v": [10, 20, 30]}, index=[0, 1, 2])\n' +
      'ABC = pd.DataFrame({"v": [3, 1, 2]}, index=["c", "a", "b"])\n' +
      'ABC_SORTED = pd.DataFrame({"v": [1, 2, 3]}, index=["a", "b", "c"])\n',
    examples: [{ in: 'list(solution(pd.DataFrame({"v": [30, 10, 20]}, index=[2, 0, 1]))["v"])', out: '[10, 20, 30]' }],
    tests: [
      { call: 'solution(MIXED)', expect: 'MIXED_SORTED' },
      { call: 'solution(ABC)', expect: 'ABC_SORTED', name: 'string labels' },
      { call: 'solution(DF1)', expect: 'DF1', name: 'already in order' },
      { call: 'solution(DF2.sort_values("score"))', expect: 'DF2', name: 'undo a sort_values' },
      { call: 'solution(DF_LBL.tail(1))', expect: 'DF_LBL.tail(1)', name: 'one row', hidden: true },
      { call: 'list(solution(pd.DataFrame({"v": [1, 2, 3]}, index=[5, -5, 0])).index)', expect: '[-5, 0, 5]', name: 'negative labels', hidden: true }
    ],
    hint: 'No column name needed: df.sort_index().',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return df.sort_index()\n',
    walk: 'sort_values looks at a column; sort_index looks at the labels on the left. After a sort_values the labels are mixed up, and sort_index() puts the rows back in their first order.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-21', title: 'Summary numbers: describe',
    idea: 's.describe() returns a Series of summary numbers for a column: count, mean, std, min, 25%, 50%, 75%, max.',
    brief: 'Return df[col].describe(): a Series with the labels count, mean, std, min, 25%, 50%, 75% and max.', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # df[col] is a Series\n    # your code here\n    pass\n',
    setup: BASE + 'DF_R = pd.DataFrame({"x": rng.integers(0, 100, size=50)})\n' +
      'NEG = pd.DataFrame({"t": [-3.0, -1.0, -8.0]})\n' +
      'DESC_AGE = DF2["age"].describe()\n' +
      'DESC_NEG = NEG["t"].describe()\n' +
      'DESC_R = DF_R["x"].describe()\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3]}), "a")["mean"]', out: '2.0' }, { in: 'list(solution(pd.DataFrame({"a": [1, 2, 3]}), "a").index)', out: '["count", "mean", "std", "min", "25%", "50%", "75%", "max"]' }],
    tests: [
      { call: 'solution(DF2, "age")', expect: 'DESC_AGE' },
      { call: 'list(solution(DF2, "age").index)', expect: '["count", "mean", "std", "min", "25%", "50%", "75%", "max"]', name: 'eight labels' },
      { call: 'solution(DF2, "score")["max"]', expect: '92.0', name: 'read one number by label' },
      { call: 'solution(DF1.head(1), "b")["count"]', expect: '1.0', name: 'one row' },
      { call: 'solution(NEG, "t")', expect: 'DESC_NEG', name: 'negative numbers', hidden: true },
      { call: 'solution(DF_R, "x")', expect: 'DESC_R', name: '50 random values', hidden: true }
    ],
    hint: 'df[col].describe()',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df[col].describe()\n',
    walk: 'describe() is the one-call summary of a number column. The result is a Series, so result["mean"] reads one number by its label. std is the standard deviation: how spread out the values are.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-22', title: 'Capstone: a ranked score table',
    idea: 'Nothing new. Use pd.DataFrame with index= and sort_values with ascending=False together.',
    brief: 'names and scores are lists of the same length. Return a DataFrame with columns "name" and "score", with row labels 1, 2, 3, ... in the order given. Sort it by score, highest first, and keep the labels with their rows.', fn: 'solution', sig: 'def solution(names, scores)',
    starter: 'import pandas as pd\n\ndef solution(names, scores):\n    # pd.DataFrame(dict, index=...), then sort_values\n    # your code here\n    pass\n',
    setup: 'NM4 = ["Ann", "Bob", "Cy", "Dee"]\nSC4 = [70, 95, 80, 60]\n' +
      'CAP4 = pd.DataFrame({"name": ["Bob", "Cy", "Ann", "Dee"], "score": [95, 80, 70, 60]}, index=[2, 3, 1, 4])\n' +
      'CAPF = pd.DataFrame({"name": ["Lu", "Kim"], "score": [9.5, 7.25]}, index=[2, 1])\n' +
      'rng = np.random.default_rng(0)\n' +
      'NM50 = ["p" + str(i) for i in range(50)]\n' +
      'SC50 = [int(v) for v in rng.permutation(100)[:50]]\n' +
      'order = sorted(range(50), key=lambda i: -SC50[i])\n' +
      'CAP50 = pd.DataFrame({"name": [NM50[i] for i in order], "score": [SC50[i] for i in order]}, index=[i + 1 for i in order])\n',
    examples: [{ in: 'solution(["Ann", "Bob", "Cy"], [70, 95, 80])', out: 'pd.DataFrame({"name": ["Bob", "Cy", "Ann"], "score": [95, 80, 70]}, index=[2, 3, 1])' }],
    tests: [
      { call: 'solution(NM4, SC4)', expect: 'CAP4' },
      { call: 'list(solution(NM4, SC4).index)', expect: '[2, 3, 1, 4]', name: 'labels start at 1 and follow their rows' },
      { call: 'list(solution(NM4, SC4).columns)', expect: '["name", "score"]', name: 'column names' },
      { call: 'solution(["Kim", "Lu"], [7.25, 9.5])', expect: 'CAPF', name: 'float scores' },
      { call: 'solution(["Solo"], [42])', expect: 'pd.DataFrame({"name": ["Solo"], "score": [42]}, index=[1])', name: 'one row', hidden: true },
      { call: 'solution(NM50, SC50)', expect: 'CAP50', name: '50 rows', hidden: true },
      { call: 'solution([], []).shape', expect: '(0, 2)', name: 'empty lists', hidden: true }
    ],
    hint: 'Use index=range(1, len(names) + 1) when you build the frame, then sort_values("score", ascending=False).',
    solution: 'import pandas as pd\n\ndef solution(names, scores):\n    df = pd.DataFrame({"name": names, "score": scores}, index=range(1, len(names) + 1))\n    return df.sort_values("score", ascending=False)\n',
    walk: 'pd.DataFrame with a dict of lists builds the columns, and index= gives each row a label starting at 1. sort_values with ascending=False puts the top score first. Labels travel with their rows, so each label still points at the right person.',
    complexity: 'O(n log n)', capstone: true }

  );
})();
