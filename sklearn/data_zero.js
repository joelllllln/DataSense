/* scikit-learn Trainer — topic "zero": scikit-learn from zero (22 micro-lessons). */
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
    idea: 'scikit-learn is a box of classes. You import one by name: from sklearn.linear_model import LinearRegression.',
    brief: 'Import LinearRegression from sklearn.linear_model. Return the name of the class as a string: LinearRegression.__name__.', fn: 'solution', sig: 'def solution()',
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
    hint: 'The import line is already there; return LinearRegression.__name__.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    return LinearRegression.__name__\n',
    walk: 'sklearn.linear_model is a module, and LinearRegression is a class inside it. The import line brings the class into your file. Every class has a __name__ string, so LinearRegression.__name__ is "LinearRegression". Nothing has been trained yet; this is only an import.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-02', title: 'Make a model object',
    idea: 'A model is just an object you make from the class. Call the class with parentheses: LinearRegression().',
    brief: 'Make a model object with LinearRegression(). Return the name of its type as a string: type(model).__name__.', fn: 'solution', sig: 'def solution()',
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
    hint: 'model = LinearRegression() makes the object; type(model).__name__ names its class.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    model = LinearRegression()\n    return type(model).__name__\n',
    walk: 'LinearRegression() runs the class and gives you one untrained model object. type(model) is the class the object came from, and its __name__ is "LinearRegression". You can make as many model objects as you like; each is independent. Every scikit-learn model starts life this way.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-03', title: 'X is a table',
    idea: 'scikit-learn wants features in a 2-D array X: one row per sample, one column per feature. A plain list of numbers needs reshape(-1, 1).',
    brief: 'xs is a plain Python list of numbers. Build X as a 2-D array with one column, like np.array([[1], [2], [3]]). Return X.shape (a tuple).', fn: 'solution', sig: 'def solution(xs)',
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
    hint: 'np.array(xs) is 1-D; .reshape(-1, 1) turns it into rows of one column.',
    solution: 'import numpy as np\n\ndef solution(xs):\n    X = np.array(xs).reshape(-1, 1)\n    return X.shape\n',
    walk: 'np.array([1, 2, 3]) has shape (3,): three numbers in a line. reshape(-1, 1) asks for one column and lets NumPy work out the number of rows, giving shape (3, 1). That is three samples with one feature each, which is what every scikit-learn model expects for X. The first number of the shape is always the number of samples.',
    complexity: 'O(n)' },

  { topic: 'zero', id: 'zero-04', title: 'y is one answer per row',
    idea: 'y holds the answer for each row of X, so len(y) must equal the number of rows, X.shape[0]. y can stay 1-D.',
    brief: 'X is a 2-D array and y is a list or array of answers. Return True if y has exactly one answer per row of X, else False (a plain Python bool).', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Compare len(y) with X.shape[0] and wrap the result in bool(...).',
    solution: 'import numpy as np\n\ndef solution(X, y):\n    return bool(len(y) == X.shape[0])\n',
    walk: 'X.shape[0] is the number of rows, that is the number of samples. len(y) is the number of answers. They must match, one answer per row, or fit will refuse the data. The number of columns in X does not matter here; y only cares about rows.',
    complexity: 'O(1)' },

  { topic: 'zero', id: 'zero-05', title: 'fit learns from X and y',
    idea: 'model.fit(X, y) is how a model learns. After fit, the model stores what it learned, for example in coef_.',
    brief: 'Make a LinearRegression and call fit(X, y) on it. Return the fitted model object itself.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Make the model, call model.fit(X, y), then return model.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model\n',
    walk: 'fit looks at every row of X next to its answer in y and works out the best line. The result is stored inside the object as coef_ (one number per feature) and intercept_. Before fit those attributes do not exist; after fit they do. The trailing underscore is the scikit-learn way of saying "learned from data".',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-06', title: 'fit returns the model',
    idea: 'fit returns the model itself, so you can chain: LinearRegression().fit(X, y).coef_ works in one line.',
    brief: 'In one expression, make a LinearRegression, fit it on X and y, and return the shape of its coef_ (a tuple).', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Chain the calls: LinearRegression().fit(X, y).coef_.shape.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    return LinearRegression().fit(X, y).coef_.shape\n',
    walk: 'fit does its work and then hands back the same model object, so you can keep going with a dot. LinearRegression().fit(X, y) is a fitted model; .coef_ reads its coefficients; .shape counts them. There is one coefficient per column of X. Chaining saves a variable but does exactly the same as the three-line version.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-07', title: 'predict gives one number per row',
    idea: 'model.predict(X_new) applies what was learned to new rows. It returns a 1-D array with one value per row of X_new.',
    brief: 'Fit a LinearRegression on X and y. Return model.predict(X_new) rounded to 1 decimal, a NumPy array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'After fit, return model.predict(X_new).round(1).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression().fit(X, y)\n    return model.predict(X_new).round(1)\n',
    walk: 'The data is a perfect line, y = 2x, so fit finds slope 2 and intercept 0. predict puts each row of X_new through that line: 5 becomes 10, 10 becomes 20. The output is 1-D, shape (n,), one number per new row. Rounding hides tiny floating-point noise.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-08', title: 'X_new must be 2-D too',
    idea: 'predict needs a 2-D array even for one value. Wrap a single number x as np.array([[x]]): one row, one column.',
    brief: 'x is a single number. Fit a LinearRegression on X and y and predict for x alone. Return the prediction as a plain Python float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y, x)',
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
    hint: 'predict(np.array([[x]])) returns an array of one value; take [0] and wrap in float(...).',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, x):\n    model = LinearRegression().fit(X, y)\n    pred = model.predict(np.array([[x]]))\n    return round(float(pred[0]), 2)\n',
    walk: 'np.array([[x]]) has shape (1, 1): one sample with one feature. predict returns an array of shape (1,), so pred[0] is the single number. float(...) turns the NumPy number into a plain Python float and round keeps two decimals. If you pass [x] or x alone, scikit-learn raises an error asking for a 2-D array.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-09', title: 'coef_ and intercept_',
    idea: 'A fitted line is y = coef_ * x + intercept_. coef_ is an array with one slope per feature; intercept_ is one number.',
    brief: 'Fit a LinearRegression on X (one feature) and y. Return [slope, intercept] as a list of two plain floats, each rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # model.coef_[0] is the slope, model.intercept_ the intercept\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X5, y5)', out: '[3.0, 1.0]' }],
    tests: [
      { call: 'solution(X5, y5)', expect: '[3.0, 1.0]' },
      { call: 'solution(X4, y4)', expect: '[2.0, 0.0]', name: 'line through the origin' },
      { call: 'solution(XN, yN)', expect: '[2.01, 0.99]', name: 'noisy line' },
      { call: 'len(solution(X3, y3))', expect: '2', name: 'two numbers' },
      { call: 'type(solution(X3, y3)[0]).__name__', expect: '"float"', name: 'plain floats', hidden: true },
      { call: 'solution(X4, -y4)', expect: '[-2.0, 0.0]', name: 'falling line', hidden: true }
    ],
    hint: 'coef_ is an array, so take coef_[0]; intercept_ is already a number.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return [round(float(model.coef_[0]), 2), round(float(model.intercept_), 2)]\n',
    walk: 'For X5 and y5 the points sit on y = 3x + 1, so fit finds coef_ = [3.] and intercept_ = 1.0. coef_ is an array because a model with d features has d slopes; here there is one, so coef_[0]. With noisy data the numbers are close but not exact, which is why the brief asks you to round.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-10', title: 'Every model has the same buttons',
    idea: 'Every scikit-learn model has fit and predict. Swap LinearRegression for Ridge and the rest of the code stays the same.',
    brief: 'Fit a Ridge() model (default settings) on X and y. Return its predictions for X_new rounded to 1 decimal, a NumPy array of shape (n,).', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y, X_new):\n    # same code as before, different class\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X4, y4, np.array([[5], [10]]))', out: 'np.array([9.2, 17.5])' }],
    tests: [
      { call: 'solution(X4, y4, np.array([[5], [10]]))', expect: 'np.array([9.2, 17.5])' },
      { call: 'solution(X5, y5, np.array([[5], [10]]))', expect: 'np.array([15.2, 28.8])', name: 'line y = 3x + 1' },
      { call: 'solution(X4, y4, np.array([[5], [10]])).shape', expect: '(2,)', name: 'one value per new row' },
      { call: 'type(solution(X4, y4, X4)).__name__', expect: '"ndarray"', name: 'returns an array' },
      { call: 'solution(X4, y4, X4)', expect: 'np.array([2.5, 4.2, 5.8, 7.5])', name: 'training rows', hidden: true }
    ],
    hint: 'Ridge().fit(X, y).predict(X_new).round(1), exactly like LinearRegression.',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y, X_new):\n    model = Ridge().fit(X, y)\n    return model.predict(X_new).round(1)\n',
    walk: 'Ridge is another regression class. It pulls the slope a little towards zero, so its answers differ slightly from the plain line: 9.2 instead of 10. What matters here is the shape of the code: make, fit, predict is identical. Once you know these buttons you can drive every model in scikit-learn.',
    complexity: 'O(n d^2)' },

  { topic: 'zero', id: 'zero-11', title: 'score for a regressor is R squared',
    idea: 'model.score(X, y) predicts X and compares with y. For a regressor it returns R squared: 1.0 is perfect, near 0 is useless.',
    brief: 'Fit a LinearRegression on X and y. Return model.score(X, y) as a plain float rounded to 3 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Fit, then return round(float(model.score(X, y)), 3).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return round(float(model.score(X, y)), 3)\n',
    walk: 'score is a shortcut: it calls predict on X and measures how close the predictions are to y. For regressors the measure is R squared, the share of the variation in y that the line explains. A perfect line gives 1.0; the noisy line gives 0.999; yF has no pattern, so the score is almost 0. Scoring on the same data you fitted on is flattering; a later lesson fixes that.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-12', title: 'A classifier predicts classes',
    idea: 'When y holds labels like 0 and 1, use a classifier. LogisticRegression has the same fit and predict, but predict returns labels.',
    brief: 'y holds 0 or 1 for each row. Fit LogisticRegression(max_iter=1000) on X and y. Return model.predict(X_new), a NumPy array of 0s and 1s.', fn: 'solution', sig: 'def solution(X, y, X_new)',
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
    hint: 'Make LogisticRegression(max_iter=1000), fit on X and y, return predict(X_new).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'A regressor predicts a number; a classifier predicts a label. LogisticRegression is a classifier despite its name. Small x values were labelled 0 and large ones 1, so it learns a cut point near 6 and predict returns 0 or 1 for each new row. max_iter=1000 just gives the solver enough steps to finish without a warning.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-13', title: 'predict_proba gives probabilities',
    idea: 'Classifiers also have predict_proba(X). It returns one row per sample and one column per class, so shape (n, 2) for two classes.',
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
    hint: 'Fit, then return model.predict_proba(X).shape.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return model.predict_proba(X).shape\n',
    walk: 'predict picks one label; predict_proba shows the confidence behind it. Each row sums to 1: column 0 is the probability of class 0, column 1 of class 1. With 100 rows and two classes the array is (100, 2). predict simply returns the class with the bigger probability in each row.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-14', title: 'classes_ lists the labels',
    idea: 'A fitted classifier stores the labels it saw in model.classes_, sorted. Labels can be strings too.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y, where y may hold numbers or strings. Return list(model.classes_).', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Fit, then wrap model.classes_ in list(...).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return list(model.classes_)\n',
    walk: 'fit collects the distinct values of y, sorts them and stores them in classes_. For string labels you get ["no", "yes"]; for 0 and 1 you get [0, 1]. The columns of predict_proba follow this same order, so classes_ tells you which column is which. You never need to turn labels into numbers yourself.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-15', title: 'score for a classifier is accuracy',
    idea: 'The same model.score(X, y) means accuracy for a classifier: the share of rows whose predicted label equals the true label.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X and y. Return model.score(X, y) as a plain float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Fit, then return round(float(model.score(X, y)), 2).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression(max_iter=1000).fit(X, y)\n    return round(float(model.score(X, y)), 2)\n',
    walk: 'score always means "the default metric for this kind of model". For regressors that was R squared; for classifiers it is accuracy, the fraction of correct labels. 0.97 means 97 of the 100 rows were labelled correctly. XH has overlapping classes, so no straight cut can get them all right and accuracy drops to 0.74.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-16', title: 'train_test_split',
    idea: 'train_test_split(X, y, test_size=0.25, random_state=0) shuffles the rows and returns four pieces: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with train_test_split using test_size=0.25 and random_state=0. Return a list of the four shapes in order: X_train, X_test, y_train, y_test.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XC, yC)', out: '[(75, 4), (25, 4), (75,), (25,)]' }],
    tests: [
      { call: 'solution(XC, yC)', expect: '[(75, 4), (25, 4), (75,), (25,)]' },
      { call: 'solution(XS, yS)', expect: '[(4, 1), (2, 1), (4,), (2,)]', name: 'six rows' },
      { call: 'len(solution(XC, yC))', expect: '4', name: 'four pieces' },
      { call: 'solution(XC, yC)[0][0] + solution(XC, yC)[1][0]', expect: '100', name: 'train plus test is everything' },
      { call: 'solution(np.arange(16).reshape(8, 2), np.arange(8))', expect: '[(6, 2), (2, 2), (6,), (2,)]', name: 'eight rows, two features', hidden: true }
    ],
    hint: 'Unpack the four results, then return [X_train.shape, X_test.shape, y_train.shape, y_test.shape].',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return [X_train.shape, X_test.shape, y_train.shape, y_test.shape]\n',
    walk: 'test_size=0.25 sends a quarter of the rows to the test set: 25 of 100. The rest, 75, go to training. X and y are split together, so row i of X_train still matches y_train[i]. random_state=0 fixes the shuffle, so you get the same split every run.',
    complexity: 'O(n)' },

  { topic: 'zero', id: 'zero-17', title: 'Fit on train, score on test',
    idea: 'Fit on the training rows only, then score on the test rows the model never saw. That is an honest check.',
    brief: 'Split X and y (test_size=0.25, random_state=0). Fit LogisticRegression(max_iter=1000) on the training part. Return its score on the test part as a plain float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'model.fit(X_train, y_train) and then model.score(X_test, y_test).',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 2)\n',
    walk: 'A model that scores itself on the rows it learned from can look better than it is. Fitting on X_train and scoring on X_test measures how it does on new rows. For XH the test accuracy is 0.72 while the training accuracy is 0.75. Always keep y_test out of fit; it is only for checking.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-18', title: 'accuracy_score is the same number',
    idea: 'accuracy_score(y_true, y_pred) from sklearn.metrics computes accuracy from labels. It gives the same number as a classifier\'s score.',
    brief: 'Split (test_size=0.25, random_state=0), fit LogisticRegression(max_iter=1000) on train, and predict the test rows. Return [score on test, accuracy_score(y_test, predictions)], both plain floats rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    # y_pred = model.predict(X_test)\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(XH, yH)', out: '[0.72, 0.72]' }],
    tests: [
      { call: 'solution(XH, yH)', expect: '[0.72, 0.72]' },
      { call: 'solution(XC, yC)', expect: '[1.0, 1.0]', name: 'easy data' },
      { call: 'len(set(solution(XH, yH)))', expect: '1', name: 'the two numbers agree' },
      { call: 'len(solution(XC, yC))', expect: '2', name: 'two numbers' },
      { call: 'solution(XC, yStr)', expect: '[1.0, 1.0]', name: 'string labels', hidden: true },
      { call: 'type(solution(XH, yH)[1]).__name__', expect: '"float"', name: 'plain floats', hidden: true }
    ],
    hint: 'y_pred = model.predict(X_test); then accuracy_score(y_test, y_pred).',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    y_pred = model.predict(X_test)\n    a = round(float(model.score(X_test, y_test)), 2)\n    b = round(float(accuracy_score(y_test, y_pred)), 2)\n    return [a, b]\n',
    walk: 'score does two things at once: predict, then compare. accuracy_score does only the compare step, so you hand it the true labels and your predictions. The numbers match because they are the same calculation. Knowing the split version matters: sklearn.metrics has many other functions that take (y_true, y_pred) in exactly this way.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-19', title: 'A transformer changes X',
    idea: 'A transformer reshapes data instead of predicting. StandardScaler().fit_transform(X) returns X with each column shifted to mean 0 and scaled to spread 1.',
    brief: 'Scale X with StandardScaler().fit_transform(X). Return the mean of each column of the result, rounded to 2 decimals, as a NumPy array of shape (n_features,).', fn: 'solution', sig: 'def solution(X)',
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
    hint: 'fit_transform gives the scaled array; then .mean(axis=0).round(2).',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    X_scaled = StandardScaler().fit_transform(X)\n    return X_scaled.mean(axis=0).round(2)\n',
    walk: 'A model has fit and predict; a transformer has fit and transform, and fit_transform does both in one go. StandardScaler learns each column\'s mean and spread, then subtracts the mean and divides by the spread. So every column of the result has mean 0, whether it started around 2.5 or around 3000. Many models work better when all columns are on the same scale.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-20', title: 'A pipeline behaves like one model',
    idea: 'make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)) glues steps into one object. It has fit, predict and score like any model.',
    brief: 'Split (test_size=0.25, random_state=0). Build the pipeline above, fit it on the training part, and return its score on the test part as a plain float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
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
    hint: 'Treat the pipeline exactly like a model: fit(X_train, y_train) then score(X_test, y_test).',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 2)\n',
    walk: 'When you call fit on the pipeline, it fits the scaler on X_train, scales X_train, and fits the classifier on the scaled rows. When you call score or predict, it scales the new rows with the same learned mean and spread and then classifies. You never touch the scaled arrays yourself, and the test rows never leak into the scaler. The pipeline is one object with the same buttons as every model.',
    complexity: 'O(n d)' },

  { topic: 'zero', id: 'zero-21', title: 'Hyperparameters are settings',
    idea: 'Things you pass when making a model, like n_neighbors=3, are hyperparameters. model.get_params() returns them as a dict.',
    brief: 'k is an int. Make KNeighborsClassifier(n_neighbors=k) and return model.get_params()["n_neighbors"] (an int).', fn: 'solution', sig: 'def solution(k)',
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
    hint: 'get_params() is a plain dict; index it with the string "n_neighbors".',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(k):\n    model = KNeighborsClassifier(n_neighbors=k)\n    return model.get_params()["n_neighbors"]\n',
    walk: 'A hyperparameter is a setting you choose before fit; a parameter like coef_ is something fit learns. KNeighborsClassifier votes among the k nearest training rows, and k is n_neighbors. get_params() lists every setting with its current value, including the defaults you did not type. No fit is needed to read settings.',
    complexity: 'O(1)' },

  { topic: 'zero', id: 'zero-22', title: 'Capstone: the whole loop in six lines',
    idea: 'Everything together: split, build a pipeline, fit on train, predict on test, measure accuracy. This loop is the heart of scikit-learn.',
    brief: 'Split X and y (test_size=0.25, random_state=0). Build make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)), fit it on train, predict the test rows. Return accuracy_score(y_test, predictions) as a plain float rounded to 2 decimals.', fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    # split, pipeline, fit, predict, accuracy\n    # your code here\n    pass\n',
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
    hint: 'One line each: split, make_pipeline, fit, predict, accuracy_score, return.',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\n    model.fit(X_train, y_train)\n    y_pred = model.predict(X_test)\n    return round(float(accuracy_score(y_test, y_pred)), 2)\n',
    walk: 'Line one splits so you can test honestly. Line two builds a model that scales and then classifies. fit learns from the training rows only. predict labels the test rows, and accuracy_score compares those labels with y_test. Change the classifier, the scaler or the data and these six lines stay the same; that is why scikit-learn is easy to learn once and use everywhere.',
    complexity: 'O(n d)',
    capstone: true }

  );
})();
