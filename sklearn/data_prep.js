/* scikit-learn Trainer — topic "prep": Preprocessing & pipelines (21 small lessons). */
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

  window.LESSONS.push(

  { topic: 'prep', id: 'prep-01', title: 'StandardScaler: mean 0, spread 1',
    idea: 'StandardScaler changes each column so its mean is 0 and its spread is 1. Call StandardScaler().fit_transform(X) to get the scaled array.',
    brief: 'X is a 2-D float array. Scale it with StandardScaler().fit_transform(X). Return the column means of the scaled array as a list of floats, each rounded to 2 decimals.',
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
    hint: 'Xs = StandardScaler().fit_transform(X); then Xs.mean(axis=0) gives one mean per column.',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    Xs = StandardScaler().fit_transform(X)\n    return [round(float(m), 2) for m in Xs.mean(axis=0)]\n',
    walk: 'StandardScaler computes (x - mean) / std for every column, so each column ends up with mean 0. You may see -0.0, which equals 0.0. A constant column has std 0 and is left as 0 instead of dividing by zero.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-02', title: 'Fit on train, transform test',
    idea: 'New: call .fit(X_train) first and .transform(X_test) after. The test rows are scaled with the train mean and std, so their own means are not 0.',
    brief: 'X_train and X_test are 2-D float arrays with the same columns. Fit a StandardScaler on X_train only, then transform X_test. Return the column means of the transformed X_test as a list of floats rounded to 2 decimals.',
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
    hint: 'scaler = StandardScaler().fit(X_train); Xs = scaler.transform(X_test).',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X_train, X_test):\n    scaler = StandardScaler().fit(X_train)\n    Xs = scaler.transform(X_test)\n    return [round(float(m), 2) for m in Xs.mean(axis=0)]\n',
    walk: 'fit stores the train mean and std inside the scaler. transform applies those stored numbers to any array, so the test means come out near 0 but not exactly 0. Fitting on the test set would leak test information into the model.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-03', title: 'MinMaxScaler squeezes into [0, 1]',
    idea: 'MinMaxScaler is a different scaler. It maps each column so its smallest value becomes 0 and its largest becomes 1.',
    brief: 'X is a 2-D float array. Scale it with MinMaxScaler().fit_transform(X). Return a tuple (lo, hi) of two floats: the smallest and the largest value in the whole scaled array.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(np.array([[-5.], [0.], [5.]]))', out: '(0.0, 1.0)' }],
    tests: [
      { call: 'solution(np.array([[-5.], [0.], [5.]]))', expect: '(0.0, 1.0)' },
      { call: 'solution(X)', expect: '(0.0, 1.0)', name: 'age and income' },
      { call: 'solution(np.array([[7., 3.]]))', expect: '(0.0, 0.0)', name: 'one row' },
      { call: 'solution(X[:, 1:] * -1)', expect: '(0.0, 1.0)', name: 'negative numbers', hidden: true },
      { call: 'solution(np.array([[1., 2.], [1., 4.]]))', expect: '(0.0, 1.0)', name: 'constant column', hidden: true }
    ],
    hint: 'Xs = MinMaxScaler().fit_transform(X); return (float(Xs.min()), float(Xs.max())).',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    Xs = MinMaxScaler().fit_transform(X)\n    return (float(Xs.min()), float(Xs.max()))\n',
    walk: 'MinMaxScaler computes (x - min) / (max - min) per column, so every column lands in [0, 1]. With one row, max equals min and the column becomes 0. Use MinMaxScaler when you need a fixed range.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-04', title: 'RobustScaler ignores outliers',
    idea: 'RobustScaler centres on the median and divides by the interquartile range. Outliers barely move those two numbers, so normal rows keep a sensible scale.',
    brief: 'X is a 2-D float array with one column, and its last row is an outlier. Scale X with RobustScaler().fit_transform(X). Return the scaled value of the last row as a float rounded to 2 decimals.',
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
    hint: 'Xs = RobustScaler().fit_transform(X); the last row is Xs[-1, 0].',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import RobustScaler\n\ndef solution(X):\n    Xs = RobustScaler().fit_transform(X)\n    return round(float(Xs[-1, 0]), 2)\n',
    walk: 'For A the median is 3.5 and the IQR is 2.5, so 100 becomes (100 - 3.5) / 2.5 = 38.6. StandardScaler would give only about 2.2 here, because the outlier inflates the std. Pick RobustScaler when your data has heavy tails.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-05', title: 'OneHotEncoder: one 0/1 column per word',
    idea: 'OneHotEncoder turns one column of words into one 0/1 column per distinct word. Each row gets a 1 in the column of its word.',
    brief: 'C is an array of shape (n, 1) holding strings. Encode it with OneHotEncoder(sparse_output=False).fit_transform(C). Return the shape of the result as a tuple.',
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
    hint: 'out = OneHotEncoder(sparse_output=False).fit_transform(C); return out.shape.',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    out = OneHotEncoder(sparse_output=False).fit_transform(C)\n    return out.shape\n',
    walk: 'Six rows with three different cities give shape (6, 3): one row per input row, one column per city. sparse_output=False gives a normal NumPy array instead of a sparse matrix. The encoder needs a 2-D input, which is why C has shape (n, 1).',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-06', title: 'categories_: the words it found',
    idea: 'After fit, the encoder remembers the words it saw in .categories_. It is a list with one array per input column, sorted alphabetically.',
    brief: 'C is an array of shape (n, 1) holding strings. Fit OneHotEncoder(sparse_output=False) on C. Return the words it found, enc.categories_[0], as a list of plain str.',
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
    hint: 'enc = OneHotEncoder(sparse_output=False); enc.fit(C); then [str(c) for c in enc.categories_[0]].',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C):\n    enc = OneHotEncoder(sparse_output=False)\n    enc.fit(C)\n    return [str(c) for c in enc.categories_[0]]\n',
    walk: 'categories_ has one array per input column, and C has one column, so index [0]. The words come out sorted, which is also the order of the one-hot columns. Converting each to str gives plain Python strings.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-07', title: 'handle_unknown="ignore"',
    idea: 'By default the encoder raises an error on a word it did not see in fit. handle_unknown="ignore" encodes an unknown word as all zeros instead.',
    brief: 'C is an array of shape (n, 1) of strings to fit on; C_new has the same shape rule but may hold new words. Fit OneHotEncoder(sparse_output=False, handle_unknown="ignore") on C. Return the transformed C_new as a 2-D NumPy array.',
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
    hint: 'Pass handle_unknown="ignore" when you build the encoder, then enc.fit(C) and enc.transform(C_new).',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(C, C_new):\n    enc = OneHotEncoder(sparse_output=False, handle_unknown="ignore")\n    enc.fit(C)\n    return enc.transform(C_new)\n',
    walk: 'The encoder learns the three cities from C, so "Rome" gets its 1 in the third column. "Paris" was never seen, so it becomes a row of zeros instead of an error. This is what you want when new words appear after training.',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-08', title: 'OrdinalEncoder: a number per word',
    idea: 'OrdinalEncoder gives each word a number instead of a 0/1 column: 0, 1, 2 and so on in alphabetical order. Same fit_transform call.',
    brief: 'C is an array of shape (n, 1) holding strings. Encode it with OrdinalEncoder().fit_transform(C). The result has shape (n, 1) and holds floats; return its single column as a flat list of Python ints.',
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
    hint: 'codes = OrdinalEncoder().fit_transform(C); then [int(c) for c in codes[:, 0]].',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C):\n    codes = OrdinalEncoder().fit_transform(C)\n    return [int(c) for c in codes[:, 0]]\n',
    walk: 'Alphabetically high comes first, then low, then medium, so they get 0, 1 and 2. The output is a float array of shape (n, 1), so take column 0 and turn each value into an int. This order is only alphabetical and means nothing; the next lesson fixes that.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-09', title: 'OrdinalEncoder with your own order',
    idea: 'Pass categories=[order] to OrdinalEncoder to choose which word is 0, which is 1 and so on. Good for levels like low < medium < high.',
    brief: 'C is an array of shape (n, 1) holding strings, and order is a list giving the wanted order of the words. Encode C with OrdinalEncoder(categories=[order]). Return the codes as a flat list of Python ints.',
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
    hint: 'enc = OrdinalEncoder(categories=[order]); codes = enc.fit_transform(C)[:, 0].',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(C, order):\n    enc = OrdinalEncoder(categories=[order])\n    codes = enc.fit_transform(C)\n    return [int(c) for c in codes[:, 0]]\n',
    walk: 'categories takes one order list per input column, so [order] for our single column. The position in order becomes the code: low is 0, medium is 1, high is 2. Only use OrdinalEncoder when the order means something; otherwise use one-hot.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-10', title: 'SimpleImputer fills NaN with the mean',
    idea: 'SimpleImputer(strategy="mean") fills every NaN in a column with the mean of that column. fit learns the mean, transform writes it into the gaps.',
    brief: 'A is a float array of shape (n, 1) and its first row is NaN. Fill the gap with SimpleImputer(strategy="mean").fit_transform(A). Return the value that replaced the NaN as a float rounded to 2 decimals.',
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
    hint: 'SimpleImputer(strategy="mean").fit_transform(A)[0, 0] is the filled number.',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(A):\n    filled = SimpleImputer(strategy="mean").fit_transform(A)\n    return round(float(filled[0, 0]), 2)\n',
    walk: 'The mean of 2, 4 and 9 is 5, so the NaN becomes 5.0. The NaN itself is skipped when the mean is computed. scikit-learn treats np.nan as missing, not Python None.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-11', title: 'strategy="most_frequent" for words',
    idea: 'A mean makes no sense for words. strategy="most_frequent" fills a missing value with the most common value in the column, so it works for strings.',
    brief: 'C is an object array of shape (n, 1) of strings and its first row is NaN. Fill the gap with SimpleImputer(strategy="most_frequent"). Return the value that replaced the NaN as a plain str.',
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
    hint: 'SimpleImputer(strategy="most_frequent").fit_transform(C)[0, 0], wrapped in str().',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(C):\n    filled = SimpleImputer(strategy="most_frequent").fit_transform(C)\n    return str(filled[0, 0])\n',
    walk: 'In C1, "a" appears twice and "b" once, so the NaN becomes "a". The imputer stores the fill value in .statistics_ after fit. When two values tie, the smaller one wins.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-12', title: 'ColumnTransformer: only the columns you name',
    idea: 'ColumnTransformer applies a transformer to only the columns you name in a DataFrame. Columns you do not name are dropped.',
    brief: 'df is a DataFrame with numeric columns age and income, and maybe other columns. Build ColumnTransformer([("num", StandardScaler(), ["age", "income"])]) and fit-transform df. Return the result as a 2-D NumPy array.',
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
    hint: 'ct = ColumnTransformer([("num", StandardScaler(), ["age", "income"])]); return ct.fit_transform(df).',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(df):\n    ct = ColumnTransformer([("num", StandardScaler(), ["age", "income"])])\n    return ct.fit_transform(df)\n',
    walk: 'Each entry is (name, transformer, list of columns); the name "num" is yours to choose. Only age and income are scaled, and city is in no entry so it is dropped. The result is the same as StandardScaler on those two columns.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-13', title: 'ColumnTransformer with two entries',
    idea: 'A ColumnTransformer can hold several entries. Each entry transforms its own columns, and the results are glued side by side.',
    brief: 'df has numeric columns age and income and a string column city. Build a ColumnTransformer with a "num" entry (StandardScaler on ["age", "income"]) and a "cat" entry (OneHotEncoder(sparse_output=False) on ["city"]). Fit-transform df and return the shape of the result as a tuple.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    # two entries in the same list\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xdf)', out: '(60, 5)' }],
    tests: [
      { call: 'solution(Xdf)', expect: '(60, 5)' },
      { call: 'solution(Xdf.head(10))', expect: '(10, 5)', name: 'ten rows' },
      { call: 'solution(Xdf[Xdf["city"] != "Rome"])', expect: '(43, 4)', name: 'only two cities' },
      { call: 'solution(Xdf[Xdf["city"] == "Oslo"])', expect: '(21, 3)', name: 'one city', hidden: true },
      { call: 'solution(df)', expect: '(60, 5)', name: 'extra column is dropped', hidden: true }
    ],
    hint: 'ct = ColumnTransformer([("num", StandardScaler(), ["age", "income"]), ("cat", OneHotEncoder(sparse_output=False), ["city"])]).',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    return ct.fit_transform(df).shape\n',
    walk: 'The two scaled numeric columns give 2 output columns and the three cities give 3 one-hot columns, so 2 + 3 = 5. With only two cities you get 4. A column in no entry, like bought, is still dropped.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-14', title: 'Pipeline: scaler then model',
    idea: 'A Pipeline can hold a scaler and then a model. pipe.fit scales X and fits the model; pipe.score scales new X the same way and scores it.',
    brief: 'Build a Pipeline with a StandardScaler step named "scale" and a LogisticRegression step named "model". Fit it on X_train and y_train. Return its accuracy on X_test and y_test as a float rounded to 2 decimals.',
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
    hint: 'pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]); pipe.fit(X_train, y_train); pipe.score(X_test, y_test).',
    solution: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X_train, y_train, X_test, y_test):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    pipe.fit(X_train, y_train)\n    return round(float(pipe.score(X_test, y_test)), 2)\n',
    walk: 'A Pipeline is a list of (name, step) pairs, and the last step is the model. pipe.fit scales with the train statistics and fits the model; pipe.score reuses those statistics on the test rows. Here 12 of 15 test rows are right, 0.8.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-15', title: 'make_pipeline names the steps for you',
    idea: 'make_pipeline(step1, step2) builds a Pipeline and names the steps for you: each name is the class name in lowercase. pipe.named_steps maps name to step.',
    brief: 'steps is a list of estimator objects, for example [StandardScaler(), LogisticRegression()]. Build a pipeline with make_pipeline(*steps). Return the list of its step names, in order.',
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
    hint: 'pipe = make_pipeline(*steps); return list(pipe.named_steps).',
    solution: 'from sklearn.pipeline import make_pipeline\n\ndef solution(steps):\n    pipe = make_pipeline(*steps)\n    return list(pipe.named_steps)\n',
    walk: 'make_pipeline takes the steps as separate arguments, so *steps unpacks the list. Each step is named by its lowercase class name; two steps of the same class get -1 and -2. named_steps is a dict, and list() of a dict gives its keys in order.',
    complexity: 'O(1)' },

  { topic: 'prep', id: 'prep-16', title: 'Reach inside: named_steps["model"].coef_',
    idea: 'After fitting a Pipeline, pipe.named_steps["model"] is the fitted model inside it. So pipe.named_steps["model"].coef_ gives its learned coefficients.',
    brief: 'X is a 2-D float array and y a 1-D array of class labels. Fit a Pipeline with steps ("scale", StandardScaler()) and ("model", LogisticRegression()) on X and y. Return the shape of the coef_ of the fitted model as a tuple.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # pipe.named_steps["model"] is the fitted LogisticRegression\n    pass\n',
    setup: DATA + 'X3 = np.column_stack([X, X[:, 0] * X[:, 1]])\ny3 = pd.Categorical(df["city"]).codes\n',
    examples: [{ in: 'solution(X, y)', out: '(1, 2)' }],
    tests: [
      { call: 'solution(X, y)', expect: '(1, 2)' },
      { call: 'solution(X3, y)', expect: '(1, 3)', name: 'three features' },
      { call: 'solution(X, y3)', expect: '(3, 2)', name: 'three classes: one row per class' },
      { call: 'solution(X[:, :1], y)', expect: '(1, 1)', name: 'one feature', hidden: true },
      { call: 'solution(X3, y3)', expect: '(3, 3)', name: 'three classes, three features', hidden: true }
    ],
    hint: 'Fit the pipeline, then pipe.named_steps["model"].coef_.shape.',
    solution: 'import numpy as np\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    pipe.fit(X, y)\n    return pipe.named_steps["model"].coef_.shape\n',
    walk: 'Fitting the pipeline fits every step, so the LogisticRegression inside is a normal fitted model. coef_ has one row for a binary problem, one row per class for 3 or more classes, and one column per feature. pipe["model"] is a shorter spelling of the same lookup.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-17', title: 'get_feature_names_out() names the output columns',
    idea: 'A fitted ColumnTransformer has .get_feature_names_out(). It names every output column as "<entry name>__<feature>", and one-hot columns as "<entry>__<column>_<word>".',
    brief: 'df has columns age, income and city. Build the same two-entry ColumnTransformer as before ("num": StandardScaler on ["age", "income"]; "cat": OneHotEncoder(sparse_output=False) on ["city"]) and fit it on df. Return get_feature_names_out() as a list of plain str.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    # fit the ColumnTransformer, then ask it for the output names\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xdf)', out: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo", "cat__city_Rome"]' }],
    tests: [
      { call: 'solution(Xdf)', expect: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo", "cat__city_Rome"]' },
      { call: 'solution(Xdf[Xdf["city"] != "Rome"])', expect: '["num__age", "num__income", "cat__city_Lima", "cat__city_Oslo"]', name: 'two cities' },
      { call: 'len(solution(Xdf))', expect: '5', name: 'one name per output column' },
      { call: 'solution(Xdf[Xdf["city"] == "Oslo"])', expect: '["num__age", "num__income", "cat__city_Oslo"]', name: 'one city', hidden: true },
      { call: 'all(type(s) is str for s in solution(Xdf))', expect: 'True', name: 'plain str', hidden: true }
    ],
    hint: 'ct.fit(df); return [str(s) for s in ct.get_feature_names_out()].',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    ct.fit(df)\n    return [str(s) for s in ct.get_feature_names_out()]\n',
    walk: 'The transformer must be fitted first, because the one-hot names depend on the words it found. Each name is the entry name, two underscores, then the feature; one-hot adds an underscore and the word. The result is a NumPy array of strings, so convert each to str.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-18', title: 'FunctionTransformer: any function as a step',
    idea: 'FunctionTransformer(func) wraps any plain function, such as np.log1p, as a transformer. Then it can sit in a pipeline like a scaler.',
    brief: 'X is a 2-D array of non-negative floats. Build FunctionTransformer(np.log1p) and fit-transform X with it. Return the result as a 2-D NumPy array.',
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
    hint: 'FunctionTransformer(np.log1p).fit_transform(X).',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import FunctionTransformer\n\ndef solution(X):\n    return FunctionTransformer(np.log1p).fit_transform(X)\n',
    walk: 'FunctionTransformer has nothing to learn; its transform just calls the function on X. log1p(x) is log(1 + x), so 0 stays 0 and e - 1 becomes 1. Any function that keeps the number of rows works.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-19', title: 'A Pipeline inside a ColumnTransformer entry',
    idea: 'An entry of a ColumnTransformer can itself be a Pipeline. So one entry can run an imputer and then a scaler on its columns.',
    brief: 'df has numeric columns age and income with some NaN, plus other columns. Build a ColumnTransformer with one entry "num": a Pipeline of SimpleImputer(strategy="mean") then StandardScaler, on ["age", "income"]. Fit-transform df and return the result as a 2-D NumPy array.',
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
    hint: 'num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())]); ct = ColumnTransformer([("num", num, ["age", "income"])]).',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.impute import SimpleImputer\n\ndef solution(df):\n    num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())])\n    ct = ColumnTransformer([("num", num, ["age", "income"])])\n    return ct.fit_transform(df)\n',
    walk: 'The inner Pipeline runs on just age and income: first the imputer fills the gaps with the column means, then the scaler scales. The outer ColumnTransformer still drops city and bought. Nesting like this is how real preprocessing is built.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-20', title: 'Full pipeline on a mixed DataFrame',
    idea: 'Put it together: a ColumnTransformer as the first step of a Pipeline and a model as the last. The whole thing fits on a raw DataFrame with mixed columns.',
    brief: 'df_train and df_test are DataFrames with columns age, income, city and the target bought. Build a Pipeline with step "prep" (a ColumnTransformer: StandardScaler on ["age", "income"], OneHotEncoder(sparse_output=False) on ["city"]) and step "model" (LogisticRegression). Fit on the train features and target, and return the test accuracy as a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(df_train, df_test)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    # features: drop "bought"; target: the "bought" column\n    pass\n',
    setup: DATA + 'tr, te = train_test_split(df, test_size=0.25, random_state=0)\ntr1, te1 = train_test_split(df, test_size=0.25, random_state=1)\n',
    examples: [{ in: 'solution(tr, te)', out: '0.87' }],
    tests: [
      { call: 'solution(tr, te)', expect: '0.87' },
      { call: 'solution(tr, tr)', expect: '0.93', name: 'train accuracy' },
      { call: 'solution(tr1, te1)', expect: '0.93', name: 'another split', hidden: true },
      { call: 'isinstance(solution(tr, te), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(tr, te.head(1)) in (0.0, 1.0)', expect: 'True', name: 'single test row', hidden: true }
    ],
    hint: 'Pipeline([("prep", ct), ("model", LogisticRegression())]).fit(df_train.drop(columns="bought"), df_train["bought"]).',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    ct = ColumnTransformer([\n        ("num", StandardScaler(), ["age", "income"]),\n        ("cat", OneHotEncoder(sparse_output=False), ["city"]),\n    ])\n    pipe = Pipeline([("prep", ct), ("model", LogisticRegression())])\n    pipe.fit(df_train.drop(columns="bought"), df_train["bought"])\n    return round(float(pipe.score(df_test.drop(columns="bought"), df_test["bought"])), 2)\n',
    walk: 'The ColumnTransformer picks columns by name, so you can hand the pipeline a DataFrame directly. fit scales, one-hot encodes and trains in one go; score repeats the same preprocessing on the test frame with the train statistics. 13 of 15 test rows are right, 0.87.',
    complexity: 'O(n * d * iterations)', capstone: true },

  { topic: 'prep', id: 'prep-21', title: 'Capstone: pipeline with imputation',
    idea: 'Real data has gaps. Give each ColumnTransformer entry its own small Pipeline: imputer then scaler for numbers, imputer then OneHotEncoder for words.',
    brief: 'df_train and df_test are like before but age, income and city contain NaN. Build the full pipeline with an imputer in both entries and LogisticRegression as the "model" step; name the ColumnTransformer step "prep". Fit on train and return a dict {"accuracy": test accuracy rounded to 2 decimals, "n_features": number of output columns of the "prep" step as an int}.',
    fn: 'solution', sig: 'def solution(df_train, df_test)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    # numeric entry: imputer -> scaler; word entry: imputer -> one-hot\n    pass\n',
    setup: DATA + MISSING + 'tr, te = train_test_split(df, test_size=0.25, random_state=0)\n',
    examples: [{ in: 'solution(trm, tem)', out: '{"accuracy": 0.93, "n_features": 5}' }],
    tests: [
      { call: 'solution(trm, tem)', expect: '{"accuracy": 0.93, "n_features": 5}' },
      { call: 'solution(trm, trm)', expect: '{"accuracy": 0.89, "n_features": 5}', name: 'train accuracy' },
      { call: 'solution(tr, te)', expect: '{"accuracy": 0.87, "n_features": 5}', name: 'no missing values at all', hidden: true },
      { call: 'sorted(solution(trm, tem))', expect: '["accuracy", "n_features"]', name: 'dict keys' },
      { call: 'type(solution(trm, tem)["n_features"]) is int', expect: 'True', name: 'n_features is an int', hidden: true },
      { call: 'solution(trm, tem.head(1))["accuracy"] in (0.0, 1.0)', expect: 'True', name: 'single test row', hidden: true }
    ],
    hint: 'num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())]); cat = Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("onehot", OneHotEncoder(sparse_output=False))]); n_features = len(pipe.named_steps["prep"].get_feature_names_out()).',
    solution: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    num = Pipeline([("imp", SimpleImputer(strategy="mean")), ("scale", StandardScaler())])\n    cat = Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("onehot", OneHotEncoder(sparse_output=False))])\n    ct = ColumnTransformer([("num", num, ["age", "income"]), ("cat", cat, ["city"])])\n    pipe = Pipeline([("prep", ct), ("model", LogisticRegression())])\n    pipe.fit(df_train.drop(columns="bought"), df_train["bought"])\n    acc = pipe.score(df_test.drop(columns="bought"), df_test["bought"])\n    n_out = len(pipe.named_steps["prep"].get_feature_names_out())\n    return {"accuracy": round(float(acc), 2), "n_features": int(n_out)}\n',
    walk: 'Each entry of the ColumnTransformer is its own Pipeline, so the imputer runs before the scaler or encoder on just those columns. The imputers learn their fill values on the train rows and reuse them on test rows, so missing test values never cause an error. Two scaled columns plus three city columns make 5 output features.',
    complexity: 'O(n * d * iterations)', capstone: true }

  );
})();
