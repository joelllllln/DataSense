/* scikit-learn Trainer — topic "flow": The fit / predict workflow (19 lessons, one small step each). */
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
    idea: 'model.fit(X, y) teaches the model from the rows of X and the answers in y. It hands the same model back.',
    brief: 'Make a LinearRegression and fit it on X and y. Return the fitted model\'s class name as a string: type(model).__name__.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Make the model, call model.fit(X, y), then return type(model).__name__.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return type(model).__name__\n',
    walk: 'LinearRegression() makes an empty model. model.fit(X, y) stores what it learned inside that model. type(model).__name__ is just the class name, "LinearRegression".',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-02', title: 'Predict new rows',
    idea: 'After fit, model.predict(X_new) gives one guess per row of X_new. The result is a 1-D array of shape (n,).',
    brief: 'Fit a LinearRegression on X and y. Return model.predict(X_new) rounded to 2 decimals. It is a NumPy array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    # model = LinearRegression(); model.fit(X, y)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, np.array([[5], [10]]))', out: 'np.array([10., 20.])' }],
    tests: [
      { call: 'solution(X4, y4, np.array([[5], [10]]))', expect: 'np.array([10., 20.])' },
      { call: 'solution(X4, y4, np.array([[5], [10]])).shape', expect: '(2,)', name: 'shape (n,)' },
      { call: 'solution(X4, y4, np.array([[6]]))', expect: 'np.array([12.])', name: 'one new row' },
      { call: 'solution(XR, yR, XR[:3])', expect: 'np.array([-34.0, -7.73, -84.4])', name: '3 features' },
      { call: 'solution(XR2, yR2, np.array([[0.0], [1.0]]))', expect: 'np.array([4.16, 75.59])', name: 'noisy line', hidden: true }
    ],
    hint: 'Fit as before, then return model.predict(X_new).round(2).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new).round(2)\n',
    walk: 'fit learns a line through X and y. predict puts each row of X_new on that line and returns one number per row. .round(2) keeps the numbers tidy.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-03', title: 'Turn a list into a column',
    idea: 'A plain list of numbers is 1-D, but X must be 2-D. np.array(xs).reshape(-1, 1) makes a column: n rows, 1 column.',
    brief: 'xs is a plain Python list of numbers. Return it as a NumPy array of shape (n, 1).', fn: 'solution', sig: 'def solution(xs)',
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
    hint: 'np.array(xs) makes the array; .reshape(-1, 1) makes it a column.',
    solution: 'import numpy as np\n\ndef solution(xs):\n    return np.array(xs).reshape(-1, 1)\n',
    walk: 'reshape(-1, 1) asks for one column and lets NumPy work out the row count. So [1, 2, 3] becomes three rows of one value. scikit-learn needs X in this shape, even with one feature.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-04', title: 'Reshape, then fit and predict',
    idea: 'Use the reshape before fit and again before predict. y can stay a plain list: one answer per row.',
    brief: 'xs and xs_new are plain lists of numbers; y is a list of targets. Reshape both lists to (n, 1), fit a LinearRegression, and predict xs_new. Return the predictions as a 1-D array rounded to 2 decimals.', fn: 'solution', sig: 'def solution(xs, y, xs_new)',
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
    hint: 'Reshape xs and xs_new with np.array(...).reshape(-1, 1), then fit and predict as before.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(xs, y, xs_new):\n    X = np.array(xs).reshape(-1, 1)\n    X_new = np.array(xs_new).reshape(-1, 1)\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new).round(2)\n',
    walk: 'Both lists need the same reshape, because fit and predict both want 2-D input. y stays 1-D. Without the reshape scikit-learn raises an error that tells you to do exactly this.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-05', title: 'score: R squared',
    idea: 'model.score(X, y) grades a regressor with R squared. 1.0 is perfect; 0.0 is no better than guessing the mean of y.',
    brief: 'Fit a LinearRegression on X and y. Return model.score(X, y) on the same data as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Call model.score(X, y) and wrap it in round(float(...), 3).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.score(X, y)), 3)\n',
    walk: 'score predicts every row of X and compares with y. On the perfect line every guess is exact, so the result is 1.0. float(...) turns the numpy number into a plain float.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-06', title: 'train_test_split',
    idea: 'train_test_split(X, y, test_size=0.25, random_state=0) shuffles the rows and cuts them into four pieces: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with test_size=0.25 and random_state=0. Return a list of the four shapes in order: [X_train.shape, X_test.shape, y_train.shape, y_test.shape].', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR)', out: '[(75, 3), (25, 3), (75,), (25,)]' }],
    tests: [
      { call: 'solution(XR, yR)', expect: '[(75, 3), (25, 3), (75,), (25,)]' },
      { call: 'solution(XC, yC)', expect: '[(150, 4), (50, 4), (150,), (50,)]', name: '200 rows' },
      { call: 'solution(XR2, yR2)', expect: '[(45, 1), (15, 1), (45,), (15,)]', name: 'one feature' },
      { call: 'solution(X4, y4)', expect: '[(3, 1), (1, 1), (3,), (1,)]', name: 'four rows' },
      { call: 'len(solution(XR, yR))', expect: '4', name: 'four pieces', hidden: true },
      { call: 'solution(XR, yR)[0][0] + solution(XR, yR)[1][0]', expect: '100', name: 'rows add up', hidden: true }
    ],
    hint: 'Unpack the four pieces on one line, then list their .shape values.',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return [X_train.shape, X_test.shape, y_train.shape, y_test.shape]\n',
    walk: 'The pieces come back in a fixed order: the two X pieces, then the two y pieces. test_size=0.25 keeps a quarter of the rows for testing. The column count does not change.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-07', title: 'random_state makes the shuffle repeatable',
    idea: 'random_state is the seed of the shuffle. The same seed gives the same rows every time; a different seed gives different rows.',
    brief: 'Split X and y twice with test_size=0.25: once with random_state=a, once with random_state=b. Return True if the two X_test arrays are identical, else False. Return a plain Python bool.', fn: 'solution', sig: 'def solution(X, y, a, b)',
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
    hint: 'Keep X_test from each split and compare them with np.array_equal, wrapped in bool(...).',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y, a, b):\n    X_test_a = train_test_split(X, y, test_size=0.25, random_state=a)[1]\n    X_test_b = train_test_split(X, y, test_size=0.25, random_state=b)[1]\n    return bool(np.array_equal(X_test_a, X_test_b))\n',
    walk: 'train_test_split returns a list, and index 1 is X_test. The same seed gives the same shuffle, so the two test sets match row for row. bool(...) turns the numpy answer into a plain True or False.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-08', title: 'Fit on train, score on test',
    idea: 'The honest grade: fit on the train pieces only, then score on the test pieces the model has never seen.',
    brief: 'Split X and y with test_size=0.25 and random_state=0. Fit a LinearRegression on X_train and y_train. Return model.score(X_test, y_test) as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Split first; fit with the train pieces; score with the test pieces.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'The model only sees X_train and y_train. score(X_test, y_test) asks how well it does on rows it never saw, which is what matters in practice. On XR the test score 0.976 is a little below the training score 0.983, and that is normal.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-09', title: 'stratify keeps the class balance',
    idea: 'For class labels, add stratify=y to train_test_split. Then each class keeps the same share in the train and test parts.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Return how many rows of y_test have label 1, as a plain int.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Add stratify=y to the split call, then count with int((y_test == 1).sum()).',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return int((y_test == 1).sum())\n',
    walk: 'stratify=y shuffles inside each class, so a 30 percent class is still 30 percent of the test rows: 15 of 50. Without it the same split on XI puts 20 class-1 rows in the test set. int(...) turns the numpy count into a plain int.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-10', title: 'A classifier: LogisticRegression',
    idea: 'LogisticRegression is a classifier: predict gives a class label, 0 or 1, for each row. Make, fit, predict are the same steps.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the predicted labels for X_new as a NumPy array of shape (n,). max_iter=1000 just gives the solver enough steps.', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'Exactly like LinearRegression: make, fit, predict; only the class name changes.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'On XS the small values are class 0 and the large values are class 1, so 1 maps to 0 and 11 maps to 1. predict returns labels, not numbers on a line. max_iter is the number of solver steps; 1000 is a safe value to type every time.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-11', title: 'predict_proba',
    idea: 'model.predict_proba(X_new) returns probabilities instead of labels: shape (n, 2), one column per class. Column 1 is the chance of class 1.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the probability of class 1 for each row of X_new, rounded to 3 decimals. The result is a 1-D array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'Take column 1 of predict_proba with [:, 1], then .round(3).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new)[:, 1].round(3)\n',
    walk: 'predict_proba gives two numbers per row that add up to 1. [:, 1] keeps only the second column, so the result is 1-D. A row at 0.977 is predicted as class 1, and 0.5 sits right on the boundary.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-12', title: 'classes_: the labels the model found',
    idea: 'After fit, model.classes_ lists the labels found in y, sorted. The trailing underscore marks a value that only exists after fit.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return model.classes_ as a plain list.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Fit as usual, then wrap model.classes_ in list(...).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return list(model.classes_)\n',
    walk: 'During fit the model collects the unique labels in y and sorts them. classes_ is also the column order of predict_proba. Every value a model learns ends in an underscore, and classes_ is one of them.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-13', title: 'String labels',
    idea: 'y does not have to be numbers. Give the model string labels and predict gives strings back; classes_ holds the sorted strings.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y, where y holds string labels. Return the predicted labels for X_new as a plain list of strings.', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'Fit and predict as before, then wrap the result in list(...).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return list(model.predict(X_new))\n',
    walk: 'The model turns the strings into numbers inside fit and turns them back inside predict. The "dog" rows are the small values, so 1 gives "dog" and 11 gives "cat". classes_ would be ["cat", "dog"]: sorted, not in the order first seen.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-14', title: 'accuracy_score',
    idea: 'accuracy_score(y_true, y_pred) from sklearn.metrics is the share of rows the classifier got right. Compute it on the test part.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) on the train part and predict X_test. Return accuracy_score(y_test, pred) as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Split, fit on train, pred = model.predict(X_test), then accuracy_score(y_test, pred).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(accuracy_score(y_test, pred)), 3)\n',
    walk: 'accuracy_score compares two label arrays and returns the fraction that match. On XC the model gets 49 of the 50 test rows right, so the accuracy is 0.98. The argument order is always (true, predicted).',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-15', title: 'score for classifiers is accuracy',
    idea: 'For a classifier, model.score(X_test, y_test) is accuracy. It predicts X_test and calls accuracy_score for you.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) on the train part. Return model.score(X_test, y_test) as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '0.98' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '0.98', name: 'same as accuracy_score' },
      { call: 'solution(XI, yI)', expect: '1.0', name: '70 / 30 classes' },
      { call: 'solution(XP, yP)', expect: '1.0', name: 'perfectly separable' },
      { call: 'type(solution(XC, yC))', expect: 'float', name: 'returns a float' },
      { call: 'solution(X3, y3) >= 0.5', expect: 'True', name: 'three classes', hidden: true }
    ],
    hint: 'No predict and no accuracy_score needed: just model.score(X_test, y_test).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'score takes features and true labels, predicts the features itself and returns the accuracy. That is why it gives 0.98 on XC, the same as the last lesson. Each kind of model picks its own grade: R squared for regressors, accuracy for classifiers.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-16', title: 'StandardScaler: fit, then transform',
    idea: 'StandardScaler().fit(X) learns the mean and spread of each column. scaler.transform(X) then subtracts the mean and divides by the spread.',
    brief: 'Fit a StandardScaler on X and transform X with it. Return the scaled array rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X)',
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
    hint: 'scaler = StandardScaler(); scaler.fit(X); return scaler.transform(X).round(2).',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    scaler = StandardScaler()\n    scaler.fit(X)\n    return scaler.transform(X).round(2)\n',
    walk: 'fit stores one mean and one standard deviation per column. transform uses them, so every scaled column ends up with mean 0 and spread 1. A scaler follows the same make, fit pattern as a model, with transform in place of predict.',
    complexity: 'O(n d)' },

  { topic: 'flow', id: 'flow-17', title: 'Scale on train only',
    idea: 'Fit the scaler on X_train only, then transform both X_train and X_test with it. Fitting on all of X lets the test rows leak into training.',
    brief: 'Split X and y with test_size=0.25 and random_state=0. Fit a StandardScaler on X_train only and transform X_train and X_test with it. Return the mean of the whole scaled X_test as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X, y):\n    # scaler = StandardScaler(); scaler.fit(X_train)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XR, yR)', out: '0.11' }],
    tests: [
      { call: 'solution(XR, yR)', expect: '0.11', name: 'fit on train only' },
      { call: 'solution(XC, yC)', expect: '-0.047', name: '4 features' },
      { call: 'type(solution(XR, yR))', expect: 'float', name: 'returns a float' },
      { call: 'solution(XR2, yR2)', expect: '-0.487', name: 'one feature', hidden: true },
      { call: 'solution(XR, yR) != 0.079', expect: 'True', name: 'not the leaky value', hidden: true }
    ],
    hint: 'scaler.fit(X_train), then transform X_train and X_test, and return the mean of the scaled X_test.',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    scaler = StandardScaler()\n    scaler.fit(X_train)\n    X_train_s = scaler.transform(X_train)\n    X_test_s = scaler.transform(X_test)\n    return round(float(X_test_s.mean()), 3)\n',
    walk: 'The scaler only knows the training columns, so the scaled test mean is not exactly 0: on XR it is 0.11. Fitting on all of X would give 0.079, and the model would have quietly seen the test rows. The rule for every preprocessing step: fit on train, transform both.',
    complexity: 'O(n d)' },

  { topic: 'flow', id: 'flow-18', title: 'A baseline: DummyClassifier',
    idea: 'DummyClassifier(strategy="most_frequent") from sklearn.dummy always predicts the most common training class. Its score is the floor a real model must beat.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit DummyClassifier(strategy="most_frequent") on the train part. Return its score on X_test and y_test as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'DummyClassifier is fitted and scored exactly like any other classifier.',
    solution: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    base = DummyClassifier(strategy="most_frequent")\n    base.fit(X_train, y_train)\n    return round(float(base.score(X_test, y_test)), 3)\n',
    walk: 'The dummy ignores X and predicts the most common class in y_train for every row. With a 70 / 30 split it is right 70 percent of the time, and on balanced data the floor is 0.5. Always report the baseline next to your score.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-19', title: 'Capstone: model versus baseline',
    idea: 'Nothing new. One split, then a real model and a dummy baseline, both fitted on the train part and scored on the test part.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) and DummyClassifier(strategy="most_frequent") on the train part. Return a dict {"accuracy": the model\'s test accuracy, "baseline": the dummy\'s test accuracy}, both floats rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '{"accuracy": 0.98, "baseline": 0.5}' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '{"accuracy": 0.98, "baseline": 0.5}' },
      { call: 'solution(XI, yI)', expect: '{"accuracy": 1.0, "baseline": 0.7}', name: '70 / 30 classes' },
      { call: 'sorted(solution(XC, yC))', expect: '["accuracy", "baseline"]', name: 'dict keys' },
      { call: 'solution(XP, yP)', expect: '{"accuracy": 1.0, "baseline": 0.5}', name: 'perfectly separable' },
      { call: 'solution(XI, yI)["accuracy"] > solution(XI, yI)["baseline"]', expect: 'True', name: 'the model beats the floor', hidden: true },
      { call: 'solution(X3, y3)["baseline"]', expect: '0.5', name: 'three classes', hidden: true }
    ],
    hint: 'One split, two models fitted on X_train and y_train, two calls to score on X_test and y_test.',
    solution: 'from sklearn.dummy import DummyClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    base = DummyClassifier(strategy="most_frequent")\n    base.fit(X_train, y_train)\n    return {"accuracy": round(float(model.score(X_test, y_test)), 3),\n            "baseline": round(float(base.score(X_test, y_test)), 3)}\n',
    walk: 'Split once so both models are judged on the same test rows. Both fit on the train part only and score on the test part. Read the two numbers together: 0.98 against a floor of 0.5 is a strong model, while 0.72 against 0.7 would not be.',
    complexity: 'O(n d) per solver step', capstone: true }

  );
})();
