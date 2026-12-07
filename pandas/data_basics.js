/* pandas Trainer — topic "basics": Series & DataFrames (16 lessons). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Shared inputs, built once per lesson before the learner's code runs (np and pd are pre-imported).
  var BASE = 'DF1 = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})\n' +
    'DF2 = pd.DataFrame({"name": ["Ann", "Bob", "Cy"], "age": [31, 25, 40], "score": [88.5, 79.25, 92.0]})\n' +
    'DF_LBL = pd.DataFrame({"v": [10, 20]}, index=["x", "y"])\n' +
    'rng = np.random.default_rng(0)\n';
  window.LESSONS.push(

  { topic: 'basics', id: 'basics-01', title: 'A list becomes a Series',
    idea: 'pd.Series(list) turns a Python list into a Series: a one-column set of values with a label (the index) for each one. The default labels are 0, 1, 2, ...',
    brief: 'Return the list L as a pandas Series. Keep the default index.', fn: 'solution', sig: 'def solution(L)',
    starter: 'import pandas as pd\n\ndef solution(L):\n    # your code here\n    pass\n',
    setup: 'L1 = list(range(100))\n',
    examples: [{ in: 'solution([1, 2, 3])', out: 'pd.Series([1, 2, 3])' }, { in: 'list(solution([5, 7]).index)', out: '[0, 1]' }],
    tests: [
      { call: 'solution([1, 2, 3])', expect: 'pd.Series([1, 2, 3])' },
      { call: 'type(solution([1, 2]))', expect: 'pd.Series', name: 'returns a Series' },
      { call: 'list(solution([5, 7]).index)', expect: '[0, 1]', name: 'default index' },
      { call: 'solution(["x", "y", "z"])', expect: 'pd.Series(["x", "y", "z"])', name: 'strings' },
      { call: 'len(solution([]))', expect: '0', name: 'empty', hidden: true },
      { call: 'solution(L1)', expect: 'pd.Series(L1)', name: '100 values', hidden: true }
    ],
    hint: 'pd.Series(L) is the whole answer.',
    solution: 'import pandas as pd\n\ndef solution(L):\n    return pd.Series(L)\n',
    walk: 'pd.Series copies the list into a Series. Each value gets a label from the index; with no index given, the labels are 0, 1, 2, ... A Series is the building block of every DataFrame column.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-02', title: 'Labels on a Series',
    idea: 'pd.Series(values, index=labels) gives each value your own label instead of 0, 1, 2. Then s[label] looks a value up by its label, like a dict.',
    brief: 'Build a Series from the list L using the list labels as its index. Return the single value stored at the label key.', fn: 'solution', sig: 'def solution(L, labels, key)',
    starter: 'import pandas as pd\n\ndef solution(L, labels, key):\n    # pd.Series(L, index=...)\n    # your code here\n    pass\n',
    examples: [{ in: 'solution([10, 20, 30], ["a", "b", "c"], "b")', out: '20' }],
    tests: [
      { call: 'solution([10, 20, 30], ["a", "b", "c"], "b")', expect: '20' },
      { call: 'solution([10, 20, 30], ["a", "b", "c"], "c")', expect: '30', name: 'last label' },
      { call: 'solution([1.5], ["only"], "only")', expect: '1.5', name: 'one value' },
      { call: 'solution(["p", "q"], ["u", "v"], "v")', expect: '"q"', name: 'string values' },
      { call: 'solution([-4, -8, 2], ["x", "y", "z"], "y")', expect: '-8', name: 'negative numbers', hidden: true },
      { call: 'solution([7, 8], [10, 20], 20)', expect: '8', name: 'number labels', hidden: true }
    ],
    hint: 'Pass index=labels when you build the Series, then index it with square brackets and the key.',
    solution: 'import pandas as pd\n\ndef solution(L, labels, key):\n    s = pd.Series(L, index=labels)\n    return s[key]\n',
    walk: 'The index argument sets the labels, one per value. s[key] finds the row with that label and returns its value. s.loc[key] does the same thing and is the clearer spelling when labels are numbers.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-03', title: 'A dict of lists becomes a DataFrame',
    idea: 'pd.DataFrame(dict) makes a table. Each key is a column name and each list is that column, top to bottom. All lists must have the same length.',
    brief: 'Return a DataFrame built from the dict D. Keys are the column names.', fn: 'solution', sig: 'def solution(D)',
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
    walk: 'A DataFrame is a dict of Series that share one index. Passing a dict of lists is the most common way to build one by hand: keys name the columns, lists fill them, and the rows get the default index 0, 1, 2, ...',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-04', title: 'A list of dicts becomes a DataFrame',
    idea: 'pd.DataFrame(list_of_dicts) also makes a table, but row by row: each dict is one row and its keys are the column names. A key missing from a row becomes NaN.',
    brief: 'Return a DataFrame built from R, a list of dicts where each dict is one row.', fn: 'solution', sig: 'def solution(R)',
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
    hint: 'The same constructor as last lesson, pd.DataFrame(...), accepts a list of row dicts.',
    solution: 'import pandas as pd\n\ndef solution(R):\n    return pd.DataFrame(R)\n',
    walk: 'pd.DataFrame looks at what you give it. A dict of lists is read column by column; a list of dicts is read row by row. The column order follows the order keys first appear. If a row lacks a key, that cell is NaN and the column becomes float.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-05', title: 'How big is it: shape and len',
    idea: 'df.shape is a tuple (rows, columns). len(df) is the number of rows, the same as df.shape[0].',
    brief: 'Return a dict with two keys: "rows" = len(df) and "cols" = the number of columns from df.shape. Both values are plain ints.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_ONE = pd.DataFrame({"x": [1, 2, 3, 4, 5]})\n' +
      'DF_NOROWS = pd.DataFrame({"a": [], "b": []})\n' +
      'DF_BIG = pd.DataFrame(rng.integers(0, 10, size=(200, 4)))\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '{"rows": 3, "cols": 2}' }],
    tests: [
      { call: 'solution(DF1)', expect: '{"rows": 3, "cols": 2}' },
      { call: 'solution(DF_ONE)', expect: '{"rows": 5, "cols": 1}', name: 'single column' },
      { call: 'solution(DF_NOROWS)', expect: '{"rows": 0, "cols": 2}', name: 'no rows' },
      { call: 'solution(pd.DataFrame())', expect: '{"rows": 0, "cols": 0}', name: 'empty frame' },
      { call: 'solution(DF_BIG)', expect: '{"rows": 200, "cols": 4}', name: '200 x 4', hidden: true }
    ],
    hint: 'df.shape[1] is the column count; len(df) counts rows.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return {"rows": len(df), "cols": df.shape[1]}\n',
    walk: 'shape is a plain tuple, so df.shape[0] is rows and df.shape[1] is columns. len works on a DataFrame and counts rows only, never cells. Check the shape first whenever a result looks wrong.',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-06', title: 'Column names and row labels',
    idea: 'df.columns holds the column names and df.index holds the row labels. Both are Index objects; wrap them in list(...) to get a plain Python list.',
    brief: 'Return a tuple of two lists: (list of column names, list of row labels).', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_NUM = pd.DataFrame([[1, 2], [3, 4]])\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]}))', out: '(["a", "b"], [0, 1, 2])' }],
    tests: [
      { call: 'solution(DF1)', expect: '(["a", "b"], [0, 1, 2])' },
      { call: 'solution(DF_LBL)', expect: '(["v"], ["x", "y"])', name: 'string labels' },
      { call: 'solution(DF2)[0]', expect: '["name", "age", "score"]', name: 'three columns' },
      { call: 'solution(pd.DataFrame())', expect: '([], [])', name: 'empty frame' },
      { call: 'solution(DF_NUM)', expect: '([0, 1], [0, 1])', name: 'number column names', hidden: true },
      { call: 'type(solution(DF1)[0])', expect: 'list', name: 'plain lists', hidden: true }
    ],
    hint: 'list(df.columns) and list(df.index).',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return (list(df.columns), list(df.index))\n',
    walk: 'columns and index are the two axes of a DataFrame. They look like lists but are Index objects with extra powers, so convert with list() when you want to compare, print or loop in plain Python. Column names and row labels can be strings or numbers.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-07', title: 'What type is each column: dtypes',
    idea: 'df.dtypes is a Series: one entry per column with its data type (int64, float64, object for text, bool). .astype(str) turns the types into plain strings.',
    brief: 'Return a dict mapping each column name to its dtype as a string, for example {"age": "int64"}. Use dict(df.dtypes.astype(str)).', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: BASE + 'DF_FLAG = pd.DataFrame({"ok": [True, False], "n": [1.0, None]})\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2], "t": ["x", "y"]}))', out: '{"a": "int64", "t": "object"}' }],
    tests: [
      { call: 'solution(DF1)', expect: '{"a": "int64", "b": "int64"}' },
      { call: 'solution(DF2)', expect: '{"name": "object", "age": "int64", "score": "float64"}', name: 'text, int, float' },
      { call: 'solution(DF_FLAG)', expect: '{"ok": "bool", "n": "float64"}', name: 'bool and a missing value' },
      { call: 'solution(pd.DataFrame())', expect: '{}', name: 'empty frame' },
      { call: 'solution(pd.DataFrame({"m": [1, 2.5]}))', expect: '{"m": "float64"}', name: 'int and float mix', hidden: true },
      { call: 'type(solution(DF1)["a"])', expect: 'str', name: 'values are strings', hidden: true }
    ],
    hint: 'df.dtypes is a Series indexed by column name; dict() turns a Series into a dict.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return dict(df.dtypes.astype(str))\n',
    walk: 'Every column has one dtype. Whole numbers are int64, decimals or numbers with a missing value are float64, text is object, True/False is bool. df.dtypes lists them as a Series, astype(str) makes each type a string, and dict() maps column name to type.',
    complexity: 'O(c) for c columns' },

  { topic: 'basics', id: 'basics-08', title: 'First and last rows: head and tail',
    idea: 'df.head(n) returns the first n rows and df.tail(n) returns the last n rows. Both keep the original row labels.',
    brief: 'Return a tuple of two DataFrames: (the first n rows of df, the last n rows of df).', fn: 'solution', sig: 'def solution(df, n)',
    starter: 'import pandas as pd\n\ndef solution(df, n):\n    # your code here\n    pass\n',
    setup: BASE + 'DF10 = pd.DataFrame({"k": list(range(10)), "sq": [i * i for i in range(10)]})\n' +
      'H2 = pd.DataFrame({"k": [0, 1], "sq": [0, 1]})\n' +
      'T2 = pd.DataFrame({"k": [8, 9], "sq": [64, 81]}, index=[8, 9])\n' +
      'H1 = pd.DataFrame({"k": [0], "sq": [0]})\n' +
      'T1 = pd.DataFrame({"k": [9], "sq": [81]}, index=[9])\n' +
      'EMPTY10 = DF10.iloc[0:0]\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 3, 4]}), 2)[0]', out: 'pd.DataFrame({"a": [1, 2]})' }, { in: 'list(solution(pd.DataFrame({"a": [1, 2, 3, 4]}), 2)[1].index)', out: '[2, 3]' }],
    tests: [
      { call: 'solution(DF10, 2)', expect: '(H2, T2)' },
      { call: 'solution(DF10, 1)', expect: '(H1, T1)', name: 'one row each' },
      { call: 'list(solution(DF10, 3)[1].index)', expect: '[7, 8, 9]', name: 'tail keeps labels' },
      { call: 'solution(DF10, 20)', expect: '(DF10, DF10)', name: 'n larger than the frame' },
      { call: 'solution(DF10, 0)', expect: '(EMPTY10, EMPTY10)', name: 'n is zero', hidden: true },
      { call: 'solution(DF2, 2)[1]', expect: 'pd.DataFrame({"name": ["Bob", "Cy"], "age": [25, 40], "score": [79.25, 92.0]}, index=[1, 2])', name: 'mixed columns', hidden: true }
    ],
    hint: 'Return (df.head(n), df.tail(n)).',
    solution: 'import pandas as pd\n\ndef solution(df, n):\n    return (df.head(n), df.tail(n))\n',
    walk: 'head and tail are the quick look at a table. They slice rows and keep the labels, so tail(2) of a 10-row frame has labels 8 and 9. Asking for more rows than exist just returns the whole frame.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-09', title: 'One column is a Series',
    idea: 'df[col] picks one column and gives it back as a Series. The Series keeps the row labels of the frame.',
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
    walk: 'A DataFrame is a set of Series that share an index. df[col] hands you one of them, labels included, so you can sum it, sort it or look values up by label. Note the difference from df[[col]], which keeps a one-column DataFrame.',
    complexity: 'O(1)' },

  { topic: 'basics', id: 'basics-10', title: 'The raw numbers: to_numpy',
    idea: 'df.to_numpy() (or the older df.values) returns the data as a 2-D NumPy array, with no index and no column names.',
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
    walk: 'Under every DataFrame sits a NumPy array. to_numpy() gives it to you, one row per table row, and drops the labels. When columns have different types the array falls back to object dtype, so it is most useful on all-number frames.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-11', title: 'Rename columns with a dict',
    idea: 'df.rename(columns={"old": "new"}) returns a copy with the listed columns renamed. Names not in the dict stay as they are; the original frame is not changed.',
    brief: 'Return a copy of df with its columns renamed using the dict mapping (old name to new name).', fn: 'solution', sig: 'def solution(df, mapping)',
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
    hint: 'rename takes the dict through its columns= argument.',
    solution: 'import pandas as pd\n\ndef solution(df, mapping):\n    return df.rename(columns=mapping)\n',
    walk: 'rename maps old names to new ones and leaves everything else alone, including the column order and the original frame. Pass the dict to columns=, not as the first argument: the first argument would rename the index instead.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-12', title: 'A column as the index: set_index and reset_index',
    idea: 'df.set_index(col) moves a column into the row labels. df.reset_index() does the reverse: the labels come back as the first column and the index returns to 0, 1, 2, ...',
    brief: 'Return a tuple of two DataFrames: (df with col as its index, that result turned back into a normal frame with reset_index()).', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # your code here\n    pass\n',
    setup: BASE + 'IDX_A = pd.DataFrame({"b": [4, 5, 6]}, index=[1, 2, 3])\n' +
      'IDX_NAME = pd.DataFrame({"age": [31, 25, 40], "score": [88.5, 79.25, 92.0]}, index=["Ann", "Bob", "Cy"])\n' +
      'BACK_AGE = pd.DataFrame({"age": [31, 25, 40], "name": ["Ann", "Bob", "Cy"], "score": [88.5, 79.25, 92.0]})\n',
    examples: [{ in: 'list(solution(pd.DataFrame({"id": [7, 8], "v": [1, 2]}), "id")[0].index)', out: '[7, 8]' }, { in: 'list(solution(pd.DataFrame({"id": [7, 8], "v": [1, 2]}), "id")[1].columns)', out: '["id", "v"]' }],
    tests: [
      { call: 'solution(DF1, "a")', expect: '(IDX_A, DF1)' },
      { call: 'list(solution(DF1, "a")[0].columns)', expect: '["b"]', name: 'column leaves the table' },
      { call: 'solution(DF2, "name")[0]', expect: 'IDX_NAME', name: 'text index' },
      { call: 'list(solution(DF2, "name")[1].index)', expect: '[0, 1, 2]', name: 'reset gives 0, 1, 2' },
      { call: 'solution(DF2, "age")[1]', expect: 'BACK_AGE', name: 'reset puts the column first', hidden: true },
      { call: 'solution(DF1.head(1), "b")', expect: '(pd.DataFrame({"a": [1]}, index=[4]), pd.DataFrame({"b": [4], "a": [1]}))', name: 'one row', hidden: true }
    ],
    hint: 'Build the first frame with set_index, then call reset_index() on it for the second.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    a = df.set_index(col)\n    b = a.reset_index()\n    return (a, b)\n',
    walk: 'set_index(col) takes the column out of the table and uses its values as row labels. reset_index() moves the labels back in as the first column and installs a fresh 0, 1, 2 index. Both return new frames; the original is untouched.',
    complexity: 'O(n)' },

  { topic: 'basics', id: 'basics-13', title: 'Sort rows by a column: sort_values',
    idea: 'df.sort_values(col) returns the rows ordered by that column, smallest first. Add ascending=False for largest first. Row labels travel with their rows.',
    brief: 'Return df sorted by column col. If desc is True sort largest first, otherwise smallest first. Keep the original row labels.', fn: 'solution', sig: 'def solution(df, col, desc)',
    starter: 'import pandas as pd\n\ndef solution(df, col, desc):\n    # your code here\n    pass\n',
    setup: BASE + 'BY_AGE = pd.DataFrame({"name": ["Bob", "Ann", "Cy"], "age": [25, 31, 40], "score": [79.25, 88.5, 92.0]}, index=[1, 0, 2])\n' +
      'BY_SCORE_DESC = pd.DataFrame({"name": ["Cy", "Ann", "Bob"], "age": [40, 31, 25], "score": [92.0, 88.5, 79.25]}, index=[2, 0, 1])\n' +
      'BY_NAME_DESC = pd.DataFrame({"name": ["Cy", "Bob", "Ann"], "age": [40, 25, 31], "score": [92.0, 79.25, 88.5]}, index=[2, 1, 0])\n' +
      'NEG = pd.DataFrame({"t": [3, -5, 0, -1]})\n' +
      'NEG_ASC = pd.DataFrame({"t": [-5, -1, 0, 3]}, index=[1, 3, 2, 0])\n',
    examples: [{ in: 'list(solution(pd.DataFrame({"v": [3, 1, 2]}), "v", False)["v"])', out: '[1, 2, 3]' }, { in: 'list(solution(pd.DataFrame({"v": [3, 1, 2]}), "v", True).index)', out: '[0, 2, 1]' }],
    tests: [
      { call: 'solution(DF2, "age", False)', expect: 'BY_AGE' },
      { call: 'solution(DF2, "score", True)', expect: 'BY_SCORE_DESC', name: 'largest first' },
      { call: 'solution(DF2, "name", False)', expect: 'DF2', name: 'text already in order' },
      { call: 'solution(DF2, "name", True)', expect: 'BY_NAME_DESC', name: 'text, largest first' },
      { call: 'solution(NEG, "t", False)', expect: 'NEG_ASC', name: 'negative numbers', hidden: true },
      { call: 'solution(DF1.head(1), "b", True)', expect: 'DF1.head(1)', name: 'one row', hidden: true }
    ],
    hint: 'sort_values(col, ascending=...) where ascending is the opposite of desc.',
    solution: 'import pandas as pd\n\ndef solution(df, col, desc):\n    return df.sort_values(col, ascending=not desc)\n',
    walk: 'sort_values reorders whole rows by the values in one column, so the other columns and the labels move too. ascending=True is the default; ascending=False flips the order. Text sorts alphabetically. The labels are not renumbered, which is why index [1, 0, 2] appears.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-14', title: 'Sort rows by their labels: sort_index',
    idea: 'df.sort_index() returns the rows ordered by the row labels, not by a column. It is the usual way to put a frame back in order after sort_values.',
    brief: 'Return df with its rows sorted by the index, smallest label first.', fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # df.sort_values(col) sorts by a column; this lesson sorts by the labels\n    # your code here\n    pass\n',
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
    walk: 'sort_values looks at a column; sort_index looks at the labels on the left. After sorting by score the labels end up shuffled, and sort_index() restores the original row order. Like every sort here it returns a new frame.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-15', title: 'Summary numbers: describe',
    idea: 's.describe() returns a Series of summary statistics for a column: count, mean, std, min, 25%, 50%, 75%, max. Index it with a list of labels to keep only some, and .round(2) to tidy the decimals.',
    brief: 'Return the mean and max of column col in df as a Series with index ["mean", "max"], rounded to 2 decimal places. Use df[col].describe().', fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # df[col] is a Series (lesson 09)\n    # your code here\n    pass\n',
    setup: BASE + 'DF_R = pd.DataFrame({"x": rng.integers(0, 100, size=50)})\n' +
      'R_EXP = pd.Series([round(float(DF_R["x"].mean()), 2), float(DF_R["x"].max())], index=["mean", "max"])\n' +
      'NEG = pd.DataFrame({"t": [-3.0, -1.0, -8.0]})\n',
    examples: [{ in: 'solution(pd.DataFrame({"a": [1, 2, 6]}), "a")', out: 'pd.Series([3.0, 6.0], index=["mean", "max"])' }],
    tests: [
      { call: 'solution(DF2, "age")', expect: 'pd.Series([32.0, 40.0], index=["mean", "max"])' },
      { call: 'solution(DF2, "score")', expect: 'pd.Series([86.58, 92.0], index=["mean", "max"])', name: 'rounded to 2 dp' },
      { call: 'list(solution(DF2, "age").index)', expect: '["mean", "max"]', name: 'labels in order' },
      { call: 'solution(DF1.head(1), "b")', expect: 'pd.Series([4.0, 4.0], index=["mean", "max"])', name: 'one row' },
      { call: 'solution(NEG, "t")', expect: 'pd.Series([-4.0, -1.0], index=["mean", "max"])', name: 'negative numbers', hidden: true },
      { call: 'solution(DF_R, "x")', expect: 'R_EXP', name: '50 random values', hidden: true }
    ],
    hint: 'describe() gives a Series; pick rows with [["mean", "max"]] and finish with .round(2).',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return df[col].describe()[["mean", "max"]].round(2)\n',
    walk: 'describe() is the one-call summary of a numeric column. Its result is a Series labelled count, mean, std, min, 25%, 50%, 75% and max, so a list of labels in square brackets selects the ones you want, in the order you list them. round(2) keeps the output readable.',
    complexity: 'O(n log n)' },

  { topic: 'basics', id: 'basics-16', title: 'Capstone: a ranked score table',
    idea: 'Put the pieces together: build a DataFrame from two lists, give it your own index, and sort it by a column.',
    brief: 'names and scores are two lists of the same length. Return a DataFrame with columns "name" and "score" whose index is the ids 1, 2, 3, ... (starting at 1, in the order given), sorted by score with the highest first. Keep the id labels with their rows.', fn: 'solution', sig: 'def solution(names, scores)',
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
      { call: 'list(solution(NM4, SC4).index)', expect: '[2, 3, 1, 4]', name: 'ids start at 1 and follow their rows' },
      { call: 'list(solution(NM4, SC4).columns)', expect: '["name", "score"]', name: 'column names' },
      { call: 'solution(["Kim", "Lu"], [7.25, 9.5])', expect: 'CAPF', name: 'float scores' },
      { call: 'solution(["Solo"], [42])', expect: 'pd.DataFrame({"name": ["Solo"], "score": [42]}, index=[1])', name: 'one row', hidden: true },
      { call: 'solution(NM50, SC50)', expect: 'CAP50', name: '50 rows', hidden: true },
      { call: 'solution([], []).shape', expect: '(0, 2)', name: 'empty lists', hidden: true }
    ],
    hint: 'index=range(1, len(names) + 1) when you build the frame, then sort_values("score", ascending=False).',
    solution: 'import pandas as pd\n\ndef solution(names, scores):\n    df = pd.DataFrame({"name": names, "score": scores}, index=range(1, len(names) + 1))\n    return df.sort_values("score", ascending=False)\n',
    walk: 'Three ideas from this topic in one go. pd.DataFrame with a dict of lists builds the columns (lesson 03); index= gives each row an id label, just as it did for a Series (lesson 02); sort_values with ascending=False orders by score, highest first (lesson 13). Because labels travel with their rows, the ids still say who scored what.',
    complexity: 'O(n log n)', capstone: true }

  );
})();
