/* scikit-learn Trainer — topic "prep": Preprocessing & pipelines (16 lessons). */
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

  // Frames with missing values for the capstone (NaN in numeric and in the string column).
  var MISSING = 'dfm = df.copy()\n' +
    'rng2 = np.random.default_rng(1)\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "age"] = np.nan\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "income"] = np.nan\n' +
    'dfm.loc[rng2.choice(n, 6, replace=False), "city"] = np.nan\n' +
    'trm, tem = train_test_split(dfm, test_size=0.25, random_state=0)\n';

  window.LESSONS.push(

  { topic: 'prep', id: 'prep-01', title: 'StandardScaler: mean 0, std 1',
    idea: 'StandardScaler() shifts and stretches each column so its mean is 0 and its standard deviation is 1. Like a model, it has .fit_transform(X): fit learns each column\'s mean and std, transform applies them.',
    brief: 'X is a 2-D float array. Scale it with StandardScaler().fit_transform(X). Return the column means of the result as a list of floats, each rounded to 2 decimals. They should all be 0.0.',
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
    walk: 'StandardScaler computes (x - mean) / std for every column. After that each column has mean 0 (you may see -0.0, which equals 0.0) and std 1. fit_transform does fit and transform in one call. A constant column has std 0; scikit-learn leaves it as 0 instead of dividing by zero.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-02', title: 'Fit on train, transform test',
    idea: 'New: split fit from transform. Call .fit(X_train) once, then .transform(X_test). The test set is scaled with the TRAIN means and stds, so its own means are not exactly 0. Never fit a scaler on the test set.',
    brief: 'X_train and X_test are 2-D float arrays with the same columns. Fit a StandardScaler on X_train only, transform X_test, and return the column means of the transformed X_test as a list of floats rounded to 2 decimals.',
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
    walk: 'fit stores the train mean and std in the scaler. transform applies those stored numbers to any array. The test set is only pushed through, so its means come out near but not at 0. Fitting on the test set would leak test information into the model.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-03', title: 'MinMaxScaler squeezes into [0, 1]',
    idea: 'MinMaxScaler() is a different scaler: each column is mapped so its smallest value becomes 0 and its largest becomes 1. Same .fit_transform(X) interface.',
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
    walk: 'MinMaxScaler computes (x - min) / (max - min) per column, so the range of every column becomes exactly [0, 1]. With a single row, max equals min and the column becomes 0. Use MinMaxScaler when you need a bounded range; use StandardScaler when you care about mean and spread.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-04', title: 'RobustScaler ignores outliers',
    idea: 'RobustScaler() centres on the median and divides by the interquartile range (75th minus 25th percentile). Outliers barely move the median and IQR, so normal rows keep a sensible scale and the outlier stays far away.',
    brief: 'X is a 2-D float array with one column. The last row is an outlier. Scale X with RobustScaler().fit_transform(X) and return the scaled value of the last row as a float rounded to 2 decimals.',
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
    walk: 'For A the median is 3.5 and the IQR is 2.5, so 100 becomes (100 - 3.5) / 2.5 = 38.6. StandardScaler would give only about 2.2 here, because the outlier inflates the std and squashes everything else. Pick RobustScaler when your data has heavy tails.',
    complexity: 'O(n log n)' },

  { topic: 'prep', id: 'prep-05', title: 'OneHotEncoder on a string column',
    idea: 'OneHotEncoder(sparse_output=False) turns one column of categories into one 0/1 column per category. It needs a 2-D input, so reshape a list to (-1, 1). After fitting, .categories_ lists the categories it found, in sorted order.',
    brief: 'col is a list of strings. One-hot encode it with OneHotEncoder(sparse_output=False). Return a tuple (shape, cats): shape is the shape of the encoded array, cats is the list of category names (plain str) from encoder.categories_[0].',
    fn: 'solution', sig: 'def solution(col)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(col):\n    # reshape to (-1, 1) first\n    pass\n',
    setup: DATA + 'col6 = ["Oslo", "Rome", "Lima", "Oslo", "Rome", "Oslo"]\n',
    examples: [{ in: 'solution(col6)', out: '((6, 3), ["Lima", "Oslo", "Rome"])' }],
    tests: [
      { call: 'solution(col6)', expect: '((6, 3), ["Lima", "Oslo", "Rome"])' },
      { call: 'solution(["b", "a", "b"])', expect: '((3, 2), ["a", "b"])', name: 'sorted categories' },
      { call: 'solution(list(df["city"]))', expect: '((60, 3), ["Lima", "Oslo", "Rome"])', name: 'whole city column' },
      { call: 'solution(["x"])', expect: '((1, 1), ["x"])', name: 'one value', hidden: true },
      { call: 'solution(["d", "c", "b", "a"])[0]', expect: '(4, 4)', name: 'all different', hidden: true }
    ],
    hint: 'enc = OneHotEncoder(sparse_output=False); out = enc.fit_transform(np.array(col).reshape(-1, 1)).',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(col):\n    enc = OneHotEncoder(sparse_output=False)\n    out = enc.fit_transform(np.array(col).reshape(-1, 1))\n    return (out.shape, [str(c) for c in enc.categories_[0]])\n',
    walk: 'Each row gets a 1 in the column of its category and 0 elsewhere, so 6 rows with 3 cities give shape (6, 3). categories_ is a list with one array per input column; index [0] is our only column. sparse_output=False gives a normal NumPy array instead of a sparse matrix.',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-06', title: 'handle_unknown="ignore"',
    idea: 'By default OneHotEncoder raises an error when it meets a category it did not see during fit. handle_unknown="ignore" encodes an unknown category as all zeros instead.',
    brief: 'col is a list of strings to fit on; col_new is a list of strings to transform, and it may hold categories that are not in col. Fit OneHotEncoder(sparse_output=False, handle_unknown="ignore") on col and return the transformed col_new as a 2-D NumPy array.',
    fn: 'solution', sig: 'def solution(col, col_new)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(col, col_new):\n    # fit on col, transform col_new\n    pass\n',
    setup: DATA + 'col6 = ["Oslo", "Rome", "Lima", "Oslo", "Rome", "Oslo"]\n',
    examples: [{ in: 'solution(col6, ["Rome", "Paris"])', out: 'np.array([[0., 0., 1.], [0., 0., 0.]])' }],
    tests: [
      { call: 'solution(col6, ["Rome", "Paris"])', expect: 'np.array([[0., 0., 1.], [0., 0., 0.]])' },
      { call: 'solution(col6, ["Lima"])', expect: 'np.array([[1., 0., 0.]])', name: 'known value' },
      { call: 'solution(col6, ["Paris", "Berlin"]).sum()', expect: '0.0', name: 'all unknown' },
      { call: 'solution(col6, col6).shape', expect: '(6, 3)', name: 'shape follows the fit' },
      { call: 'solution(["a", "b"], ["b", "c", "a"])', expect: 'np.array([[0., 1.], [0., 0.], [1., 0.]])', hidden: true }
    ],
    hint: 'Pass handle_unknown="ignore" when you build the encoder, then enc.fit(...) on col and enc.transform(...) on col_new.',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OneHotEncoder\n\ndef solution(col, col_new):\n    enc = OneHotEncoder(sparse_output=False, handle_unknown="ignore")\n    enc.fit(np.array(col).reshape(-1, 1))\n    return enc.transform(np.array(col_new).reshape(-1, 1))\n',
    walk: 'The encoder learns the three cities from col. "Rome" gets its 1 in the third column. "Paris" was never seen, so with handle_unknown="ignore" it becomes a row of zeros instead of an error. This is what you want in production, where new categories appear after training.',
    complexity: 'O(n * k)' },

  { topic: 'prep', id: 'prep-07', title: 'OrdinalEncoder with an explicit order',
    idea: 'OrdinalEncoder turns categories into integers 0, 1, 2, ... Pass categories=[order] to say which category is 0, which is 1, and so on, instead of the default alphabetical order. Good for ordered levels like low < medium < high.',
    brief: 'col is a list of strings and order is a list giving the wanted order of the categories. Encode col with OrdinalEncoder(categories=[order]) and return the codes as a flat list of Python ints.',
    fn: 'solution', sig: 'def solution(col, order)',
    starter: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(col, order):\n    # your code here\n    pass\n',
    setup: DATA + 'sizes = ["low", "high", "medium", "low"]\n',
    examples: [{ in: 'solution(sizes, ["low", "medium", "high"])', out: '[0, 2, 1, 0]' }],
    tests: [
      { call: 'solution(sizes, ["low", "medium", "high"])', expect: '[0, 2, 1, 0]' },
      { call: 'solution(sizes, ["high", "medium", "low"])', expect: '[2, 0, 1, 2]', name: 'reversed order' },
      { call: 'solution(["S", "XL", "M", "L", "S"], ["S", "M", "L", "XL"])', expect: '[0, 3, 1, 2, 0]', name: 'four levels' },
      { call: 'solution(["medium"], ["low", "medium", "high"])', expect: '[1]', name: 'one value', hidden: true },
      { call: 'type(solution(sizes, ["low", "medium", "high"])[0]) is int', expect: 'True', name: 'plain ints', hidden: true }
    ],
    hint: 'enc = OrdinalEncoder(categories=[order]); codes = enc.fit_transform(np.array(col).reshape(-1, 1)).ravel().',
    solution: 'import numpy as np\nfrom sklearn.preprocessing import OrdinalEncoder\n\ndef solution(col, order):\n    enc = OrdinalEncoder(categories=[order])\n    codes = enc.fit_transform(np.array(col).reshape(-1, 1))\n    return [int(c) for c in codes.ravel()]\n',
    walk: 'categories takes a list with one order per input column, so [order] for our single column. The position in order becomes the code: low is 0, medium is 1, high is 2. The output is a float (n, 1) array, so ravel it and convert each value to int. Only use OrdinalEncoder when the order means something; otherwise one-hot.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-08', title: 'SimpleImputer fills missing values',
    idea: 'SimpleImputer(strategy="mean") replaces each NaN with the column mean learned in fit. For strings, strategy="most_frequent" replaces missing values with the most common value. Both use the usual .fit_transform.',
    brief: 'A is a float array of shape (n, 1) whose first row is NaN. C is an object array of shape (n, 1) of strings whose first row is NaN. Fill A with the mean and C with the most frequent value. Return a tuple (num, text): num is the value that replaced the NaN in A, a float rounded to 2 decimals; text is the str that replaced the NaN in C.',
    fn: 'solution', sig: 'def solution(A, C)',
    starter: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(A, C):\n    # the missing value is always in the first row\n    pass\n',
    setup: DATA + 'B = np.array([[np.nan], [2.], [4.], [9.]])\nC1 = np.array([np.nan, "a", "b", "a"], dtype=object).reshape(-1, 1)\nB2 = np.array([[np.nan], [1.5], [2.], [2.5], [10.]])\nC2 = np.array([np.nan, "Rome", "Oslo", "Oslo", "Oslo", "Rome"], dtype=object).reshape(-1, 1)\n',
    examples: [{ in: 'solution(B, C1)', out: '(5.0, "a")' }],
    tests: [
      { call: 'solution(B, C1)', expect: '(5.0, "a")' },
      { call: 'solution(B2, C2)', expect: '(4.0, "Oslo")', name: 'another pair' },
      { call: 'solution(np.array([[np.nan], [7.]]), np.array([np.nan, "z"], dtype=object).reshape(-1, 1))', expect: '(7.0, "z")', name: 'one real value' },
      { call: 'solution(np.array([[np.nan], [1.], [2.]]), C1)', expect: '(1.5, "a")', name: 'mean is a fraction', hidden: true },
      { call: 'type(solution(B, C1)[1]) is str', expect: 'True', name: 'plain str', hidden: true }
    ],
    hint: 'SimpleImputer(strategy="mean").fit_transform(A)[0, 0] is the filled number; do the same with strategy="most_frequent" on C.',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef solution(A, C):\n    num = SimpleImputer(strategy="mean").fit_transform(A)\n    text = SimpleImputer(strategy="most_frequent").fit_transform(C)\n    return (round(float(num[0, 0]), 2), str(text[0, 0]))\n',
    walk: 'The mean of 2, 4 and 9 is 5, so the NaN in B becomes 5.0. In C, "a" appears twice and "b" once, so the NaN becomes "a". fit learns the fill value (it is stored in .statistics_) and transform writes it into the gaps. Note that scikit-learn treats np.nan as missing, not Python None.',
    complexity: 'O(n)' },

  { topic: 'prep', id: 'prep-09', title: 'ColumnTransformer: different steps per column',
    idea: 'ColumnTransformer applies different transformers to different columns of a DataFrame and glues the results side by side. Each entry is (name, transformer, list_of_columns). Columns you do not list are dropped by default.',
    brief: 'df is a DataFrame with numeric columns age and income and a string column city. Build a ColumnTransformer that applies StandardScaler to ["age", "income"] and OneHotEncoder(sparse_output=False) to ["city"]. Fit-transform df and return the shape of the result as a tuple.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(df):\n    # your code here\n    pass\n',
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
    walk: 'The two scaled numeric columns give 2 output columns and the three cities give 3 one-hot columns, so 2 + 3 = 5. With only two cities you get 4. The names "num" and "cat" are yours to choose. A column that is in df but not in any entry, like bought, is dropped (remainder="drop" is the default).',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-10', title: 'Pipeline: scaler then model',
    idea: 'Pipeline chains steps into one object that acts like a model. Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]) has .fit and .score: fit scales X then fits the model; score scales new X the same way and scores it. No leaking, no forgetting to transform.',
    brief: 'Build a Pipeline with a StandardScaler step named "scale" and a LogisticRegression step named "model". Fit it on X_train and y_train, then return its accuracy on X_test and y_test as a float rounded to 2 decimals.',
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
    walk: 'A Pipeline is a list of (name, step) pairs. Every step but the last must have fit_transform; the last is the model. pipe.fit scales with the train statistics and fits the model; pipe.score reuses those same statistics on the test rows. The test accuracy here is 12 of 15 rows, 0.8.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-11', title: 'make_pipeline names the steps for you',
    idea: 'make_pipeline(step1, step2, ...) builds a Pipeline without you writing names: each step is named after its class in lowercase ("standardscaler", "logisticregression"). .named_steps is a dict from name to step.',
    brief: 'steps is a list of scikit-learn estimator objects, for example [StandardScaler(), LogisticRegression()]. Build a pipeline from them with make_pipeline(*steps) and return the list of its step names, in order.',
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
    walk: 'make_pipeline takes the steps as separate arguments, so *steps unpacks the list. It lowercases each class name to make the step name; two steps of the same class get -1 and -2. named_steps is a dict, and list() of a dict gives its keys in order. pipe.steps gives the same as (name, step) pairs.',
    complexity: 'O(1)' },

  { topic: 'prep', id: 'prep-12', title: 'Reach inside: named_steps["model"].coef_',
    idea: 'After fitting a Pipeline, pipeline.named_steps["name"] returns that fitted step. So named_steps["model"].coef_ is the model\'s learned coefficients, computed on the scaled features.',
    brief: 'X is a 2-D float array and y a 1-D array of class labels. Fit a Pipeline with steps ("scale", StandardScaler()) and ("model", LogisticRegression()) on X and y. Return the shape of the fitted model\'s coef_ as a tuple.',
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
    walk: 'Fitting the pipeline fits every step, so the LogisticRegression inside is a normal fitted model. coef_ has one row per class for 3 or more classes and one row for binary problems, and one column per input feature. Because the features were scaled first, these coefficients are comparable to each other. pipe["model"] is a shorter spelling of the same lookup.',
    complexity: 'O(n * d * iterations)' },

  { topic: 'prep', id: 'prep-13', title: 'get_feature_names_out() after a ColumnTransformer',
    idea: 'A fitted ColumnTransformer has .get_feature_names_out(), which names every output column as "<step name>__<feature>". One-hot columns are named "<step>__<column>_<category>". Use it to label the transformed array.',
    brief: 'df has columns age, income and city. Build the same ColumnTransformer as before (StandardScaler on ["age", "income"] named "num", OneHotEncoder(sparse_output=False) on ["city"] named "cat"), fit it on df, and return get_feature_names_out() as a list of plain str.',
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
    walk: 'The transformer must be fitted first, because the one-hot names depend on the categories it found. Each name is the step name, two underscores, then the feature name; one-hot adds an underscore and the category. get_feature_names_out returns a NumPy array of strings, so wrap it in a list and convert each to str. These names are handy as columns for a DataFrame of the transformed data.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-14', title: 'FunctionTransformer: any function as a step',
    idea: 'FunctionTransformer(func) wraps a plain function such as np.log1p into a transformer, so you can put it in a pipeline. log1p(x) = log(1 + x) is a common fix for skewed positive columns like income.',
    brief: 'X is a 2-D array of non-negative floats. Build a pipeline of FunctionTransformer(np.log1p) followed by StandardScaler, fit-transform X with it, and return the result as a 2-D NumPy array.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'import numpy as np\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import FunctionTransformer, StandardScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: DATA + 'from sklearn.preprocessing import StandardScaler\nexp14 = StandardScaler().fit_transform(np.log1p(X)).round(2)\nE = np.array([[0.], [np.e - 1]])\n',
    examples: [{ in: 'solution(E).round(2)', out: 'np.array([[-1.], [1.]])' }],
    tests: [
      { call: 'solution(E).round(2)', expect: 'np.array([[-1.], [1.]])' },
      { call: 'solution(X).round(2)', expect: 'exp14', name: 'age and income' },
      { call: 'solution(X).shape', expect: '(60, 2)', name: 'shape is kept' },
      { call: 'np.allclose(solution(X), StandardScaler().fit_transform(X))', expect: 'False', name: 'the log step changes the result' },
      { call: 'solution(X).mean(axis=0).round(2)', expect: 'np.array([0., 0.])', name: 'still centred', hidden: true },
      { call: 'solution(np.array([[0., 1.], [0., 3.]])).round(2)', expect: 'np.array([[0., -1.], [0., 1.]])', name: 'constant column', hidden: true }
    ],
    hint: 'make_pipeline(FunctionTransformer(np.log1p), StandardScaler()).fit_transform(X).',
    solution: 'import numpy as np\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import FunctionTransformer, StandardScaler\n\ndef solution(X):\n    pipe = make_pipeline(FunctionTransformer(np.log1p), StandardScaler())\n    return pipe.fit_transform(X)\n',
    walk: 'FunctionTransformer has nothing to learn; its transform just calls the function on X. log1p of 0 is 0 and log1p of e - 1 is 1, and scaling those two values gives -1 and 1. Putting the function inside the pipeline means it is applied to test data too, automatically. Any function that maps an array to an array of the same number of rows works.',
    complexity: 'O(n * d)' },

  { topic: 'prep', id: 'prep-15', title: 'Full pipeline on a mixed DataFrame',
    idea: 'Put it together: a ColumnTransformer as the first step of a Pipeline and a model as the last. The whole thing fits on a raw DataFrame with mixed column types and scores on another one.',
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
    walk: 'The ColumnTransformer picks columns by name, so you can hand the pipeline a DataFrame directly. fit scales, one-hot encodes and trains in one go; score repeats the exact same preprocessing on the test frame with the train statistics. 13 of 15 test rows are right, 0.87. One object, no leakage, easy to cross-validate later.',
    complexity: 'O(n * d * iterations)', capstone: true },

  { topic: 'prep', id: 'prep-16', title: 'Capstone: pipeline with imputation',
    idea: 'Real data has gaps. Put a small Pipeline inside each ColumnTransformer branch: SimpleImputer then the scaler for numbers, SimpleImputer(strategy="most_frequent") then OneHotEncoder for strings. The outer pipeline stays the same.',
    brief: 'df_train and df_test are like before but age, income and city contain NaN. Build the full pipeline with imputation in both branches and LogisticRegression as the "model" step; name the ColumnTransformer step "prep". Fit on train and return a dict {"accuracy": test accuracy rounded to 2 decimals, "n_features": number of output columns of the "prep" step as an int}.',
    fn: 'solution', sig: 'def solution(df_train, df_test)',
    starter: 'import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(df_train, df_test):\n    # numeric branch: imputer -> scaler; categorical branch: imputer -> one-hot\n    pass\n',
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
    walk: 'Pipelines nest: each branch of the ColumnTransformer is itself a Pipeline, so the imputer runs before the scaler or encoder on just those columns. The imputers learn their fill values on the train rows and reuse them on test rows, so missing test values never cause an error. Two scaled numeric columns plus three city columns make 5 output features. This structure, prep then model, is the template for every later topic.',
    complexity: 'O(n * d * iterations)', capstone: true }

  );
})();
