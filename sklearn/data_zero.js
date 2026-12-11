/* scikit-learn Trainer — topic "zero": scikit-learn from zero (23 micro-lessons). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Shared inputs, built once per lesson before the learner's code runs (np, pd and sklearn are pre-imported).
  // Hand-made lists for the first lessons; make_classification with a fixed random_state for the classifier lessons.
  var BASE = 'from sklearn.datasets import make_classification\n' +
    'X3 = np.array([[1], [2], [3]])\n' +
    'y3 = np.array([2, 4, 6])\n' +
    'X4 = np.array([[1], [2], [3], [4]])\n' +
    'y4 = np.array([2, 4, 6, 8])\n' +
    'yF = np.array([3.0, 1.5, 4.0, 2.0])\n' +
    'X5 = np.array([[0], [1], [2], [3], [4]])\n' +
    'y5 = np.array([1, 4, 7, 10, 13])\n' +
    'XN = np.array([[0], [1], [2], [3], [4], [5]])\n' +
    'yN = np.array([1.0, 2.9, 5.2, 6.8, 9.1, 11.0])\n' +
    'X2 = np.array([[1, 0], [2, 1], [3, 0], [4, 1]])\n' +
    'y2 = np.array([1, 3, 3, 5])\n' +
    'XS = np.array([[0], [1], [2], [10], [11], [12]])\n' +
    'yS = np.array([0, 0, 0, 1, 1, 1])\n' +
    'yPet = np.array(["cat", "cat", "cat", "dog", "dog", "dog"])\n' +
    'XC, yC = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, class_sep=2.0, random_state=0)\n' +
    'XH, yH = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, class_sep=0.5, random_state=0)\n' +
    'yStr = np.where(yC == 1, "yes", "no")\n' +
    'XB = np.array([[1, 1000], [2, 2000], [3, 3000], [4, 6000]])\n' +
    'XBC = XC.copy()\n' +
    'XBC[:, 0] = XBC[:, 0] * 1000\n';
  window.LESSONS.push(

  { topic: 'zero', id: 'zero-01', title: 'Import a model class',
    idea: 'scikit-learn is a box of classes. Import one by name: from sklearn.linear_model import LinearRegression.',
    brief: 'The import is done for you. Return the class name as a string: LinearRegression.__name__.', fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution()', out: '"LinearRegression"' }],
    tests: [
      { call: 'solution()', expect: '"LinearRegression"' },
      { call: 'type(solution()).__name__', expect: '"str"', name: 'returns a string' },
      { call: 'len(solution())', expect: '16', name: 'sixteen letters' },
      { call: 'solution() == linear_model.LinearRegression.__name__', expect: 'True', name: 'same as the real class name' },
      { call: 'solution().startswith("Linear")', expect: 'True', name: 'starts with Linear', hidden: true }
    ],
    hint: 'return LinearRegression.__name__',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    return LinearRegression.__name__\n',
    walk: 'The import line brings the class into your file. Every class has a __name__ string. Nothing is trained yet.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-02', title: 'Make a model object',
    idea: 'Call the class with parentheses to make a model object: LinearRegression().',
    brief: 'Make model = LinearRegression(). Return the name of its type as a string: type(model).__name__.', fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    # model = LinearRegression()\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution()', out: '"LinearRegression"' }],
    tests: [
      { call: 'solution()', expect: '"LinearRegression"' },
      { call: 'type(solution()).__name__', expect: '"str"', name: 'returns a string' },
      { call: 'solution() == type(linear_model.LinearRegression()).__name__', expect: 'True', name: 'matches a fresh object' },
      { call: 'solution() != "str"', expect: 'True', name: 'not the type of the string' },
      { call: 'solution().endswith("Regression")', expect: 'True', name: 'ends with Regression', hidden: true }
    ],
    hint: 'model = LinearRegression(), then type(model).__name__',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    model = LinearRegression()\n    return type(model).__name__\n',
    walk: 'LinearRegression() gives you one new, untrained model. type(model) is the class it came from.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-03', title: 'X is a table',
    idea: 'X must be 2-D: one row per sample, one column per feature. reshape(-1, 1) turns a flat list into one column.',
    brief: 'xs is a list of numbers. Turn it into a 2-D array with one column. Return its shape (a tuple).', fn: 'solution', sig: 'def solution(xs)',
    starter: 'import numpy as np\n\ndef solution(xs):\n    # X = np.array(xs).reshape(-1, 1)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([1, 2, 3])', out: '(3, 1)' }],
    tests: [
      { call: 'solution([1, 2, 3])', expect: '(3, 1)' },
      { call: 'solution([5])', expect: '(1, 1)', name: 'one sample' },
      { call: 'solution(list(range(10)))', expect: '(10, 1)', name: 'ten samples' },
      { call: 'len(solution([1, 2]))', expect: '2', name: 'shape has two numbers' },
      { call: 'solution([])', expect: '(0, 1)', name: 'empty list', hidden: true },
      { call: 'solution([2.5, 3.5, 4.5, 5.5, 6.5])', expect: '(5, 1)', name: 'floats', hidden: true }
    ],
    hint: 'np.array(xs).reshape(-1, 1).shape',
    solution: 'import numpy as np\n\ndef solution(xs):\n    X = np.array(xs).reshape(-1, 1)\n    return X.shape\n',
    walk: 'The -1 means "work out the row count". So 3 numbers become shape (3, 1): 3 samples, 1 feature each.',
    complexity: 'O(n)' },

  { topic: 'zero', id: 'zero-04', title: 'y is one answer per row',
    idea: 'y holds one answer per row of X. So len(y) must equal X.shape[0], the number of rows.',
    brief: 'Return True if y has exactly one answer per row of X, else False (a plain bool).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\n\ndef solution(X, y):\n    # rows = X.shape[0]\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X3, [2, 4, 6])', out: 'True' }, { in: 'solution(X3, [2, 4])', out: 'False' }],
    tests: [
      { call: 'solution(X3, [2, 4, 6])', expect: 'True' },
      { call: 'solution(X3, [2, 4])', expect: 'False', name: 'too few answers' },
      { call: 'solution(XC, yC)', expect: 'True', name: '100 rows, 4 features' },
      { call: 'type(solution(X3, y3)).__name__', expect: '"bool"', name: 'returns a bool' },
      { call: 'solution(X4, y3)', expect: 'False', name: 'one answer missing', hidden: true },
      { call: 'solution(X2, y2)', expect: 'True', name: 'two features', hidden: true }
    ],
    hint: 'bool(len(y) == X.shape[0])',
    solution: 'import numpy as np\n\ndef solution(X, y):\n    return bool(len(y) == X.shape[0])\n',
    walk: 'X.shape[0] counts rows. len(y) counts answers. If they differ, fit stops with an error.',
    complexity: 'O(1)' },

  { topic: 'zero', id: 'zero-05', title: 'fit learns from X and y',
    idea: 'model.fit(X, y) is how a model learns. What it learns is stored on the model, for example coef_.',
    brief: 'Make a LinearRegression and fit it on X and y. Return the fitted model.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # model = LinearRegression()\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'hasattr(solution(X3, y3), "coef_")', out: 'True' }],
    tests: [
      { call: 'hasattr(solution(X3, y3), "coef_")', expect: 'True' },
      { call: 'type(solution(X3, y3)).__name__', expect: '"LinearRegression"', name: 'returns the model' },
      { call: 'solution(X3, y3).coef_.shape', expect: '(1,)', name: 'one coefficient for one feature' },
      { call: 'solution(XC, yC).coef_.shape', expect: '(4,)', name: 'four coefficients for four features' },
      { call: 'hasattr(solution(X4, y4), "intercept_")', expect: 'True', name: 'has an intercept too', hidden: true },
      { call: 'hasattr(linear_model.LinearRegression(), "coef_")', expect: 'False', name: 'an unfitted model has no coef_', hidden: true }
    ],
    hint: 'model.fit(X, y), then return model',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model\n',
    walk: 'fit adds learned values like coef_ to the model. A name that ends in _ means "learned from data".',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-06', title: 'fit returns the model',
    idea: 'fit returns the model itself. So you can chain: LinearRegression().fit(X, y).coef_',
    brief: 'In one line, make a LinearRegression, fit it on X and y, and return coef_.shape (a tuple).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # LinearRegression().fit(X, y) is already the fitted model\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X3, y3)', out: '(1,)' }],
    tests: [
      { call: 'solution(X3, y3)', expect: '(1,)' },
      { call: 'solution(XC, yC)', expect: '(4,)', name: 'four features' },
      { call: 'solution(X2, y2)', expect: '(2,)', name: 'two features' },
      { call: 'type(solution(X3, y3)).__name__', expect: '"tuple"', name: 'returns a tuple' },
      { call: 'solution(X4, y4)[0]', expect: '1', name: 'one number for one column', hidden: true },
      { call: 'solution(XC[:, :3], yC)', expect: '(3,)', name: 'three features', hidden: true }
    ],
    hint: 'LinearRegression().fit(X, y).coef_.shape',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    return LinearRegression().fit(X, y).coef_.shape\n',
    walk: 'fit hands back the same object, so you can keep going with a dot. coef_ has one number per column of X.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-07', title: 'predict gives one value per row',
    idea: 'model.predict(X_new) uses what fit learned. It returns a 1-D array: one value per row of X_new.',
    brief: 'Fit a LinearRegression on X and y. Return model.predict(X_new) rounded to 1 decimal (an array).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    # model = LinearRegression().fit(X, y)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, np.array([[5], [10]]))', out: 'np.array([10., 20.])' }],
    tests: [
      { call: 'solution(X4, y4, np.array([[5], [10]]))', expect: 'np.array([10., 20.])' },
      { call: 'solution(X4, y4, np.array([[5], [10], [15]])).shape', expect: '(3,)', name: 'one value per new row' },
      { call: 'solution(X5, y5, np.array([[10]]))', expect: 'np.array([31.])', name: 'line y = 3x + 1' },
      { call: 'solution(X3, y3, X3)', expect: 'np.array([2., 4., 6.])', name: 'predict the training rows' },
      { call: 'solution(X4, y4, np.array([[0]]))', expect: 'np.array([0.])', name: 'x = 0', hidden: true },
      { call: 'solution(X4, y4, np.array([[-3]]))', expect: 'np.array([-6.])', name: 'negative x', hidden: true }
    ],
    hint: 'model.predict(X_new).round(1)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression().fit(X, y)\n    return model.predict(X_new).round(1)\n',
    walk: 'Each row of X_new goes through the learned line. The result has shape (n,): one number per row.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-08', title: 'X_new must be 2-D too',
    idea: 'predict needs a 2-D array, even for one number. Wrap x as np.array([[x]]): one row, one column.',
    brief: 'x is one number. Fit a LinearRegression on X and y. Predict for x. Return a float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y, x)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, x):\n    # X_new = np.array([[x]])\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, 5)', out: '10.0' }],
    tests: [
      { call: 'solution(X4, y4, 5)', expect: '10.0' },
      { call: 'type(solution(X4, y4, 5)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(X5, y5, 10)', expect: '31.0', name: 'line y = 3x + 1' },
      { call: 'solution(X4, y4, 2.5)', expect: '5.0', name: 'x between the points' },
      { call: 'solution(X3, y3, 100)', expect: '200.0', name: 'far away', hidden: true },
      { call: 'solution(XN, yN, 2)', expect: '5.0', name: 'noisy line', hidden: true }
    ],
    hint: 'pred = model.predict(np.array([[x]])), then float(pred[0])',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, x):\n    model = LinearRegression().fit(X, y)\n    pred = model.predict(np.array([[x]]))\n    return round(float(pred[0]), 2)\n',
    walk: 'np.array([[x]]) has shape (1, 1). predict returns shape (1,), so [0] picks out the one number.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-09', title: 'coef_ is the slope',
    idea: 'A fitted line is y = slope * x + intercept. model.coef_ holds the slopes, one per feature.',
    brief: 'Fit a LinearRegression on X (one feature) and y. Return the slope, coef_[0], as a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X5, y5)', out: '3.0' }],
    tests: [
      { call: 'solution(X5, y5)', expect: '3.0' },
      { call: 'solution(X4, y4)', expect: '2.0', name: 'line through the origin' },
      { call: 'solution(XN, yN)', expect: '2.01', name: 'noisy line' },
      { call: 'type(solution(X3, y3)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(X5, -y5)', expect: '-3.0', name: 'falling line', hidden: true },
      { call: 'solution(X5, y5 * 0 + 7)', expect: '0.0', name: 'flat line', hidden: true }
    ],
    hint: 'round(float(model.coef_[0]), 2)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return round(float(model.coef_[0]), 2)\n',
    walk: 'coef_ is an array because each feature gets its own slope. With one feature, coef_[0] is the slope.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-10', title: 'intercept_ is where the line starts',
    idea: 'model.intercept_ is the value the line gives at x = 0. It is one number, not an array.',
    brief: 'Fit a LinearRegression on X and y. Return intercept_ as a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X5, y5)', out: '1.0' }],
    tests: [
      { call: 'solution(X5, y5)', expect: '1.0' },
      { call: 'solution(X4, y4)', expect: '0.0', name: 'line through the origin' },
      { call: 'solution(XN, yN)', expect: '0.99', name: 'noisy line' },
      { call: 'type(solution(X3, y3)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(X5, -y5)', expect: '-1.0', name: 'falling line', hidden: true },
      { call: 'solution(X5, y5 + 10)', expect: '11.0', name: 'line moved up', hidden: true }
    ],
    hint: 'round(float(model.intercept_), 2)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return round(float(model.intercept_), 2)\n',
    walk: 'Points on y = 3x + 1 give a line that starts at 1, so intercept_ is 1.0. It is a plain number, so no [0].',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-11', title: 'Every model has the same buttons',
    idea: 'Every scikit-learn model has fit and predict. Swap LinearRegression for Ridge and the code stays the same.',
    brief: 'Fit a Ridge() on X and y. Return its predictions for X_new rounded to 1 decimal (an array).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y, X_new):\n    # same steps as LinearRegression, new class\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, np.array([[5], [10]]))', out: 'np.array([9.2, 17.5])' }],
    tests: [
      { call: 'solution(X4, y4, np.array([[5], [10]]))', expect: 'np.array([9.2, 17.5])' },
      { call: 'solution(X5, y5, np.array([[5], [10]]))', expect: 'np.array([15.2, 28.8])', name: 'line y = 3x + 1' },
      { call: 'solution(X4, y4, np.array([[5], [10]])).shape', expect: '(2,)', name: 'one value per new row' },
      { call: 'type(solution(X4, y4, X4)).__name__', expect: '"ndarray"', name: 'returns an array' },
      { call: 'solution(X4, y4, X4)', expect: 'np.array([2.5, 4.2, 5.8, 7.5])', name: 'training rows', hidden: true }
    ],
    hint: 'Ridge().fit(X, y).predict(X_new).round(1)',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y, X_new):\n    model = Ridge().fit(X, y)\n    return model.predict(X_new).round(1)\n',
    walk: 'Ridge gives slightly different numbers, but make, fit, predict stay the same. Learn these steps once and use them on every model.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-12', title: 'score for a regressor: R squared',
    idea: 'model.score(X, y) grades a regressor with R squared. 1.0 is perfect. Near 0 is useless.',
    brief: 'Fit a LinearRegression on X and y. Return model.score(X, y) as a float rounded to 3.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4)', out: '1.0' }, { in: 'solution(XN, yN)', out: '0.999' }],
    tests: [
      { call: 'solution(X4, y4)', expect: '1.0' },
      { call: 'solution(XN, yN)', expect: '0.999', name: 'noisy line' },
      { call: 'solution(X4, yF)', expect: '0.003', name: 'no pattern at all' },
      { call: 'type(solution(X4, y4)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(X5, y5)', expect: '1.0', name: 'perfect line with intercept', hidden: true },
      { call: 'solution(X4, yF) < 0.5', expect: 'True', name: 'bad fit scores low', hidden: true }
    ],
    hint: 'round(float(model.score(X, y)), 3)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return round(float(model.score(X, y)), 3)\n',
    walk: 'score predicts X and compares the result with y. A perfect line gets 1.0. Data with no pattern gets about 0.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-13', title: 'A classifier predicts classes',
    idea: 'When y holds labels like 0 and 1, use a classifier. LogisticRegression has fit and predict too.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return model.predict(X_new), an array of 0s and 1s.', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # model = LogisticRegression(max_iter=1000)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XS, yS, np.array([[1], [11]]))', out: 'np.array([0, 1])' }],
    tests: [
      { call: 'solution(XS, yS, np.array([[1], [11]]))', expect: 'np.array([0, 1])' },
      { call: 'solution(XS, yS, np.array([[1], [11], [5], [7]]))', expect: 'np.array([0, 1, 0, 1])', name: 'values in between' },
      { call: 'solution(XS, yS, XS).shape', expect: '(6,)', name: 'one label per row' },
      { call: 'sorted(set(solution(XC, yC, XC).tolist()))', expect: '[0, 1]', name: 'only 0 and 1 come out' },
      { call: 'solution(XS, yS, np.array([[-5], [50]]))', expect: 'np.array([0, 1])', name: 'far outside', hidden: true },
      { call: 'solution(XS, yS, XS)', expect: 'np.array([0, 0, 0, 1, 1, 1])', name: 'training rows', hidden: true }
    ],
    hint: 'LogisticRegression(max_iter=1000).fit(X, y).predict(X_new)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'A regressor predicts a number. A classifier predicts a label. max_iter=1000 just gives the solver enough steps.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-14', title: 'predict_proba gives probabilities',
    idea: 'predict_proba(X) gives one row per sample and one column per class. Two classes means shape (n, 2).',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return the shape of model.predict_proba(X) (a tuple).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '(100, 2)' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '(100, 2)' },
      { call: 'solution(XS, yS)', expect: '(6, 2)', name: 'six rows' },
      { call: 'solution(XS, yS)[1]', expect: '2', name: 'one column per class' },
      { call: 'type(solution(XS, yS)).__name__', expect: '"tuple"', name: 'returns a tuple' },
      { call: 'solution(XC[:20], yC[:20])', expect: '(20, 2)', name: 'twenty rows', hidden: true },
      { call: 'solution(XH, yH)', expect: '(100, 2)', name: 'harder data, same shape', hidden: true }
    ],
    hint: 'model.predict_proba(X).shape',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return model.predict_proba(X).shape\n',
    walk: 'Each row holds one probability per class, and the row sums to 1. predict picks the class with the bigger one.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-15', title: 'classes_ lists the labels',
    idea: 'A fitted classifier keeps the labels it saw in model.classes_, sorted.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. y may hold numbers or strings. Return list(model.classes_).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yStr)', out: '["no", "yes"]' }],
    tests: [
      { call: 'solution(XC, yStr)', expect: '["no", "yes"]' },
      { call: 'solution(XS, yS)', expect: '[0, 1]', name: 'number labels' },
      { call: 'solution(XS, yPet)', expect: '["cat", "dog"]', name: 'cat or dog' },
      { call: 'len(solution(XC, yC))', expect: '2', name: 'two classes' },
      { call: 'type(solution(XS, yS)).__name__', expect: '"list"', name: 'returns a list', hidden: true },
      { call: 'solution(XS, yPet[::-1])', expect: '["cat", "dog"]', name: 'sorted whatever the order of y', hidden: true }
    ],
    hint: 'list(model.classes_)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return list(model.classes_)\n',
    walk: 'fit finds the distinct labels in y and sorts them. The columns of predict_proba follow this same order.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-16', title: 'score for a classifier: accuracy',
    idea: 'For a classifier, model.score(X, y) is accuracy: the share of rows it labels right.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return model.score(X, y) as a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '0.97' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '0.97' },
      { call: 'solution(XS, yS)', expect: '1.0', name: 'easy data is perfect' },
      { call: 'solution(XH, yH)', expect: '0.74', name: 'overlapping classes' },
      { call: 'type(solution(XS, yS)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(XC, yStr)', expect: '0.97', name: 'string labels', hidden: true },
      { call: '0.0 <= solution(XH, yH) <= 1.0', expect: 'True', name: 'always between 0 and 1', hidden: true }
    ],
    hint: 'round(float(model.score(X, y)), 2)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return round(float(model.score(X, y)), 2)\n',
    walk: 'score uses the usual grade for the kind of model. Regressors get R squared. Classifiers get accuracy.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-17', title: 'train_test_split',
    idea: 'train_test_split(X, y) shuffles the rows and returns four pieces: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with test_size=0.25 and random_state=0. Return X_test.shape (a tuple).', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '(25, 4)' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '(25, 4)' },
      { call: 'solution(XS, yS)', expect: '(2, 1)', name: 'six rows' },
      { call: 'type(solution(XC, yC)).__name__', expect: '"tuple"', name: 'returns a tuple' },
      { call: 'solution(X4, y4)', expect: '(1, 1)', name: 'four rows' },
      { call: 'solution(np.arange(16).reshape(8, 2), np.arange(8))', expect: '(2, 2)', name: 'eight rows, two features', hidden: true },
      { call: 'len(solution(XC, yC))', expect: '2', name: 'X_test is 2-D, not y_test', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(...)',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return X_test.shape\n',
    walk: 'The four pieces always come back in that order. test_size=0.25 keeps a quarter of the rows for testing.',
    complexity: 'O(n)' },

  { topic: 'zero', id: 'zero-18', title: 'Fit on train, score on test',
    idea: 'Fit on the train rows only. Then score on the test rows the model never saw. That is an honest check.',
    brief: 'Split (test_size=0.25, random_state=0). Fit LogisticRegression(max_iter=1000) on train. Return the test score, a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # split, fit on train, score on test\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XH, yH)', out: '0.72' }],
    tests: [
      { call: 'solution(XH, yH)', expect: '0.72' },
      { call: 'solution(XC, yC)', expect: '1.0', name: 'easy data' },
      { call: 'type(solution(XC, yC)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(XH, yH) != 0.75', expect: 'True', name: 'not the training score' },
      { call: 'solution(XC, yStr)', expect: '1.0', name: 'string labels', hidden: true },
      { call: 'solution(XBC, yC)', expect: '1.0', name: 'one huge column', hidden: true }
    ],
    hint: 'model.fit(X_train, y_train), then model.score(X_test, y_test)',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 2)\n',
    walk: 'A model graded on the rows it learned from looks better than it is. New rows show the truth. Keep y_test out of fit.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-19', title: 'accuracy_score compares labels',
    idea: 'accuracy_score(y_true, y_pred) from sklearn.metrics gives the share of labels that match.',
    brief: 'Split and fit as in the last lesson. Predict X_test. Return accuracy_score(y_test, y_pred) as a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    # split: test_size=0.25, random_state=0\n    # model: LogisticRegression(max_iter=1000)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XH, yH)', out: '0.72' }],
    tests: [
      { call: 'solution(XH, yH)', expect: '0.72' },
      { call: 'solution(XC, yC)', expect: '1.0', name: 'easy data' },
      { call: 'type(solution(XH, yH)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(XH, yH) != 0.75', expect: 'True', name: 'test rows, not training rows' },
      { call: 'solution(XC, yStr)', expect: '1.0', name: 'string labels', hidden: true },
      { call: 'solution(XBC, yC)', expect: '1.0', name: 'one huge column', hidden: true }
    ],
    hint: 'y_pred = model.predict(X_test), then accuracy_score(y_test, y_pred)',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    y_pred = model.predict(X_test)\n    return round(float(accuracy_score(y_test, y_pred)), 2)\n',
    walk: 'score does predict and compare in one step. accuracy_score does only the compare, so it gives the same number.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-20', title: 'A transformer changes X',
    idea: 'A transformer changes X instead of predicting. StandardScaler().fit_transform(X) gives each column mean 0.',
    brief: 'Scale X with StandardScaler().fit_transform(X). Return the mean of each column, rounded to 2 (an array).', fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    # X_scaled = StandardScaler().fit_transform(X)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XB)', out: 'np.array([0., 0.])' }],
    tests: [
      { call: 'solution(XB)', expect: 'np.array([0., 0.])' },
      { call: 'solution(XC)', expect: 'np.zeros(4)', name: 'four columns' },
      { call: 'solution(XB).shape', expect: '(2,)', name: 'one mean per column' },
      { call: 'solution(X4)', expect: 'np.array([0.])', name: 'one column' },
      { call: 'solution(XBC)', expect: 'np.zeros(4)', name: 'a column in the thousands', hidden: true },
      { call: 'XB.mean(axis=0).round(2)', expect: 'np.array([2.5, 3000.])', name: 'the raw means were not zero', hidden: true }
    ],
    hint: 'X_scaled.mean(axis=0).round(2)',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    X_scaled = StandardScaler().fit_transform(X)\n    return X_scaled.mean(axis=0).round(2)\n',
    walk: 'The scaler learns each column\'s mean and spread, then subtracts and divides. So every column ends up with mean 0.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-21', title: 'A pipeline acts like one model',
    idea: 'make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)) glues two steps into one model.',
    brief: 'Split (test_size=0.25, random_state=0). Fit the pipeline on train. Return its test score, a float rounded to 2.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XH, yH)', out: '0.72' }],
    tests: [
      { call: 'solution(XH, yH)', expect: '0.72' },
      { call: 'solution(XC, yC)', expect: '1.0', name: 'easy data' },
      { call: 'type(solution(XC, yC)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(XBC, yC)', expect: '1.0', name: 'a column in the thousands' },
      { call: 'solution(XC, yStr)', expect: '1.0', name: 'string labels', hidden: true },
      { call: '0.0 <= solution(XH, yH) <= 1.0', expect: 'True', name: 'accuracy is between 0 and 1', hidden: true }
    ],
    hint: 'Use it like a model: fit(X_train, y_train), then score(X_test, y_test)',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 2)\n',
    walk: 'fit learns the scaling from the train rows only. score reuses it on the test rows, so nothing leaks.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-22', title: 'Hyperparameters are settings',
    idea: 'Settings you pass when making a model, like n_neighbors=3, are hyperparameters. get_params() returns them as a dict.',
    brief: 'Make KNeighborsClassifier(n_neighbors=k). Return model.get_params()["n_neighbors"] (an int).', fn: 'solution', sig: 'def solution(k)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(k):\n    # model = KNeighborsClassifier(n_neighbors=k)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(3)', out: '3' }],
    tests: [
      { call: 'solution(3)', expect: '3' },
      { call: 'solution(1)', expect: '1', name: 'one neighbour' },
      { call: 'solution(7)', expect: '7', name: 'seven neighbours' },
      { call: 'type(solution(3)).__name__', expect: '"int"', name: 'returns an int' },
      { call: 'solution(15)', expect: '15', name: 'fifteen', hidden: true },
      { call: '"n_neighbors" in neighbors.KNeighborsClassifier().get_params()', expect: 'True', name: 'the default model has the key too', hidden: true }
    ],
    hint: 'get_params() is a dict, so index it with "n_neighbors"',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(k):\n    model = KNeighborsClassifier(n_neighbors=k)\n    return model.get_params()["n_neighbors"]\n',
    walk: 'You choose hyperparameters before fit. Values like coef_ are learned by fit. You can read settings without fitting.',
    complexity: 'O(1)' },

  { topic: 'zero', id: 'zero-23', title: 'Capstone: the whole loop',
    idea: 'Nothing new: split, pipeline, fit on train, predict test, accuracy. This loop is the heart of scikit-learn.',
    brief: 'Split, fit the pipeline on train, and predict X_test. Return accuracy_score as a float rounded to 2. Settings are in the starter.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    # split: test_size=0.25, random_state=0\n    # model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XH, yH)', out: '0.72' }],
    tests: [
      { call: 'solution(XH, yH)', expect: '0.72' },
      { call: 'solution(XC, yC)', expect: '1.0', name: 'easy data' },
      { call: 'solution(XBC, yC)', expect: '1.0', name: 'a column in the thousands' },
      { call: 'type(solution(XH, yH)).__name__', expect: '"float"', name: 'returns a float' },
      { call: 'solution(XC, yStr)', expect: '1.0', name: 'string labels', hidden: true },
      { call: 'solution(XH, yH) != 0.75', expect: 'True', name: 'test accuracy, not training accuracy', hidden: true }
    ],
    hint: 'One line each: split, make_pipeline, fit, predict, accuracy_score',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    model.fit(X_train, y_train)\n    y_pred = model.predict(X_test)\n    return round(float(accuracy_score(y_test, y_pred)), 2)\n',
    walk: 'Swap the model or the data and these lines stay the same. Learn this loop once and use it everywhere.',
    complexity: 'O(n d)',
    capstone: true }

  );
})();
