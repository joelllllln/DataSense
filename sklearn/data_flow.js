/* scikit-learn Trainer — topic "flow": The fit / predict workflow (20 lessons, one small step each). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Shared inputs, built once per lesson before the learner's code runs (np, pd and sklearn are pre-imported).
  // make_regression / make_classification with a fixed random_state give the same rows on every platform.
  var BASE = 'from sklearn.datasets import make_regression, make_classification\n' +
    'X4 = np.array([[1], [2], [3], [4]])\n' +
    'y4 = np.array([2, 4, 6, 8])\n' +
    'XR, yR = make_regression(n_samples=100, n_features=3, noise=10.0, random_state=0)\n' +
    'XR2, yR2 = make_regression(n_samples=60, n_features=1, noise=20.0, random_state=1)\n' +
    'XC, yC = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, class_sep=2.0, random_state=0)\n' +
    'XI, yI = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, weights=[0.7, 0.3], class_sep=2.0, random_state=5)\n' +
    'XS = np.array([[0], [1], [2], [10], [11], [12]])\n' +
    'yS = np.array([0, 0, 0, 1, 1, 1])\n' +
    'XP = np.arange(40).reshape(-1, 1)\n' +
    'yP = (np.arange(40) >= 20).astype(int)\n' +
    'X3 = np.arange(160).reshape(-1, 1)\n' +
    'y3 = np.repeat([0, 1, 2], [80, 40, 40])\n';
  // A fitted classifier for the lessons that compare predictions on 200 rows (same solver, same machine, so exact).
  var CLF = 'LRC = linear_model.LogisticRegression(max_iter=1000).fit(XC, yC)\n' +
    'PRED_C = LRC.predict(XC)\n' +
    'PROBA_C = LRC.predict_proba(XC)[:, 1].round(3)\n';
  // String-label versions of the same targets.
  var STR = 'yS_str = np.array(["dog", "dog", "dog", "cat", "cat", "cat"])\n' +
    'yC_str = np.where(yC == 1, "yes", "no")\n' +
    'X9 = np.arange(9).reshape(-1, 1)\n' +
    'y9 = np.array(["b", "b", "b", "a", "a", "a", "c", "c", "c"])\n';
  window.LESSONS.push(

  { topic: 'flow', id: 'flow-01', title: 'Teach a model with fit',
    idea: 'model.fit(X, y) teaches the model from the rows of X and the answers in y.',
    brief: 'Make a LinearRegression and fit it on X and y. Return type(model).__name__ (a string).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4)', out: '"LinearRegression"' }],
    tests: [
      { call: 'solution(X4, y4)', expect: '"LinearRegression"' },
      { call: 'solution(XR, yR)', expect: '"LinearRegression"', name: '100 rows, 3 features' },
      { call: 'type(solution(X4, y4)).__name__', expect: '"str"', name: 'returns a string' },
      { call: 'solution(X4, [2, 4, 6, 8])', expect: '"LinearRegression"', name: 'y as a list' },
      { call: 'solution(XR2, yR2)', expect: '"LinearRegression"', name: 'one feature', hidden: true }
    ],
    hint: 'model.fit(X, y), then return type(model).__name__',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return type(model).__name__\n',
    walk: 'LinearRegression() makes an empty model. fit stores what it learned inside that same model.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-02', title: 'Predict new rows',
    idea: 'After fit, model.predict(X_new) gives one guess per row of X_new, as a 1-D array.',
    brief: 'Fit a LinearRegression on X and y. Return model.predict(X_new) rounded to 2 (an array of shape (n,)).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    # model = LinearRegression()\n    # model.fit(X, y)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, np.array([[5], [10]]))', out: 'np.array([10., 20.])' }],
    tests: [
      { call: 'solution(X4, y4, np.array([[5], [10]]))', expect: 'np.array([10., 20.])' },
      { call: 'solution(X4, y4, np.array([[5], [10]])).shape', expect: '(2,)', name: 'shape (n,)' },
      { call: 'solution(X4, y4, np.array([[6]]))', expect: 'np.array([12.])', name: 'one new row' },
      { call: 'solution(XR, yR, XR[:3])', expect: 'np.array([-34.0, -7.73, -84.4])', name: '3 features' },
      { call: 'solution(XR2, yR2, np.array([[0.0], [1.0]]))', expect: 'np.array([4.16, 75.59])', name: 'noisy line', hidden: true }
    ],
    hint: 'model.predict(X_new).round(2)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new).round(2)\n',
    walk: 'fit learns a line. predict puts each new row on that line and gives back one number per row.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-03', title: 'Turn a list into a column',
    idea: 'X must be 2-D, but a plain list is 1-D. np.array(xs).reshape(-1, 1) makes it one column.',
    brief: 'xs is a list of numbers. Return it as a NumPy array of shape (n, 1).', fn: 'solution', sig: 'def solution(xs)',
    starter: 'import numpy as np\n\ndef solution(xs):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([1, 2, 3])', out: 'np.array([[1], [2], [3]])' }],
    tests: [
      { call: 'solution([1, 2, 3])', expect: 'np.array([[1], [2], [3]])' },
      { call: 'solution([1, 2, 3]).shape', expect: '(3, 1)', name: 'shape (n, 1)' },
      { call: 'solution([5])', expect: 'np.array([[5]])', name: 'one value' },
      { call: 'solution([0.5, 1.5])', expect: 'np.array([[0.5], [1.5]])', name: 'floats' },
      { call: 'solution(list(range(10))).shape', expect: '(10, 1)', name: 'ten values', hidden: true },
      { call: 'solution([1, 2, 3, 4]).ndim', expect: '2', name: 'two dimensions', hidden: true }
    ],
    hint: 'np.array(xs).reshape(-1, 1)',
    solution: 'import numpy as np\n\ndef solution(xs):\n    return np.array(xs).reshape(-1, 1)\n',
    walk: 'reshape(-1, 1) asks for one column and lets NumPy count the rows. scikit-learn needs this even for one feature.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-04', title: 'Reshape, then fit and predict',
    idea: 'Reshape the list before fit and again before predict. y can stay a plain 1-D list.',
    brief: 'Reshape xs and xs_new into columns. Fit a LinearRegression on xs and y. Return predictions for xs_new, rounded to 2 (an array).', fn: 'solution', sig: 'def solution(xs, y, xs_new)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(xs, y, xs_new):\n    # X = np.array(xs).reshape(-1, 1)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([1, 2, 3, 4], [2, 4, 6, 8], [5, 10])', out: 'np.array([10., 20.])' }],
    tests: [
      { call: 'solution([1, 2, 3, 4], [2, 4, 6, 8], [5, 10])', expect: 'np.array([10., 20.])' },
      { call: 'solution([1, 2, 3, 4], [2, 4, 6, 8], [5, 10]).shape', expect: '(2,)', name: 'shape (n,)' },
      { call: 'solution([0, 1, 2], [1, 3, 5], [3])', expect: 'np.array([7.])', name: 'one new value' },
      { call: 'solution([1, 2, 3], [3, 2, 1], [0, 4])', expect: 'np.array([4., 0.])', name: 'falling line' },
      { call: 'solution(list(range(10)), [3 * i + 1 for i in range(10)], [20, 30])', expect: 'np.array([61., 91.])', name: 'ten points', hidden: true },
      { call: 'solution(XR2[:, 0].tolist(), yR2.tolist(), [0.0, 1.0])', expect: 'np.array([4.16, 75.59])', name: 'noisy line', hidden: true }
    ],
    hint: 'X_new = np.array(xs_new).reshape(-1, 1)',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(xs, y, xs_new):\n    X = np.array(xs).reshape(-1, 1)\n    X_new = np.array(xs_new).reshape(-1, 1)\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new).round(2)\n',
    walk: 'fit and predict both want 2-D input, so both lists need the reshape. y stays 1-D.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-05', title: 'score: R squared',
    idea: 'model.score(X, y) grades a regressor with R squared. 1.0 is perfect. 0.0 is no better than the mean.',
    brief: 'Fit a LinearRegression on X and y. Return model.score(X, y) as a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4)', out: '1.0' }, { in: 'solution(XR, yR)', out: '0.983' }],
    tests: [
      { call: 'solution(X4, y4)', expect: '1.0', name: 'perfect line' },
      { call: 'solution(XR, yR)', expect: '0.983', name: '3 features with noise' },
      { call: 'solution(XR2, yR2)', expect: '0.94', name: 'one noisy feature' },
      { call: 'type(solution(X4, y4))', expect: 'float', name: 'returns a float' },
      { call: 'solution(np.array([[0], [1], [2], [3]]), np.array([0, 1, 1, 2]))', expect: '0.9', name: 'small set', hidden: true }
    ],
    hint: 'round(float(model.score(X, y)), 3)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.score(X, y)), 3)\n',
    walk: 'score predicts every row of X and compares with y. On a perfect line every guess is right, so it is 1.0.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-06', title: 'train_test_split',
    idea: 'train_test_split(X, y) shuffles the rows and cuts them into four pieces: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with test_size=0.25 and random_state=0. Return X_test.shape (a tuple).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR)', out: '(25, 3)' }],
    tests: [
      { call: 'solution(XR, yR)', expect: '(25, 3)' },
      { call: 'solution(XC, yC)', expect: '(50, 4)', name: '200 rows' },
      { call: 'solution(XR2, yR2)', expect: '(15, 1)', name: 'one feature' },
      { call: 'solution(X4, y4)', expect: '(1, 1)', name: 'four rows' },
      { call: 'type(solution(XR, yR))', expect: 'tuple', name: 'returns a tuple', hidden: true },
      { call: 'len(solution(XR, yR))', expect: '2', name: 'X_test is 2-D, not y_test', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(...)',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return X_test.shape\n',
    walk: 'The pieces come back in a fixed order: the two X pieces, then the two y pieces. The column count does not change.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-07', title: 'test_size sets the test share',
    idea: 'test_size is the share of rows kept for testing. 0.25 means a quarter. A whole number means that many rows.',
    brief: 'Split X and y with test_size=size and random_state=0. Return the number of test rows, len(X_test) (an int).', fn: 'solution', sig: 'def solution(X, y, size)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y, size):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR, 0.25)', out: '25' }],
    tests: [
      { call: 'solution(XR, yR, 0.25)', expect: '25' },
      { call: 'solution(XR, yR, 0.5)', expect: '50', name: 'half the rows' },
      { call: 'solution(XC, yC, 0.1)', expect: '20', name: '200 rows' },
      { call: 'solution(XR, yR, 10)', expect: '10', name: 'a whole number is a row count' },
      { call: 'type(solution(XR, yR, 0.25))', expect: 'int', name: 'returns an int', hidden: true },
      { call: 'solution(XR2, yR2, 0.2)', expect: '12', name: '60 rows', hidden: true }
    ],
    hint: 'Split with test_size=size, then return len(X_test)',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y, size):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=size, random_state=0)\n    return len(X_test)\n',
    walk: 'With 100 rows, test_size=0.25 keeps 25 rows for testing. All the other rows go to training.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-08', title: 'random_state repeats the shuffle',
    idea: 'random_state is the seed of the shuffle. The same seed gives the same rows every time.',
    brief: 'Split X and y twice (test_size=0.25): with random_state=a, then b. Return True if the two X_test arrays are equal (a bool).', fn: 'solution', sig: 'def solution(X, y, a, b)',
    starter: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y, a, b):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR, 0, 0)', out: 'True' }, { in: 'solution(XR, yR, 0, 1)', out: 'False' }],
    tests: [
      { call: 'solution(XR, yR, 0, 0)', expect: 'True', name: 'same seed, same rows' },
      { call: 'solution(XR, yR, 0, 1)', expect: 'False', name: 'different seeds' },
      { call: 'solution(XC, yC, 42, 42)', expect: 'True', name: 'any seed repeats' },
      { call: 'type(solution(XR, yR, 0, 0))', expect: 'bool', name: 'returns a bool' },
      { call: 'solution(XC, yC, 1, 2)', expect: 'False', name: 'seeds 1 and 2', hidden: true },
      { call: 'solution(XR2, yR2, 7, 7)', expect: 'True', name: 'one feature', hidden: true }
    ],
    hint: 'bool(np.array_equal(X_test_a, X_test_b))',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y, a, b):\n    X_test_a = train_test_split(X, y, test_size=0.25, random_state=a)[1]\n    X_test_b = train_test_split(X, y, test_size=0.25, random_state=b)[1]\n    return bool(np.array_equal(X_test_a, X_test_b))\n',
    walk: 'The same seed gives the same shuffle, so the test rows match. A different seed picks different rows.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-09', title: 'Fit on train, score on test',
    idea: 'The honest grade: fit on the train pieces only, then score on the test pieces the model never saw.',
    brief: 'Split (test_size=0.25, random_state=0). Fit a LinearRegression on train. Return its test score, a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE + 'X20 = np.arange(20).reshape(-1, 1)\ny20 = 3 * np.arange(20) + 1\n',
    examples: [{ in: 'solution(XR, yR)', out: '0.976' }],
    tests: [
      { call: 'solution(XR, yR)', expect: '0.976' },
      { call: 'solution(XR2, yR2)', expect: '0.853', name: 'one noisy feature' },
      { call: 'solution(X20, y20)', expect: '1.0', name: 'perfect line' },
      { call: 'type(solution(XR, yR))', expect: 'float', name: 'returns a float' },
      { call: 'solution(XR, yR) < 0.983', expect: 'True', name: 'below the training score', hidden: true }
    ],
    hint: 'model.fit(X_train, y_train), then model.score(X_test, y_test)',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'The test rows are new to the model, so their score is the one that counts. It is often a bit lower than the train score.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-10', title: 'stratify keeps the class balance',
    idea: 'For class labels, add stratify=y to the split. Each class then keeps the same share in train and test.',
    brief: 'Split with test_size=0.25, random_state=0 and stratify=y. Return how many labels in y_test are 1 (an int).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XI, yI)', out: '15' }],
    tests: [
      { call: 'solution(XI, yI)', expect: '15', name: '30 percent of 50 test rows' },
      { call: 'solution(XC, yC)', expect: '25', name: 'balanced classes' },
      { call: 'solution(X3, y3)', expect: '10', name: 'three classes' },
      { call: 'type(solution(XI, yI))', expect: 'int', name: 'returns an int' },
      { call: 'solution(XP, yP)', expect: '5', name: '40 rows', hidden: true },
      { call: 'solution(XS, yS)', expect: '1', name: 'six rows', hidden: true }
    ],
    hint: 'int((y_test == 1).sum())',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return int((y_test == 1).sum())\n',
    walk: 'stratify=y splits each class on its own. A class that is 30 percent of y is also 30 percent of y_test.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-11', title: 'A classifier: LogisticRegression',
    idea: 'LogisticRegression is a classifier: predict gives a class label for each row. The steps are the same.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the predicted labels for X_new (an array).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: BASE + CLF,
    examples: [{ in: 'solution(XS, yS, np.array([[1], [11]]))', out: 'np.array([0, 1])' }],
    tests: [
      { call: 'solution(XS, yS, np.array([[1], [11]]))', expect: 'np.array([0, 1])' },
      { call: 'solution(XS, yS, np.array([[5], [7]]))', expect: 'np.array([0, 1])', name: 'between the groups' },
      { call: 'solution(XC, yC, XC).shape', expect: '(200,)', name: 'shape (n,)' },
      { call: 'solution(XC, yC, XC)', expect: 'PRED_C', name: '200 rows, 4 features' },
      { call: 'bool((solution(XC, yC, XC) == yC).mean() > 0.9)', expect: 'True', name: 'mostly right on its own rows', hidden: true },
      { call: 'solution(XC, yC, XC[:20])', expect: 'PRED_C[:20]', name: 'first 20 rows', hidden: true }
    ],
    hint: 'Make, fit, predict, just like LinearRegression',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'predict now returns labels, not points on a line. max_iter=1000 just gives the solver enough steps.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-12', title: 'predict_proba',
    idea: 'model.predict_proba(X_new) gives probabilities, one column per class. Column 1 is the chance of class 1.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the class 1 probability for each row of X_new, rounded to 3 (shape (n,)).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # model.predict_proba(X_new) has shape (n, 2)\n    # your code here\n    pass\n',
    setup: BASE + CLF,
    examples: [{ in: 'solution(XS, yS, np.array([[1], [11]]))', out: 'np.array([0.023, 0.977])' }],
    tests: [
      { call: 'solution(XS, yS, np.array([[1], [11]]))', expect: 'np.array([0.023, 0.977])' },
      { call: 'solution(XS, yS, np.array([[1], [11]])).shape', expect: '(2,)', name: 'shape (n,), not (n, 2)' },
      { call: 'solution(XC, yC, XC)', expect: 'PROBA_C', name: '200 rows' },
      { call: 'bool(((solution(XC, yC, XC) >= 0) & (solution(XC, yC, XC) <= 1)).all())', expect: 'True', name: 'between 0 and 1' },
      { call: '(solution(XC, yC, XC) >= 0.5).astype(int)', expect: 'PRED_C', name: 'threshold 0.5 gives predict', hidden: true },
      { call: 'solution(XS, yS, np.array([[6]]))', expect: 'np.array([0.5])', name: 'half way between the groups', hidden: true }
    ],
    hint: 'model.predict_proba(X_new)[:, 1].round(3)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new)[:, 1].round(3)\n',
    walk: 'The two numbers in each row add up to 1. [:, 1] keeps the second column. A row at 0.5 sits right on the boundary.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-13', title: 'classes_ lists the labels',
    idea: 'After fit, model.classes_ lists the labels found in y, sorted. The _ at the end marks a value learned by fit.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return model.classes_ as a list.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE + 'y25 = np.where(yS == 1, 5, 2)\n',
    examples: [{ in: 'solution(XS, yS)', out: '[0, 1]' }],
    tests: [
      { call: 'solution(XS, yS)', expect: '[0, 1]' },
      { call: 'solution(X3, y3)', expect: '[0, 1, 2]', name: 'three classes' },
      { call: 'solution(XC, yC)', expect: '[0, 1]', name: '200 rows' },
      { call: 'len(solution(X3, y3))', expect: '3', name: 'one entry per class' },
      { call: 'solution(XS, y25)', expect: '[2, 5]', name: 'labels need not start at 0', hidden: true },
      { call: 'type(solution(XS, yS))', expect: 'list', name: 'returns a list', hidden: true }
    ],
    hint: 'list(model.classes_)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return list(model.classes_)\n',
    walk: 'fit collects the unique labels in y and sorts them. classes_ is also the column order of predict_proba.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-14', title: 'String labels',
    idea: 'y does not have to be numbers. Fit on string labels and predict gives strings back.',
    brief: 'y holds string labels. Fit LogisticRegression(max_iter=1000) on X and y. Return the labels predicted for X_new as a list.', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: BASE + CLF + STR,
    examples: [{ in: 'solution(XS, yS_str, np.array([[1], [11]]))', out: '["dog", "cat"]' }],
    tests: [
      { call: 'solution(XS, yS_str, np.array([[1], [11]]))', expect: '["dog", "cat"]' },
      { call: 'solution(X9, y9, np.array([[1], [4], [7]]))', expect: '["b", "a", "c"]', name: 'three string classes' },
      { call: 'solution(XC, yC_str, XC[:5])', expect: '["no", "no", "no", "yes", "yes"]', name: '200 rows' },
      { call: 'type(solution(XS, yS_str, np.array([[1]])))', expect: 'list', name: 'returns a list' },
      { call: 'solution(XC, yC_str, XC)', expect: 'np.where(PRED_C == 1, "yes", "no").tolist()', name: 'same as the number labels', hidden: true },
      { call: 'len(solution(X9, y9, X9))', expect: '9', name: 'one label per row', hidden: true }
    ],
    hint: 'list(model.predict(X_new))',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return list(model.predict(X_new))\n',
    walk: 'The model turns the strings into numbers inside fit and back into strings inside predict. You never encode them yourself.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-15', title: 'accuracy_score',
    idea: 'accuracy_score(y_true, y_pred) from sklearn.metrics is the share of labels the model got right.',
    brief: 'Split (test_size=0.25, random_state=0, stratify=y). Fit LogisticRegression(max_iter=1000) on train. Return test accuracy_score, rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '0.98' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '0.98' },
      { call: 'solution(XI, yI)', expect: '1.0', name: '70 / 30 classes' },
      { call: 'solution(XP, yP)', expect: '1.0', name: 'perfectly separable' },
      { call: 'type(solution(XC, yC))', expect: 'float', name: 'returns a float' },
      { call: '0 <= solution(XC, yC) <= 1', expect: 'True', name: 'between 0 and 1', hidden: true }
    ],
    hint: 'pred = model.predict(X_test), then accuracy_score(y_test, pred)',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(accuracy_score(y_test, pred)), 3)\n',
    walk: 'accuracy_score compares two label arrays and returns the share that match. The order is always (true, predicted).',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-16', title: 'score for classifiers is accuracy',
    idea: 'For a classifier, model.score(X_test, y_test) is accuracy. It predicts and compares for you.',
    brief: 'Split and fit as in the last lesson. Return model.score(X_test, y_test) as a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # split: test_size=0.25, random_state=0, stratify=y\n    # model: LogisticRegression(max_iter=1000)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '0.98' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '0.98', name: 'same as accuracy_score' },
      { call: 'solution(XI, yI)', expect: '1.0', name: '70 / 30 classes' },
      { call: 'solution(XP, yP)', expect: '1.0', name: 'perfectly separable' },
      { call: 'type(solution(XC, yC))', expect: 'float', name: 'returns a float' },
      { call: 'solution(X3, y3) >= 0.5', expect: 'True', name: 'three classes', hidden: true }
    ],
    hint: 'No predict needed: model.score(X_test, y_test)',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'score gives the same number as accuracy_score. Regressors are graded with R squared, classifiers with accuracy.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-17', title: 'StandardScaler: fit, then transform',
    idea: 'StandardScaler().fit(X) learns each column\'s mean and spread. scaler.transform(X) uses them to scale X.',
    brief: 'Fit a StandardScaler on X, then transform X. Return the scaled array rounded to 2.', fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4)', out: 'np.array([[-1.34], [-0.45], [0.45], [1.34]])' }],
    tests: [
      { call: 'solution(X4)', expect: 'np.array([[-1.34], [-0.45], [0.45], [1.34]])' },
      { call: 'solution(XR).shape', expect: '(100, 3)', name: 'same shape as X' },
      { call: 'solution(XR).mean(axis=0).round(2)', expect: 'np.array([0., 0., 0.])', name: 'every column has mean 0' },
      { call: 'solution(XR).std(axis=0).round(2)', expect: 'np.array([1., 1., 1.])', name: 'every column has spread 1' },
      { call: 'solution(np.array([[1, 2], [3, 4]]))', expect: 'np.array([[-1., -1.], [1., 1.]])', name: 'two columns', hidden: true },
      { call: 'solution(XS)', expect: 'np.array([[-1.18], [-0.99], [-0.79], [0.79], [0.99], [1.18]])', name: 'six rows', hidden: true }
    ],
    hint: 'scaler.fit(X), then scaler.transform(X).round(2)',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    scaler = StandardScaler()\n    scaler.fit(X)\n    return scaler.transform(X).round(2)\n',
    walk: 'Every scaled column ends up with mean 0 and spread 1. A scaler has fit like a model, with transform in place of predict.',
    complexity: 'O(n d)' },

  { topic: 'flow', id: 'flow-18', title: 'Scale on train only',
    idea: 'Fit the scaler on X_train only, then transform X_test with it. Fitting on all of X leaks the test rows.',
    brief: 'Split (test_size=0.25, random_state=0). Fit a StandardScaler on X_train. Return the mean of the scaled X_test, a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR)', out: '0.11' }],
    tests: [
      { call: 'solution(XR, yR)', expect: '0.11', name: 'fit on train only' },
      { call: 'solution(XC, yC)', expect: '-0.047', name: '4 features' },
      { call: 'type(solution(XR, yR))', expect: 'float', name: 'returns a float' },
      { call: 'solution(XR2, yR2)', expect: '-0.487', name: 'one feature', hidden: true },
      { call: 'solution(XR, yR) != 0.079', expect: 'True', name: 'not the leaky value', hidden: true }
    ],
    hint: 'scaler.fit(X_train), then scaler.transform(X_test).mean()',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    scaler = StandardScaler()\n    scaler.fit(X_train)\n    X_test_s = scaler.transform(X_test)\n    return round(float(X_test_s.mean()), 3)\n',
    walk: 'The scaler only knows the train rows, so the test mean is not exactly 0. The rule: fit on train, transform both.',
    complexity: 'O(n d)' },

  { topic: 'flow', id: 'flow-19', title: 'A baseline: DummyClassifier',
    idea: 'DummyClassifier(strategy="most_frequent") always predicts the most common train class. A real model must beat it.',
    brief: 'Split (test_size=0.25, random_state=0, stratify=y). Fit the dummy on train. Return its test score, a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XI, yI)', out: '0.7' }],
    tests: [
      { call: 'solution(XI, yI)', expect: '0.7', name: '70 / 30 classes' },
      { call: 'solution(XC, yC)', expect: '0.5', name: 'balanced classes' },
      { call: 'solution(XP, yP)', expect: '0.5', name: 'perfectly separable, still 0.5' },
      { call: 'type(solution(XI, yI))', expect: 'float', name: 'returns a float' },
      { call: 'solution(X3, y3)', expect: '0.5', name: 'three classes', hidden: true }
    ],
    hint: 'Fit and score it like any other classifier',
    solution: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    base = DummyClassifier(strategy="most_frequent")\n    base.fit(X_train, y_train)\n    return round(float(base.score(X_test, y_test)), 3)\n',
    walk: 'The dummy ignores X. With 70 / 30 classes it is right 70 percent of the time. That is the floor to beat.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-20', title: 'Capstone: model versus baseline',
    idea: 'Nothing new. Fit a real model and a dummy on the same split, and see how far the model beats the floor.',
    brief: 'Split, then fit both models on train (settings in the starter). Return model test score minus dummy test score, rounded to 3 (float).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # split: test_size=0.25, random_state=0, stratify=y\n    # model = LogisticRegression(max_iter=1000)\n    # base = DummyClassifier(strategy="most_frequent")\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '0.48' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '0.48' },
      { call: 'solution(XI, yI)', expect: '0.3', name: '70 / 30 classes' },
      { call: 'solution(XP, yP)', expect: '0.5', name: 'perfectly separable' },
      { call: 'type(solution(XC, yC))', expect: 'float', name: 'returns a float' },
      { call: 'solution(XI, yI) > 0', expect: 'True', name: 'the model beats the floor', hidden: true },
      { call: 'solution(X3, y3)', expect: '0.5', name: 'three classes', hidden: true }
    ],
    hint: 'round(model.score(X_test, y_test) - base.score(X_test, y_test), 3)',
    solution: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    base = DummyClassifier(strategy="most_frequent")\n    base.fit(X_train, y_train)\n    gap = model.score(X_test, y_test) - base.score(X_test, y_test)\n    return round(float(gap), 3)\n',
    walk: 'Both models face the same test rows. A big gap means the model really learned. A gap near 0 means it barely beats a guess.',
    complexity: 'O(n d) per solver step', capstone: true }

  );
})();
