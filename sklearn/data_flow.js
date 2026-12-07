/* scikit-learn Trainer — topic "flow": The fit / predict workflow (16 lessons). */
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
  window.LESSONS.push(

  { topic: 'flow', id: 'flow-01', title: 'Make a model and fit it',
    idea: 'Every scikit-learn model is an object. You make it, LinearRegression(), then teach it with model.fit(X, y). X is a 2-D table of features with one row per sample; y holds the answer for each row. fit returns the model itself.',
    brief: 'Make a LinearRegression, fit it on X and y, and return the name of the fitted model\'s class as a string: type(model).__name__.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'model = LinearRegression(), then model.fit(X, y), then look at type(model).__name__.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return type(model).__name__\n',
    walk: 'LinearRegression() makes an untrained model. model.fit(X, y) looks at the rows of X and the answers in y and stores what it learned inside the model. type(model).__name__ is just the class name, "LinearRegression". The pattern make, then fit, is the same for every model in scikit-learn.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-02', title: 'Predict new rows',
    idea: 'After fit, model.predict(X_new) applies what the model learned to new rows. X_new must have the same number of columns as X. The result is a 1-D array with one value per row of X_new.',
    brief: 'Fit a LinearRegression on X and y. Return its predictions for X_new as a NumPy array of shape (n,), rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    walk: 'fit learns a line through X and y. predict puts each row of X_new into that line and returns one number per row, so the output has shape (n,). Rounding with .round(2) keeps the test stable. The model never sees y for the new rows; it only uses the features.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-03', title: 'X must be 2-D',
    idea: 'scikit-learn wants X as a 2-D array of shape (n_samples, n_features), even with one feature. A plain list of numbers is 1-D, so reshape it first: np.array(xs).reshape(-1, 1) gives n rows and one column. The -1 means "work this size out for me".',
    brief: 'xs and xs_new are plain 1-D Python lists of numbers and y is a list of targets. Reshape xs and xs_new into (n, 1) arrays, fit a LinearRegression, and return the predictions for xs_new as a 1-D array rounded to 2 decimals.', fn: 'solution', sig: 'def solution(xs, y, xs_new)',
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
    hint: 'Turn both lists into column arrays with np.array(...).reshape(-1, 1) before you fit and predict.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(xs, y, xs_new):\n    X = np.array(xs).reshape(-1, 1)\n    X_new = np.array(xs_new).reshape(-1, 1)\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new).round(2)\n',
    walk: 'reshape(-1, 1) turns [1, 2, 3, 4] into four rows of one column, which is what fit expects. The same reshape is needed for the new values before predict. y can stay 1-D: one answer per row. Without the reshape scikit-learn raises an error that tells you to do exactly this.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-04', title: 'score: R squared',
    idea: 'model.score(X, y) grades the model: it predicts X and compares with y. For a regressor the grade is R squared: 1.0 is perfect, 0.0 is no better than always guessing the mean of y, and below 0 is worse than that.',
    brief: 'Fit a LinearRegression on X and y, then return model.score(X, y) on the same data as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'model.score(X, y) returns R squared; wrap it in round(float(...), 3).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.score(X, y)), 3)\n',
    walk: 'score predicts every row of X and measures how much of the spread in y the predictions explain. On the perfect line every prediction is exact, so R squared is 1.0. float(...) turns the numpy number into a plain float and round keeps three decimals. Remember: scoring on the training rows is flattering; the next lessons fix that.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-05', title: 'train_test_split',
    idea: 'Scoring on the rows you trained on is too kind. train_test_split(X, y, test_size=0.25, random_state=0) shuffles the rows and hands back four pieces: X_train, X_test, y_train, y_test. test_size=0.25 keeps a quarter of the rows for testing; random_state=0 makes the shuffle repeatable.',
    brief: 'Split X and y with train_test_split, test_size=0.25 and random_state=0. Return a list of the four shapes in order: [X_train.shape, X_test.shape, y_train.shape, y_test.shape].', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Unpack the four results on one line, then build the list of their .shape values.',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return [X_train.shape, X_test.shape, y_train.shape, y_test.shape]\n',
    walk: 'train_test_split returns the pieces in a fixed order: the X pieces first, then the y pieces. With 100 rows and test_size=0.25 you get 75 training rows and 25 test rows; the number of columns does not change. The same rows end up in X_test and y_test, so they still match up. random_state=0 means you get the same split every time you run it.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-06', title: 'Fit on train, score on test',
    idea: 'The honest score: fit on the training part only, then call score on the test part the model has never seen. A test score a little below the training score is normal.',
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
    walk: 'The model only ever sees X_train and y_train. score(X_test, y_test) then asks how well it does on rows it did not learn from, which is what you care about in practice. On XR the training score was 0.983 and the test score is 0.976: a little lower, as expected. The one thing to remember: fit on train, score on test.',
    complexity: 'O(n d^2)' },

  { topic: 'flow', id: 'flow-07', title: 'stratify keeps the class balance',
    idea: 'For classification add stratify=y to train_test_split. Then each class keeps the same share in the train and test parts as in the whole set. Without it a random split can leave a small class almost missing from the test set.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Return the share of each class in y_test as a dict {class: share} with the shares rounded to 2 decimals. pd.Series(y_test).value_counts(normalize=True) gives the shares.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XI, yI)', out: '{0: 0.7, 1: 0.3}' }],
    tests: [
      { call: 'solution(XI, yI)', expect: '{0: 0.7, 1: 0.3}', name: '70 / 30 classes' },
      { call: 'solution(XC, yC)', expect: '{0: 0.5, 1: 0.5}', name: 'balanced classes' },
      { call: 'solution(X3, y3)', expect: '{0: 0.5, 1: 0.25, 2: 0.25}', name: 'three classes' },
      { call: 'round(sum(solution(XI, yI).values()), 2)', expect: '1.0', name: 'shares add up to 1' },
      { call: 'solution(XP, yP)', expect: '{0: 0.5, 1: 0.5}', name: '40 rows', hidden: true }
    ],
    hint: 'Add stratify=y to the split call, then value_counts(normalize=True).round(2).to_dict() on a Series made from y_test.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return pd.Series(y_test).value_counts(normalize=True).round(2).to_dict()\n',
    walk: 'stratify=y tells the splitter to shuffle inside each class, so a 70 / 30 set gives a 70 / 30 test set. Without it the same call on XI gives 60 / 40 and on XC gives 52 / 48; the model would be judged on an unusual sample. value_counts(normalize=True) turns counts into shares, and to_dict gives a plain dict keyed by class.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-08', title: 'A classifier: LogisticRegression',
    idea: 'Classifiers use the very same fit and predict steps. LogisticRegression(max_iter=1000) predicts a class label, 0 or 1, for each row. max_iter=1000 gives the solver enough steps to settle; the default of 100 sometimes stops early and warns.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the predicted labels for X_new as a NumPy array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'Exactly like LinearRegression: make, fit, predict. Only the class name changes.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'LogisticRegression is a classifier, so predict returns labels, not numbers on a line. On XS the small values are class 0 and the large values are class 1, so 1 maps to 0 and 11 maps to 1. The workflow is the one you already know: make the model, fit it, predict new rows. The name max_iter is the number of solver steps; 1000 is a safe default to type every time.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-09', title: 'predict_proba',
    idea: 'model.predict_proba(X_new) returns probabilities instead of labels: an array of shape (n, 2) with one column per class in classes_ order. Column 1 is the probability of class 1; predict says 1 when that is at least 0.5.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the probability of class 1 for each row of X_new, rounded to 3 decimals, as a 1-D array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    walk: 'predict_proba gives two columns per row: the probability of class 0 and of class 1, which add up to 1. [:, 1] keeps only the second column, so the result is 1-D. A row with 0.977 is predicted as class 1, a row with 0.023 as class 0, and exactly 0.5 sits on the boundary. Probabilities let you pick your own threshold later instead of the default 0.5.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-10', title: 'String labels and classes_',
    idea: 'y does not have to be numbers. Give LogisticRegression string labels and it encodes them for you; predict gives the strings back. model.classes_ lists the labels it found, sorted, and that order is also the column order of predict_proba.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y, where y may hold string labels. Return list(model.classes_).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE + 'yS_str = np.array(["dog", "dog", "dog", "cat", "cat", "cat"])\n' +
      'yC_str = np.where(yC == 1, "yes", "no")\n' +
      'X9 = np.arange(9).reshape(-1, 1)\n' +
      'y9 = np.array(["b", "b", "b", "a", "a", "a", "c", "c", "c"])\n',
    examples: [{ in: 'solution(XS, yS_str)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(XS, yS_str)', expect: '["cat", "dog"]', name: 'sorted, not first seen' },
      { call: 'solution(X9, y9)', expect: '["a", "b", "c"]', name: 'three string classes' },
      { call: 'solution(XS, yS)', expect: '[0, 1]', name: 'number labels still work' },
      { call: 'solution(XC, yC_str)', expect: '["no", "yes"]', name: '200 rows' },
      { call: 'len(solution(X9, y9))', expect: '3', name: 'one entry per class', hidden: true },
      { call: 'type(solution(XS, yS_str))', expect: 'list', name: 'returns a list', hidden: true }
    ],
    hint: 'Fit as usual; the fitted model has a .classes_ attribute. Wrap it in list(...).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return list(model.classes_)\n',
    walk: 'During fit the model finds the unique labels in y, sorts them and stores them in classes_. "dog" appears first in y but "cat" sorts first, so classes_ is ["cat", "dog"]. Internally the labels become 0 and 1 in that order; predict maps them back to the strings. The trailing underscore marks a value that only exists after fit.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-11', title: 'accuracy_score',
    idea: 'accuracy_score(y_true, y_pred) from sklearn.metrics is the share of rows the classifier got right. Compute it on the test part, never on the rows the model trained on.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) on the training part and predict X_test. Return accuracy_score(y_test, pred) as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    walk: 'accuracy_score compares two label arrays of the same length and returns the fraction that match. On XC the model gets 49 of the 50 test rows right, so the accuracy is 0.98. The order of the arguments is (true, predicted) for every metric in sklearn.metrics. Accuracy on the training rows would be higher and would tell you little.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-12', title: 'score for classifiers is accuracy',
    idea: 'For a classifier, model.score(X_test, y_test) is accuracy: it predicts X_test and calls accuracy_score for you. Same number, one line shorter. For regressors score was R squared; each model picks its own default metric.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) on the training part. Return model.score(X_test, y_test) as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'No predict and no accuracy_score needed: model.score(X_test, y_test).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'score takes features and true labels, predicts the features itself and returns the accuracy. That is why it gives 0.98 on XC, exactly the value of accuracy_score in the last lesson. Use score for a quick check; use the functions in sklearn.metrics when you want a different metric or need the predictions too.',
    complexity: 'O(n d) per solver step' },

  { topic: 'flow', id: 'flow-13', title: 'Scale on train only',
    idea: 'StandardScaler learns a mean and a spread per column with .fit, and .transform subtracts and divides. Fit it on X_train ONLY, then transform both X_train and X_test with the same scaler. Fitting on all of X lets the test rows leak into training, and the test score stops being honest.',
    brief: 'Split X and y with test_size=0.25 and random_state=0 (no stratify). Fit a StandardScaler on X_train only. Transform X_train and X_test with it. Return the mean of the whole scaled X_test as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'scaler.fit(X_train), then scaler.transform(X_train) and scaler.transform(X_test); return the mean of the second one.',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    scaler = StandardScaler()\n    scaler.fit(X_train)\n    X_train_s = scaler.transform(X_train)\n    X_test_s = scaler.transform(X_test)\n    return round(float(X_test_s.mean()), 3)\n',
    walk: 'The scaler stores the mean and standard deviation of each training column. Applying them to X_test does not give a mean of exactly 0, because the test rows are different rows: on XR you get 0.11. If you fit the scaler on all of X instead, the test mean becomes 0.079, and the model has quietly seen the test rows. The rule for every preprocessing step: fit on train, transform both.',
    complexity: 'O(n d)' },

  { topic: 'flow', id: 'flow-14', title: 'random_state makes the shuffle repeatable',
    idea: 'train_test_split shuffles the rows before it cuts them. random_state is the seed of that shuffle: the same seed gives the same rows every time, and a different seed gives different rows. Fix it so your results can be reproduced.',
    brief: 'Split X and y twice with test_size=0.25: once with random_state=a and once with random_state=b. Return True if the two X_test arrays are identical (np.array_equal), else False. Return a plain Python bool.', fn: 'solution', sig: 'def solution(X, y, a, b)',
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
    hint: 'Keep only X_test from each split and compare them with np.array_equal; wrap the answer in bool(...).',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n\ndef solution(X, y, a, b):\n    X_test_a = train_test_split(X, y, test_size=0.25, random_state=a)[1]\n    X_test_b = train_test_split(X, y, test_size=0.25, random_state=b)[1]\n    return bool(np.array_equal(X_test_a, X_test_b))\n',
    walk: 'train_test_split returns a list, and index 1 is X_test. With the same random_state the shuffle is identical, so the two test sets are equal row for row. With different seeds other rows land in the test set and the arrays differ. np.array_equal returns a numpy bool; bool(...) makes it a plain Python True or False.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-15', title: 'A baseline: DummyClassifier',
    idea: 'Before trusting an accuracy, ask what a model that learns nothing would get. DummyClassifier(strategy="most_frequent") from sklearn.dummy always predicts the most common training class. Its score is the floor your real model has to beat.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit DummyClassifier(strategy="most_frequent") on the training part and return its score on X_test and y_test as a float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    walk: 'The dummy ignores X. It finds the most common class in y_train and predicts it for every row, so with a 70 / 30 split it is right 70 percent of the time. A real model scoring 0.72 on that data has learned almost nothing, while 0.98 is a real gain. On balanced data the floor is 0.5. Always report the baseline next to your score.',
    complexity: 'O(n)' },

  { topic: 'flow', id: 'flow-16', title: 'Capstone: model versus baseline',
    idea: 'The whole loop in one function: a stratified split with a fixed random_state, a real model and a dummy baseline fitted on the training part only, and both scored on the test part.',
    brief: 'Split X and y with test_size=0.25, random_state=0 and stratify=y. Fit LogisticRegression(max_iter=1000) and DummyClassifier(strategy="most_frequent") on the training part. Return a dict {"accuracy": the model\'s test accuracy, "baseline": the dummy\'s test accuracy}, both floats rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    walk: 'Split once so both models are judged on the same test rows. stratify=y keeps the class shares, and random_state=0 makes the numbers repeatable. Both models fit on the training part only and score on the test part. Reading the two numbers together is the point: 0.98 against a floor of 0.5 is a strong model; 0.72 against 0.7 would not be.',
    complexity: 'O(n d) per solver step', capstone: true }

  );
})();
