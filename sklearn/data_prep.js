/* scikit-learn Trainer — topic "prep": Preprocessing & pipelines (22 small lessons). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Shared setup: a small mixed DataFrame (age, income, city, bought), 60 rows, deterministic.
  var DATA = 'rng = np.random.default_rng(0)\n' +
    'n = 60\n' +
    'age = rng.integers(18, 70, size=n)\n' +
    'income = (rng.normal(50, 15, size=n) * 1000).round(-2)\n' +
    'city = rng.choice(["Oslo", "Rome", "Lima"], size=n)\n' +
    'score = age * 0.05 + income / 20000 + (city == "Oslo") * 1.0 + rng.normal(0, 0.5, size=n)\n' +
    'bought = (score > np.median(score)).astype(int)\n' +
    'df = pd.DataFrame({"age": age, "income": income, "city": city, "bought": bought})\n' +
    'Xdf = df.drop(columns="bought")\n' +
    'X = Xdf[["age", "income"]].to_numpy(dtype=float)\n' +
    'y = df["bought"].to_numpy()\n' +
    'from sklearn.model_selection import train_test_split\n' +
    'Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)\n';

  // One column of city names as a (n, 1) array, for the encoder lessons.
  var CITIES = 'C6 = np.array(["Oslo", "Rome", "Lima", "Oslo", "Rome", "Oslo"]).reshape(-1, 1)\n' +
    'Ccity = df[["city"]].to_numpy()\n';

  // Frames with missing values (NaN in numeric and in the string column).
  var MISSING = 'dfm = df.copy()\n' +
    'rng2 = np.random.default_rng(1)\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "age"] = np.nan\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "income"] = np.nan\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "city"] = np.nan\n' +
    'trm, tem = train_test_split(dfm, test_size=0.25, random_state=0)\n';

  // Starter comment: the two-entry ColumnTransformer used in several lessons.
  var CT_SPEC = '    # ("num", StandardScaler(), ["age", "income"])\n' +
    '    # ("cat", OneHotEncoder(sparse_output=False), ["city"])\n';

  // Starter comment: the full pipeline with an imputer in each entry.
  var IMP_SPEC = '    # num: SimpleImputer(strategy="mean"), then StandardScaler(), on ["age", "income"]\n' +
    '    # cat: SimpleImputer(strategy="most_frequent"), then OneHotEncoder(sparse_output=False), on ["city"]\n' +
    '    # steps: "prep" (the ColumnTransformer), then "model" (LogisticRegression())\n' +
    '    # target: the "bought" column\n';
  var IMP_IMPORTS = 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\n\n';
  var IMP_BUILD = '    num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())])\n' +
    '    cat = Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("onehot", OneHotEncoder(sparse_output=False))])\n' +
    '    ct = ColumnTransformer([("num", num, ["age", "income"]), ("cat", cat, ["city"])])\n' +
    '    pipe = Pipeline([("prep", ct), ("model", LogisticRegression())])\n' +
    '    pipe.fit(df_train.drop(columns="bought"), df_train["bought"])\n';

  window.LESSONS.push(

  { topic: 'prep', id: 'prep-01', title: 'StandardScaler: mean 0, spread 1',
    idea: 'StandardScaler shifts and stretches each column to mean 0 and spread 1. Use StandardScaler().fit_transform(X).',
    brief: 'Scale X with StandardScaler. Return the column means of the result as a list of floats, rounded to 2.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(np.array([[1., 10.], [2., 20.], [3., 60.]]))', out: '[0.0, 0.0]' }],
    tests: [
      { call: 'solution(np.array([[1., 10.], [2., 20.], [3., 60.]]))', expect: '[0.0, 0.0]' },
      { call: 'solution(X)', expect: '[0.0, 0.0]', name: 'age and income' },
      { call: 'solution(X[:, :1])', expect: '[0.0]', name: 'single column' },
      { call: 'solution(np.column_stack([np.arange(5.), np.ones(5)]))', expect: '[0.0, 0.0]', name: 'constant column' },
      { call: 'solution(X * 1000 + 5)', expect: '[0.0, 0.0]', name: 'shifted and stretched', hidden: true },
      { call: 'len(solution(np.ones((4, 3)) * np.array([1., 2., 3.]) + np.arange(4.)[:, None]))', expect: '3', name: 'three columns', hidden: true }
    ],
    hint: 'Xs = StandardScaler().fit_transform(X), then Xs.mean(axis=0)',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    Xs = StandardScaler().fit_transform(X)\n    return [round(float(m), 2) for m in Xs.mean(axis=0)]\n',
    walk: 'Each value becomes (x - mean) / std, so every column ends with mean 0. A -0.0 counts as 0.0.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-02', title: 'Fit on train, transform test',
    idea: 'Call .fit(X_train), then .transform(X_test). Test rows are scaled with the train mean and std.',
    brief: 'Fit a StandardScaler on X_train only. Transform X_test. Return its column means as a list of floats, rounded to 2.',
    fn: 'solution', sig: 'def solution(X_train, X_test)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X_train, X_test):\n    # fit on X_train, transform X_test\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(np.array([[0.], [10.]]), np.array([[20.]]))', out: '[3.0]' }, { in: 'solution(Xtr, Xte)', out: '[0.34, -0.25]' }],
    tests: [
      { call: 'solution(np.array([[0.], [10.]]), np.array([[20.]]))', expect: '[3.0]' },
      { call: 'solution(Xtr, Xte)', expect: '[0.34, -0.25]', name: 'real split' },
      { call: 'solution(Xtr, Xtr)', expect: '[0.0, 0.0]', name: 'train on itself is 0' },
      { call: 'solution(Xtr, Xte) == [0.0, 0.0]', expect: 'False', name: 'test means are not 0' },
      { call: 'solution(Xte, Xtr)', expect: '[-0.37, 0.33]', name: 'swapped', hidden: true },
      { call: 'solution(np.array([[1., 100.], [3., 300.]]), np.array([[2., 200.], [4., 400.]]))', expect: '[1.0, 1.0]', name: 'two columns', hidden: true }
    ],
    hint: 'StandardScaler().fit(X_train).transform(X_test)',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X_train, X_test):\n    scaler = StandardScaler().fit(X_train)\n    Xs = scaler.transform(X_test)\n    return [round(float(m), 2) for m in Xs.mean(axis=0)]\n',
    walk: 'fit stores the train mean and std. transform reuses them, so test means are near 0 but not 0. Never fit on test rows.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-03', title: 'MinMaxScaler squeezes into [0, 1]',
    idea: 'MinMaxScaler maps each column so its smallest value becomes 0 and its largest becomes 1.',
    brief: 'Scale X with MinMaxScaler. Return the scaled array (2-D).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(np.array([[-5.], [0.], [5.]]))', out: 'np.array([[0.], [0.5], [1.]])' }],
    tests: [
      { call: 'solution(np.array([[-5.], [0.], [5.]]))', expect: 'np.array([[0.], [0.5], [1.]])' },
      { call: 'float(solution(X).min())', expect: '0.0', name: 'smallest is 0' },
      { call: 'float(solution(X).max())', expect: '1.0', name: 'largest is 1' },
      { call: 'solution(np.array([[7., 3.]]))', expect: 'np.array([[0., 0.]])', name: 'one row' },
      { call: 'float(solution(X[:, 1:] * -1).max())', expect: '1.0', name: 'negative numbers', hidden: true },
      { call: 'solution(np.array([[1., 2.], [1., 4.]]))', expect: 'np.array([[0., 0.], [0., 1.]])', name: 'constant column', hidden: true }
    ],
    hint: 'Same call as StandardScaler: MinMaxScaler().fit_transform(X)',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    return MinMaxScaler().fit_transform(X)\n',
    walk: 'Each value becomes (x - min) / (max - min), so every column lands in [0, 1]. Use it when you need a fixed range.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-04', title: 'RobustScaler ignores outliers',
    idea: 'RobustScaler centres on the median and divides by the IQR. Outliers barely move those two numbers.',
    brief: 'X has one column, and its last row is an outlier. Scale X with RobustScaler. Return the last scaled value (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import RobustScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA + 'A = np.array([[1.], [2.], [3.], [4.], [5.], [100.]])\nA2 = np.array([[10.], [12.], [11.], [13.], [9.], [-50.]])\nA3 = np.array([[1.], [2.], [3.], [4.], [5.], [6.], [7.], [1000.]])\n',
    examples: [{ in: 'solution(A)', out: '38.6' }],
    tests: [
      { call: 'solution(A)', expect: '38.6' },
      { call: 'solution(A2)', expect: '-24.2', name: 'negative outlier' },
      { call: 'solution(A) > 10', expect: 'True', name: 'outlier stays far out' },
      { call: 'solution(A3)', expect: '284.43', name: 'bigger outlier', hidden: true },
      { call: 'solution(np.array([[0.], [2.], [4.], [6.], [8.]]))', expect: '1.0', name: 'no real outlier', hidden: true }
    ],
    hint: 'Xs = RobustScaler().fit_transform(X), then Xs[-1, 0]',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import RobustScaler\n\ndef solution(X):\n    Xs = RobustScaler().fit_transform(X)\n    return round(float(Xs[-1, 0]), 2)\n',
    walk: 'The median and IQR come from the normal rows, so the outlier stays far out and does not squash the rest.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-05', title: 'OneHotEncoder: a 0/1 column per word',
    idea: 'OneHotEncoder makes one 0/1 column per distinct word. Each row has a 1 in the column of its word.',
    brief: 'C is an (n, 1) array of strings. Encode it with OneHotEncoder(sparse_output=False). Return the shape of the result (tuple).',
    fn: 'solution', sig: 'def solution(C)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    # your code here\n    pass\n',
    setup: DATA + CITIES,
    examples: [{ in: 'solution(C6)', out: '(6, 3)' }],
    tests: [
      { call: 'solution(C6)', expect: '(6, 3)' },
      { call: 'solution(np.array([["b"], ["a"], ["b"]]))', expect: '(3, 2)', name: 'two words' },
      { call: 'solution(Ccity)', expect: '(60, 3)', name: 'whole city column' },
      { call: 'solution(np.array([["x"]]))', expect: '(1, 1)', name: 'one value', hidden: true },
      { call: 'solution(np.array([["d"], ["c"], ["b"], ["a"]]))', expect: '(4, 4)', name: 'all different', hidden: true }
    ],
    hint: 'OneHotEncoder(sparse_output=False).fit_transform(C).shape',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    out = OneHotEncoder(sparse_output=False).fit_transform(C)\n    return out.shape\n',
    walk: 'One row per input row, one column per word. sparse_output=False gives a plain NumPy array.',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-06', title: 'categories_: the words it found',
    idea: 'After fit, enc.categories_ holds the words the encoder saw: one sorted array per input column.',
    brief: 'Fit OneHotEncoder(sparse_output=False) on C. Return enc.categories_[0] as a list of str.',
    fn: 'solution', sig: 'def solution(C)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    # fit first, then read enc.categories_\n    pass\n',
    setup: DATA + CITIES,
    examples: [{ in: 'solution(C6)', out: '["Lima", "Oslo", "Rome"]' }],
    tests: [
      { call: 'solution(C6)', expect: '["Lima", "Oslo", "Rome"]' },
      { call: 'solution(np.array([["b"], ["a"], ["b"]]))', expect: '["a", "b"]', name: 'sorted, no repeats' },
      { call: 'solution(Ccity)', expect: '["Lima", "Oslo", "Rome"]', name: 'whole city column' },
      { call: 'solution(np.array([["x"]]))', expect: '["x"]', name: 'one value', hidden: true },
      { call: 'all(type(s) is str for s in solution(C6))', expect: 'True', name: 'plain str', hidden: true }
    ],
    hint: '[str(c) for c in enc.categories_[0]]',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    enc = OneHotEncoder(sparse_output=False)\n    enc.fit(C)\n    return [str(c) for c in enc.categories_[0]]\n',
    walk: 'C has one column, so take [0]. The words are sorted, and that is also the order of the one-hot columns.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-07', title: 'handle_unknown="ignore"',
    idea: 'By default, a word not seen in fit raises an error. handle_unknown="ignore" turns it into all zeros.',
    brief: 'Fit OneHotEncoder(sparse_output=False, handle_unknown="ignore") on C. Return the transformed C_new (2-D array).',
    fn: 'solution', sig: 'def solution(C, C_new)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C, C_new):\n    # fit on C, transform C_new\n    pass\n',
    setup: DATA + CITIES + 'Cnew = np.array([["Rome"], ["Paris"]])\n',
    examples: [{ in: 'solution(C6, Cnew)', out: 'np.array([[0., 0., 1.], [0., 0., 0.]])' }],
    tests: [
      { call: 'solution(C6, Cnew)', expect: 'np.array([[0., 0., 1.], [0., 0., 0.]])' },
      { call: 'solution(C6, np.array([["Lima"]]))', expect: 'np.array([[1., 0., 0.]])', name: 'known word' },
      { call: 'solution(C6, np.array([["Paris"], ["Berlin"]])).sum()', expect: '0.0', name: 'all unknown' },
      { call: 'solution(C6, C6).shape', expect: '(6, 3)', name: 'shape follows the fit' },
      { call: 'solution(np.array([["a"], ["b"]]), np.array([["b"], ["c"], ["a"]]))', expect: 'np.array([[0., 1.], [0., 0.], [1., 0.]])', hidden: true }
    ],
    hint: 'enc.fit(C), then enc.transform(C_new)',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C, C_new):\n    enc = OneHotEncoder(sparse_output=False, handle_unknown="ignore")\n    enc.fit(C)\n    return enc.transform(C_new)\n',
    walk: 'A new word like "Paris" has no column, so its row is all zeros, not an error. Useful when new words show up later.',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-08', title: 'OrdinalEncoder: a number per word',
    idea: 'OrdinalEncoder gives each word a number instead of a column: 0, 1, 2, ... in alphabetical order.',
    brief: 'Encode C with OrdinalEncoder. The result is (n, 1) floats. Return its column as a list of ints.',
    fn: 'solution', sig: 'def solution(C)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C):\n    # the result is (n, 1) floats; take column 0 and make ints\n    pass\n',
    setup: DATA + 'sizes = np.array(["low", "high", "medium", "low"]).reshape(-1, 1)\n',
    examples: [{ in: 'solution(sizes)', out: '[1, 0, 2, 1]' }],
    tests: [
      { call: 'solution(sizes)', expect: '[1, 0, 2, 1]' },
      { call: 'solution(np.array([["b"], ["a"], ["b"]]))', expect: '[1, 0, 1]', name: 'a is 0, b is 1' },
      { call: 'solution(np.array([["S"], ["XL"], ["M"], ["L"], ["S"]]))', expect: '[2, 3, 1, 0, 2]', name: 'four words' },
      { call: 'solution(np.array([["x"]]))', expect: '[0]', name: 'one value', hidden: true },
      { call: 'type(solution(sizes)[0]) is int', expect: 'True', name: 'plain ints', hidden: true }
    ],
    hint: '[int(c) for c in OrdinalEncoder().fit_transform(C)[:, 0]]',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C):\n    codes = OrdinalEncoder().fit_transform(C)\n    return [int(c) for c in codes[:, 0]]\n',
    walk: 'Alphabetical order puts high, low, medium as 0, 1, 2. That order means nothing. The next lesson sets your own.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-09', title: 'OrdinalEncoder with your own order',
    idea: 'OrdinalEncoder(categories=[order]) lets you pick the codes, e.g. low = 0, medium = 1, high = 2.',
    brief: 'Encode C with OrdinalEncoder(categories=[order]). Return the codes as a list of ints.',
    fn: 'solution', sig: 'def solution(C, order)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C, order):\n    # your code here\n    pass\n',
    setup: DATA + 'sizes = np.array(["low", "high", "medium", "low"]).reshape(-1, 1)\nshirts = np.array(["S", "XL", "M", "L", "S"]).reshape(-1, 1)\n',
    examples: [{ in: 'solution(sizes, ["low", "medium", "high"])', out: '[0, 2, 1, 0]' }],
    tests: [
      { call: 'solution(sizes, ["low", "medium", "high"])', expect: '[0, 2, 1, 0]' },
      { call: 'solution(sizes, ["high", "medium", "low"])', expect: '[2, 0, 1, 2]', name: 'reversed order' },
      { call: 'solution(shirts, ["S", "M", "L", "XL"])', expect: '[0, 3, 1, 2, 0]', name: 'four levels' },
      { call: 'solution(np.array([["medium"]]), ["low", "medium", "high"])', expect: '[1]', name: 'one value', hidden: true },
      { call: 'type(solution(sizes, ["low", "medium", "high"])[0]) is int', expect: 'True', name: 'plain ints', hidden: true }
    ],
    hint: 'OrdinalEncoder(categories=[order]).fit_transform(C)[:, 0]',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C, order):\n    enc = OrdinalEncoder(categories=[order])\n    codes = enc.fit_transform(C)\n    return [int(c) for c in codes[:, 0]]\n',
    walk: 'A word\'s position in order becomes its code. Use this only when the order means something. If not, use one-hot.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-10', title: 'SimpleImputer fills NaN with the mean',
    idea: 'SimpleImputer(strategy="mean") fills each NaN with the mean of its column.',
    brief: 'A is an (n, 1) float array whose first row is NaN. Fill it with the mean. Return the filled value (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(A)',
    starter: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(A):\n    # the missing value is always in the first row\n    pass\n',
    setup: DATA + 'B = np.array([[np.nan], [2.], [4.], [9.]])\nB2 = np.array([[np.nan], [1.5], [2.], [2.5], [10.]])\n',
    examples: [{ in: 'solution(B)', out: '5.0' }],
    tests: [
      { call: 'solution(B)', expect: '5.0' },
      { call: 'solution(B2)', expect: '4.0', name: 'another column' },
      { call: 'solution(np.array([[np.nan], [7.]]))', expect: '7.0', name: 'one real value' },
      { call: 'solution(np.array([[np.nan], [1.], [2.]]))', expect: '1.5', name: 'mean is a fraction', hidden: true },
      { call: 'isinstance(solution(B), float)', expect: 'True', name: 'plain float', hidden: true }
    ],
    hint: 'SimpleImputer(strategy="mean").fit_transform(A)[0, 0]',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(A):\n    filled = SimpleImputer(strategy="mean").fit_transform(A)\n    return round(float(filled[0, 0]), 2)\n',
    walk: 'The mean is taken over the real values only, then written into the gap. scikit-learn treats np.nan as missing.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-11', title: 'most_frequent works for words',
    idea: 'strategy="most_frequent" fills a gap with the most common value. Unlike the mean, it works for strings.',
    brief: 'C is an (n, 1) object array of strings whose first row is NaN. Fill it with "most_frequent". Return the filled value (str).',
    fn: 'solution', sig: 'def solution(C)',
    starter: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(C):\n    # the missing value is always in the first row\n    pass\n',
    setup: DATA + 'C1 = np.array([np.nan, "a", "b", "a"], dtype=object).reshape(-1, 1)\nC2 = np.array([np.nan, "Rome", "Oslo", "Oslo", "Oslo", "Rome"], dtype=object).reshape(-1, 1)\nC3 = np.array([np.nan, "b", "a"], dtype=object).reshape(-1, 1)\n',
    examples: [{ in: 'solution(C1)', out: '"a"' }],
    tests: [
      { call: 'solution(C1)', expect: '"a"' },
      { call: 'solution(C2)', expect: '"Oslo"', name: 'cities' },
      { call: 'solution(np.array([np.nan, "z"], dtype=object).reshape(-1, 1))', expect: '"z"', name: 'one real value' },
      { call: 'solution(C3)', expect: '"a"', name: 'tie goes to the smallest', hidden: true },
      { call: 'type(solution(C1)) is str', expect: 'True', name: 'plain str', hidden: true }
    ],
    hint: 'str(SimpleImputer(strategy="most_frequent").fit_transform(C)[0, 0])',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(C):\n    filled = SimpleImputer(strategy="most_frequent").fit_transform(C)\n    return str(filled[0, 0])\n',
    walk: 'The most common word fills the gap. On a tie, the smallest value wins.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-12', title: 'ColumnTransformer: chosen columns',
    idea: 'ColumnTransformer applies a transformer to the DataFrame columns you name. The other columns are dropped.',
    brief: 'Build ColumnTransformer([("num", StandardScaler(), ["age", "income"])]). Fit-transform df. Return the result (2-D array).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(df):\n    # one entry: (name, transformer, list of columns)\n    pass\n',
    setup: DATA + 'from sklearn.preprocessing import StandardScaler\nexp12 = StandardScaler().fit_transform(X).round(2)\n',
    examples: [{ in: 'solution(Xdf).shape', out: '(60, 2)' }],
    tests: [
      { call: 'solution(Xdf).shape', expect: '(60, 2)' },
      { call: 'solution(Xdf).round(2)', expect: 'exp12', name: 'same as scaling X by hand' },
      { call: 'solution(df).shape', expect: '(60, 2)', name: 'city and bought are dropped' },
      { call: 'solution(Xdf.head(10)).mean(axis=0).round(2)', expect: 'np.array([0., 0.])', name: 'ten rows', hidden: true },
      { call: 'solution(Xdf.head(1))', expect: 'np.array([[0., 0.]])', name: 'one row', hidden: true }
    ],
    hint: 'ct = ColumnTransformer([...]), then ct.fit_transform(df)',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(df):\n    ct = ColumnTransformer([("num", StandardScaler(), ["age", "income"])])\n    return ct.fit_transform(df)\n',
    walk: 'Each entry is (name, transformer, columns), and the name is yours to pick. Columns in no entry, like city, are dropped.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-13', title: 'ColumnTransformer with two entries',
    idea: 'A ColumnTransformer can hold several entries. Their outputs are glued side by side.',
    brief: 'Build a ColumnTransformer with the two entries in the starter. Fit-transform df. Return the shape of the result (tuple).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n' + CT_SPEC + '    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xdf)', out: '(60, 5)' }],
    tests: [
      { call: 'solution(Xdf)', expect: '(60, 5)' },
      { call: 'solution(Xdf.head(10))', expect: '(10, 5)', name: 'ten rows' },
      { call: 'solution(Xdf[Xdf["city"] != "Rome"])', expect: '(43, 4)', name: 'only two cities' },
      { call: 'solution(Xdf[Xdf["city"] == "Oslo"])', expect: '(21, 3)', name: 'one city', hidden: true },
      { call: 'solution(df)', expect: '(60, 5)', name: 'extra column is dropped', hidden: true }
    ],
    hint: 'Put both (name, transformer, columns) tuples in one list.',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    return ct.fit_transform(df).shape\n',
    walk: 'Two scaled columns plus one column per city. Fewer cities in the data means fewer columns.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-14', title: 'Pipeline: scaler then model',
    idea: 'A Pipeline runs steps in order. Here: a scaler, then a model.',
    brief: 'Build Pipeline [("scale", StandardScaler()), ("model", LogisticRegression())]. Fit on train. Return test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X_train, y_train, X_test, y_test):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.8' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.8' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '0.89', name: 'train accuracy' },
      { call: 'solution(Xte, yte, Xtr, ytr)', expect: '0.87', name: 'swapped', hidden: true },
      { call: 'isinstance(solution(Xtr, ytr, Xte, yte), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(np.array([[0.], [1.], [2.], [3.]]), np.array([0, 0, 1, 1]), np.array([[-1.], [4.]]), np.array([0, 1]))', expect: '1.0', name: 'tiny data', hidden: true }
    ],
    hint: 'pipe.fit(X_train, y_train), then pipe.score(X_test, y_test)',
    solution: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X_train, y_train, X_test, y_test):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    pipe.fit(X_train, y_train)\n    return round(float(pipe.score(X_test, y_test)), 2)\n',
    walk: 'fit learns the scaling from train rows only. score reuses it on test rows, so nothing leaks.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-15', title: 'make_pipeline names the steps',
    idea: 'make_pipeline(a, b) builds a Pipeline and names each step after its class, in lowercase.',
    brief: 'steps is a list of estimators. Build make_pipeline(*steps). Return the step names in order (list of str).',
    fn: 'solution', sig: 'def solution(steps)',
    starter: 'from sklearn.pipeline import make_pipeline\n\ndef solution(steps):\n    # make_pipeline(*steps) unpacks the list into arguments\n    pass\n',
    setup: DATA + 'from sklearn.preprocessing import StandardScaler, MinMaxScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.impute import SimpleImputer\n',
    examples: [{ in: 'solution([StandardScaler(), LogisticRegression()])', out: '["standardscaler", "logisticregression"]' }],
    tests: [
      { call: 'solution([StandardScaler(), LogisticRegression()])', expect: '["standardscaler", "logisticregression"]' },
      { call: 'solution([MinMaxScaler(), KNeighborsClassifier()])', expect: '["minmaxscaler", "kneighborsclassifier"]', name: 'other classes' },
      { call: 'solution([DecisionTreeClassifier()])', expect: '["decisiontreeclassifier"]', name: 'one step' },
      { call: 'solution([SimpleImputer(), StandardScaler(), LogisticRegression()])', expect: '["simpleimputer", "standardscaler", "logisticregression"]', name: 'three steps', hidden: true },
      { call: 'solution([StandardScaler(), StandardScaler()])', expect: '["standardscaler-1", "standardscaler-2"]', name: 'repeated class gets numbered', hidden: true }
    ],
    hint: '[name for name, step in make_pipeline(*steps).steps]',
    solution: 'from sklearn.pipeline import make_pipeline\n\ndef solution(steps):\n    pipe = make_pipeline(*steps)\n    return [name for name, step in pipe.steps]\n',
    walk: 'pipe.steps is a list of (name, step) pairs. Two steps of the same class get -1 and -2 added.',
    complexity: 'O(1)' },

  { topic: 'prep', id: 'prep-16', title: 'named_steps: reach inside',
    idea: 'pipe.named_steps["model"] is the fitted model inside a Pipeline. Read its attributes as usual.',
    brief: 'Fit Pipeline [("scale", StandardScaler()), ("model", LogisticRegression())] on X, y. Return the shape of the model\'s coef_ (tuple).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: DATA + 'X3 = np.column_stack([X, X[:, 0] * X[:, 1]])\ny3 = pd.Categorical(df["city"]).codes\n',
    examples: [{ in: 'solution(X, y)', out: '(1, 2)' }],
    tests: [
      { call: 'solution(X, y)', expect: '(1, 2)' },
      { call: 'solution(X3, y)', expect: '(1, 3)', name: 'three features' },
      { call: 'solution(X, y3)', expect: '(3, 2)', name: 'three classes: one row per class' },
      { call: 'solution(X[:, :1], y)', expect: '(1, 1)', name: 'one feature', hidden: true },
      { call: 'solution(X3, y3)', expect: '(3, 3)', name: 'three classes, three features', hidden: true }
    ],
    hint: 'pipe.named_steps["model"].coef_.shape',
    solution: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    pipe.fit(X, y)\n    return pipe.named_steps["model"].coef_.shape\n',
    walk: 'Fitting the pipeline fits every step. coef_ has one row per class (one row if binary) and one column per feature.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-17', title: 'get_feature_names_out: column names',
    idea: 'A fitted ColumnTransformer names its output columns with get_feature_names_out().',
    brief: 'Fit the two-entry ColumnTransformer (in the starter) on df. Return get_feature_names_out() as a list of str.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n' + CT_SPEC + '    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xdf)', out: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo", "cat__city_Rome"]' }],
    tests: [
      { call: 'solution(Xdf)', expect: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo", "cat__city_Rome"]' },
      { call: 'solution(Xdf[Xdf["city"] != "Rome"])', expect: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo"]', name: 'two cities' },
      { call: 'len(solution(Xdf))', expect: '5', name: 'one name per output column' },
      { call: 'solution(Xdf[Xdf["city"] == "Oslo"])', expect: '["num__age", "num__income", "cat__city_Oslo"]', name: 'one city', hidden: true },
      { call: 'all(type(s) is str for s in solution(Xdf))', expect: 'True', name: 'plain str', hidden: true }
    ],
    hint: '[str(s) for s in ct.get_feature_names_out()]',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    ct.fit(df)\n    return [str(s) for s in ct.get_feature_names_out()]\n',
    walk: 'Each name is "entry__column", and one-hot adds "_word". Fit first, because the words come from the data.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-18', title: 'FunctionTransformer: any function',
    idea: 'FunctionTransformer(func) wraps a plain function, like np.log1p, as a transformer.',
    brief: 'Transform X with FunctionTransformer(np.log1p). Return the result (2-D array).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import FunctionTransformer\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA + 'E = np.array([[0.], [np.e - 1]])\nE2 = np.array([[np.e ** 2 - 1]])\n',
    examples: [{ in: 'solution(E).round(2)', out: 'np.array([[0.], [1.]])' }],
    tests: [
      { call: 'solution(E).round(2)', expect: 'np.array([[0.], [1.]])' },
      { call: 'solution(X)', expect: 'np.log1p(X)', name: 'age and income' },
      { call: 'solution(X).shape', expect: '(60, 2)', name: 'shape is kept' },
      { call: 'solution(np.zeros((3, 2)))', expect: 'np.zeros((3, 2))', name: 'zeros stay zeros', hidden: true },
      { call: 'solution(E2).round(2)', expect: 'np.array([[2.]])', name: 'e squared minus 1 gives 2', hidden: true }
    ],
    hint: 'Same fit_transform call as a scaler.',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import FunctionTransformer\n\ndef solution(X):\n    return FunctionTransformer(np.log1p).fit_transform(X)\n',
    walk: 'It has nothing to learn. transform just calls the function on X, so it can sit in a pipeline like a scaler.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-19', title: 'A Pipeline as a ColumnTransformer entry',
    idea: 'A ColumnTransformer entry can be a Pipeline. Then one entry can run an imputer, then a scaler.',
    brief: 'One entry, "num", on ["age", "income"]: a Pipeline of SimpleImputer(strategy="mean"), then StandardScaler. Fit-transform df. Return the 2-D array.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.impute import SimpleImputer\n\ndef solution(df):\n    # num = Pipeline([...]); then put num in the ColumnTransformer entry\n    pass\n',
    setup: DATA + MISSING + 'from sklearn.preprocessing import StandardScaler\nnum_m = dfm[["age", "income"]]\nexp19 = StandardScaler().fit_transform(num_m.fillna(num_m.mean()).to_numpy(dtype=float))\nexp12 = StandardScaler().fit_transform(X).round(2)\n',
    examples: [{ in: 'solution(dfm).shape', out: '(60, 2)' }],
    tests: [
      { call: 'solution(dfm).shape', expect: '(60, 2)' },
      { call: 'int(np.isnan(solution(dfm)).sum())', expect: '0', name: 'no NaN left' },
      { call: 'solution(dfm).mean(axis=0).round(2)', expect: 'np.array([0., 0.])', name: 'centred' },
      { call: 'solution(dfm)', expect: 'exp19', name: 'same as fill then scale by hand', hidden: true },
      { call: 'solution(Xdf).round(2)', expect: 'exp12', name: 'no NaN at all', hidden: true }
    ],
    hint: 'ColumnTransformer([("num", num, ["age", "income"])])',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.impute import SimpleImputer\n\ndef solution(df):\n    num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())])\n    ct = ColumnTransformer([("num", num, ["age", "income"])])\n    return ct.fit_transform(df)\n',
    walk: 'The inner Pipeline runs on just its columns: fill the gaps, then scale. This is how real preprocessing is built.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-20', title: 'Full pipeline on a mixed DataFrame',
    idea: 'A ColumnTransformer can be the first step of a Pipeline. Then the pipeline takes a raw DataFrame.',
    brief: 'Build Pipeline [("prep", ct), ("model", LogisticRegression())], with ct from the starter. Fit on df_train. Return test accuracy (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(df_train, df_test)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    # ct entries:\n' + CT_SPEC + '    # target: the "bought" column\n    pass\n',
    setup: DATA + 'tr, te = train_test_split(df, test_size=0.25, random_state=0)\ntr1, te1 = train_test_split(df, test_size=0.25, random_state=1)\n',
    examples: [{ in: 'solution(tr, te)', out: '0.87' }],
    tests: [
      { call: 'solution(tr, te)', expect: '0.87' },
      { call: 'solution(tr, tr)', expect: '0.93', name: 'train accuracy' },
      { call: 'solution(tr1, te1)', expect: '0.93', name: 'another split', hidden: true },
      { call: 'isinstance(solution(tr, te), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(tr, te.head(1)) in (0.0, 1.0)', expect: 'True', name: 'single test row', hidden: true }
    ],
    hint: 'pipe.fit(df_train.drop(columns="bought"), df_train["bought"])',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    pipe = Pipeline([("prep", ct), ("model", LogisticRegression())])\n    pipe.fit(df_train.drop(columns="bought"), df_train["bought"])\n    return round(float(pipe.score(df_test.drop(columns="bought"), df_test["bought"])), 2)\n',
    walk: 'ct picks columns by name, so the pipeline takes the DataFrame as is. score reuses the train-fitted prep on the test rows.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-21', title: 'Capstone: pipeline with imputation',
    idea: 'Real data has gaps. Give each ColumnTransformer entry its own imputer before the scaler or encoder.',
    brief: 'Build the pipeline in the starter: an imputer in each entry, then LogisticRegression. Fit on df_train. Return test accuracy (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(df_train, df_test)',
    starter: IMP_IMPORTS + 'def solution(df_train, df_test):\n' + IMP_SPEC + '    pass\n',
    setup: DATA + MISSING + 'tr, te = train_test_split(df, test_size=0.25, random_state=0)\n',
    examples: [{ in: 'solution(trm, tem)', out: '0.93' }],
    tests: [
      { call: 'solution(trm, tem)', expect: '0.93' },
      { call: 'solution(trm, trm)', expect: '0.89', name: 'train accuracy' },
      { call: 'solution(tr, te)', expect: '0.87', name: 'no missing values at all', hidden: true },
      { call: 'isinstance(solution(trm, tem), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(trm, tem.head(1)) in (0.0, 1.0)', expect: 'True', name: 'single test row', hidden: true }
    ],
    hint: 'Each entry is a Pipeline: an imputer, then the scaler or encoder.',
    solution: IMP_IMPORTS + 'def solution(df_train, df_test):\n' + IMP_BUILD + '    acc = pipe.score(df_test.drop(columns="bought"), df_test["bought"])\n    return round(float(acc), 2)\n',
    walk: 'The imputers learn their fill values on the train rows and reuse them on the test rows, so gaps never cause an error.',
    complexity: 'O(n * d * iterations)', capstone: true },

  { topic: 'prep', id: 'prep-22', title: 'Capstone: count the model inputs',
    idea: 'Reach the "prep" step of a fitted pipeline and count the columns it hands to the model.',
    brief: 'Build the imputing pipeline in the starter and fit it on df_train. Return how many columns the "prep" step outputs (int).',
    fn: 'solution', sig: 'def solution(df_train)',
    starter: IMP_IMPORTS + 'def solution(df_train):\n' + IMP_SPEC + '    pass\n',
    setup: DATA + MISSING + 'tr, te = train_test_split(df, test_size=0.25, random_state=0)\n',
    examples: [{ in: 'solution(trm)', out: '5' }],
    tests: [
      { call: 'solution(trm)', expect: '5' },
      { call: 'solution(trm[trm["city"] != "Rome"])', expect: '4', name: 'two cities and some NaN' },
      { call: 'solution(tr)', expect: '5', name: 'no missing values at all' },
      { call: 'solution(trm[(trm["city"] == "Oslo") | trm["city"].isna()])', expect: '3', name: 'one city and some NaN', hidden: true },
      { call: 'type(solution(trm)) is int', expect: 'True', name: 'plain int', hidden: true }
    ],
    hint: 'len(pipe.named_steps["prep"].get_feature_names_out())',
    solution: IMP_IMPORTS + 'def solution(df_train):\n' + IMP_BUILD + '    return len(pipe.named_steps["prep"].get_feature_names_out())\n',
    walk: 'The model sees 2 scaled columns plus one per city. The imputer fills NaN cities first, so NaN never gets a column.',
    complexity: 'O(n * d * iterations)', capstone: true }

  );
})();
