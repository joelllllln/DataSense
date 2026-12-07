/* scikit-learn Trainer - topic "linreg": Linear regression (16 lessons). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Shared setup blocks (each lesson's setup is self-contained; np and pd are pre-imported by the app).
  var BASE = 'from sklearn.datasets import make_regression\n' +
    'X, y = make_regression(n_samples=200, n_features=3, noise=10, random_state=0)\n' +
    'Xh = np.array([[1.], [2.], [3.], [4.]])\n' +
    'yh = np.array([3., 5., 7., 9.])\n' +
    'X2 = np.array([[1., 10.], [2., 8.], [3., 13.], [4., 9.], [5., 15.], [6., 11.]])\n' +
    'y2 = np.array([5., 6.5, 10., 9.5, 14., 13.])\n';
  var SPLIT = BASE +
    'from sklearn.model_selection import train_test_split\n' +
    'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n' +
    'rng = np.random.default_rng(0)\n' +
    'Xq = rng.uniform(-3, 3, size=(120, 1))\n' +
    'yq = 0.5 * Xq[:, 0] ** 2 - 2 * Xq[:, 0] + rng.normal(0, 1, 120)\n' +
    'Xq_train, Xq_test, yq_train, yq_test = train_test_split(Xq, yq, test_size=0.25, random_state=0)\n';
  var CURVES = SPLIT +
    'Xl = rng.uniform(-2, 2, size=(30, 1))\n' +
    'yl = 3 * Xl[:, 0] + 1 + rng.normal(0, 2, 30)\n' +
    'Xl_train, Xl_test, yl_train, yl_test = train_test_split(Xl, yl, test_size=0.3, random_state=0)\n' +
    'Xs = np.arange(-5, 6, dtype=float).reshape(-1, 1)\n' +
    'ys = Xs[:, 0] ** 2\n' +
    'Xc = rng.uniform(-2, 2, size=(80, 1))\n' +
    'yc = Xc[:, 0] ** 3 - Xc[:, 0] + rng.normal(0, 0.3, 80)\n' +
    'Xc_train, Xc_test, yc_train, yc_test = train_test_split(Xc, yc, test_size=0.25, random_state=0)\n';
  var WIDE = SPLIT +
    'Xw, yw = make_regression(n_samples=60, n_features=10, n_informative=4, noise=20, random_state=0)\n' +
    'Xw = Xw * np.array([1, 10, 100, 0.1, 1, 1, 50, 1, 1, 0.01])\n' +
    'Xw_train, Xw_test, yw_train, yw_test = train_test_split(Xw, yw, test_size=0.25, random_state=0)\n' +
    'Xn, yn = make_regression(n_samples=50, n_features=20, n_informative=5, noise=30, random_state=2)\n' +
    'Xn_train, Xn_test, yn_train, yn_test = train_test_split(Xn, yn, test_size=0.3, random_state=0)\n';
  var FIT4 = 'def solution(X_train, y_train, X_test, y_test)';

  window.LESSONS.push(

  { topic: 'linreg', id: 'linreg-01', title: 'The learned slopes: coef_',
    idea: 'LinearRegression learns one slope per column of X. After .fit(X, y) the slopes live in the attribute model.coef_, a NumPy array with one number per column.',
    brief: 'Fit a LinearRegression on X and y. Return model.coef_ as a plain Python list, each number rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(Xh, yh)', out: '[2.0]' }, { in: 'solution(X2, y2)', out: '[1.47, 0.48]' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '[2.0]', name: 'one column, exact line' },
      { call: 'solution(X2, y2)', expect: '[1.47, 0.48]', name: 'two columns' },
      { call: 'solution(X, y)', expect: '[25.2, 60.32, 57.34]', name: 'three columns' },
      { call: 'len(solution(X, y))', expect: '3', name: 'one slope per column' },
      { call: 'solution(X, -y)', expect: '[-25.2, -60.32, -57.34]', name: 'negative slopes', hidden: true },
      { call: 'isinstance(solution(Xh, yh), list)', expect: 'True', name: 'returns a list', hidden: true }
    ],
    hint: 'Fit the model, then loop over model.coef_ and round each value with round(float(c), 2).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return [round(float(c), 2) for c in model.coef_]\n',
    walk: 'fit solves for the best straight-line weights. coef_ holds them in the same order as the columns of X. Rounding and converting to float gives a clean Python list rather than a NumPy array.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-02', title: 'The offset: intercept_',
    idea: 'The second thing the model learns is the intercept: the predicted value when every feature is 0. It is a single number in model.intercept_.',
    brief: 'Fit a LinearRegression on X and y. Return model.intercept_ as a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # model.coef_ holds the slopes; the offset is a different attribute\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(Xh, yh)', out: '1.0' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '1.0', name: 'y = 2x + 1' },
      { call: 'solution(X2, y2)', expect: '-0.76', name: 'two columns' },
      { call: 'solution(X, y)', expect: '-0.28', name: 'three columns' },
      { call: 'solution(Xh, yh + 10)', expect: '11.0', name: 'shifted target', hidden: true },
      { call: 'isinstance(solution(Xh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'model.intercept_ is already a single number; wrap it in float() and round(..., 2).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.intercept_), 2)\n',
    walk: 'A fitted line is prediction = intercept_ + coef_ . x. For y = 2x + 1 the slope is 2 and the intercept is 1. Adding 10 to every y moves only the intercept, not the slope.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-03', title: 'Predict one new row',
    idea: 'predict always wants a 2-D input: a table of rows. To predict for a single row, wrap it in a list, [row], so its shape is (1, n_features). predict returns an array of length 1.',
    brief: 'Fit a LinearRegression on X and y. row is a plain list with one value per feature. Return the prediction for that single row as a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y, row)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, row):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(Xh, yh, [10.0])', out: '21.0' }],
    tests: [
      { call: 'solution(Xh, yh, [10.0])', expect: '21.0', name: 'one feature' },
      { call: 'solution(X2, y2, [3.0, 12.0])', expect: '9.41', name: 'two features' },
      { call: 'solution(X, y, [1.0, 2.0, 3.0])', expect: '317.59', name: 'three features' },
      { call: 'solution(X, y, [0.0, 0.0, 0.0])', expect: '-0.28', name: 'all zeros gives the intercept', hidden: true },
      { call: 'isinstance(solution(Xh, yh, [2.5]), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'model.predict([row]) gives an array with one element; take [0] from it.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, row):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.predict([row])[0]), 2)\n',
    walk: 'A bare list like [1.0, 2.0, 3.0] looks like three rows of one feature to scikit-learn. Wrapping it as [[1.0, 2.0, 3.0]] makes it one row of three features. predict returns an array, so index [0] to get the single number. A row of zeros returns exactly the intercept.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-04', title: 'Mean squared error',
    idea: 'To judge a regression, compare predictions with the true values on data the model did not train on. mean_squared_error(y_true, y_pred) from sklearn.metrics averages the squared differences. Smaller is better.',
    brief: 'Fit a LinearRegression on X_train and y_train. Predict X_test. Return mean_squared_error(y_test, predictions) as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '102.893' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '102.893', name: 'noisy data' },
      { call: 'solution(Xh, yh, Xh, yh)', expect: '0.0', name: 'perfect line gives 0' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '4.062', name: 'straight line on curved data' },
      { call: 'solution(Xh[:3], yh[:3], Xh[3:], yh[3:] + 2)', expect: '4.0', name: 'off by 2 means squared error 4', hidden: true },
      { call: 'isinstance(solution(Xh, yh, Xh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'The order is mean_squared_error(y_test, pred): true values first, predictions second.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(mean_squared_error(y_test, pred)), 3)\n',
    walk: 'Each error is y_true minus y_pred. Squaring makes every error positive and punishes big misses more. The mean of those squares is the MSE. A model that is off by exactly 2 on one test row has an MSE of 4.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-05', title: 'Root mean squared error',
    idea: 'MSE is in squared units, which is hard to read. Taking the square root, np.sqrt(mse), gives the RMSE, which is back in the units of y. It is a typical size of one error.',
    brief: 'Fit a LinearRegression on X_train and y_train, predict X_test, and return the RMSE, np.sqrt(mean_squared_error(y_test, pred)), as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\n' + FIT4 + ':\n    # MSE first, then take the square root\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '10.144' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '10.144', name: 'noisy data' },
      { call: 'solution(Xh, yh, Xh, yh)', expect: '0.0', name: 'perfect line gives 0' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '2.015', name: 'straight line on curved data' },
      { call: 'solution(Xh[:3], yh[:3], Xh[3:], yh[3:] + 2)', expect: '2.0', name: 'off by 2 means RMSE 2', hidden: true },
      { call: 'isinstance(solution(Xh, yh, Xh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'Compute the MSE exactly as before, then wrap it in np.sqrt before rounding.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(np.sqrt(mean_squared_error(y_test, pred))), 3)\n',
    walk: 'The data was made with noise of about 10, and the RMSE comes out near 10: the model is about as good as the noise allows. An MSE of 4 is an RMSE of 2, which is the real size of the miss.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-06', title: 'Mean absolute error',
    idea: 'mean_absolute_error(y_true, y_pred) averages the plain absolute differences. Unlike MSE it does not square, so a few huge misses pull it up less. It is also in the units of y.',
    brief: 'Fit a LinearRegression on X_train and y_train, predict X_test, and return mean_absolute_error(y_test, pred) as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '8.09' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '8.09', name: 'noisy data' },
      { call: 'solution(Xh, yh, Xh, yh)', expect: '0.0', name: 'perfect line gives 0' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '1.783', name: 'straight line on curved data' },
      { call: 'solution(Xh[:3], yh[:3], Xh[3:], yh[3:] + 2)', expect: '2.0', name: 'off by 2 means MAE 2', hidden: true },
      { call: 'solution(X_train, y_train, X_test, y_test) < 10.144', expect: 'True', name: 'MAE is below RMSE here', hidden: true }
    ],
    hint: 'Same shape as the last lesson; only the metric function changes.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(mean_absolute_error(y_test, pred)), 3)\n',
    walk: 'MAE answers "how far off am I on average?" in plain units. RMSE is always at least as large as MAE, and the gap grows when a few errors are much bigger than the rest. Use MAE when every unit of error costs the same.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-07', title: 'R squared',
    idea: 'r2_score(y_true, y_pred) is a unit-free score. 1.0 means every prediction is exact. 0.0 means the model is no better than always predicting the mean of y. It can go below 0 when the model is worse than that. model.score(X, y) gives the same number for regressors.',
    brief: 'Fit a LinearRegression on X_train and y_train, predict X_test, and return r2_score(y_test, pred) as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import r2_score\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.988' }, { in: 'solution(Xh, yh, Xh, yh)', out: '1.0' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.988', name: 'noisy data' },
      { call: 'solution(Xh, yh, Xh, yh)', expect: '1.0', name: 'perfect line gives 1' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '0.779', name: 'straight line on curved data' },
      { call: 'solution(Xh, yh, Xh, np.array([5., 5., 5., 9.])) < 1.0', expect: 'True', name: 'wrong targets lower the score', hidden: true },
      { call: 'isinstance(solution(Xh, yh, Xh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'r2_score takes (y_test, pred) just like the other metrics.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import r2_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(r2_score(y_test, pred)), 3)\n',
    walk: 'R squared compares your squared errors with the squared errors of the dumbest model, the mean. 0.988 means the line removes 98.8 percent of that baseline error. On the curved data a straight line only reaches 0.779, a sign that a line is the wrong shape.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-08', title: 'Residuals',
    idea: 'A residual is the true value minus the prediction: residuals = y - model.predict(X). Looking at the residuals shows where the model misses most. np.abs(...).max() finds the single worst miss.',
    brief: 'Fit a LinearRegression on X and y, predict the same X, and compute residuals = y - predictions. Return the largest absolute residual as a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(Xh, yh)', out: '0.0' }, { in: 'solution(X, y)', out: '31.93' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '0.0', name: 'perfect line, no residual' },
      { call: 'solution(X, y)', expect: '31.93', name: 'noisy data' },
      { call: 'solution(X2, y2)', expect: '0.51', name: 'two columns' },
      { call: 'solution(Xq, yq)', expect: '4.42', name: 'curved data', hidden: true },
      { call: 'solution(X, y) >= 0', expect: 'True', name: 'absolute value is never negative', hidden: true }
    ],
    hint: 'Subtract the predictions from y, take np.abs, then .max().',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    residuals = y - model.predict(X)\n    return round(float(np.abs(residuals).max()), 2)\n',
    walk: 'Residuals are the errors row by row. A positive residual means the model predicted too low; negative means too high. The biggest absolute residual is the worst single miss: 31.93 on data with noise 10 is a plausible outlier, while 0.0 means the fit is exact.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-09', title: 'Which feature matters most?',
    idea: 'coef_ has one number per column, in column order, so coef_[i] belongs to names[i]. The biggest absolute coefficient points at the feature with the strongest effect. np.argmax(np.abs(coef_)) gives its position.',
    brief: 'Fit a LinearRegression on X and y. names is a list of column names, one per column of X. Return the name (a string) of the feature whose coefficient has the largest absolute value.',
    fn: 'solution', sig: 'def solution(X, y, names)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, names):\n    # your code here\n    pass\n',
    setup: BASE + 'y2n = -3 * X2[:, 0] + 0.5 * X2[:, 1]\n',
    examples: [{ in: 'solution(X2, y2, ["age", "income"])', out: '"age"' }],
    tests: [
      { call: 'solution(X2, y2, ["age", "income"])', expect: '"age"', name: 'two features' },
      { call: 'solution(X, y, ["a", "b", "c"])', expect: '"b"', name: 'three features' },
      { call: 'solution(X2, y2n, ["age", "income"])', expect: '"age"', name: 'biggest effect is negative' },
      { call: 'solution(X, -y, ["a", "b", "c"])', expect: '"b"', name: 'all slopes negative', hidden: true },
      { call: 'solution(Xh, yh, ["only"])', expect: '"only"', name: 'one feature', hidden: true }
    ],
    hint: 'np.argmax(np.abs(model.coef_)) is an index; use it to pick from names.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, names):\n    model = LinearRegression()\n    model.fit(X, y)\n    i = int(np.argmax(np.abs(model.coef_)))\n    return names[i]\n',
    walk: 'A coefficient of -3 is a stronger effect than +0.5, so compare absolute values, not raw ones. argmax returns the position of the biggest value, and the names list uses the same positions as the columns. This only compares fairly when the columns are on similar scales, which is why scaling comes up later.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-10', title: 'PolynomialFeatures',
    idea: 'PolynomialFeatures(degree=2) from sklearn.preprocessing builds new columns from the old ones: a constant 1, each column, each square, and each pairwise product. .fit_transform(X) returns the wider array.',
    brief: 'Return the shape of PolynomialFeatures(degree=2).fit_transform(X) as a tuple (rows, columns).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(Xh)', out: '(4, 3)' }, { in: 'solution(X2)', out: '(6, 6)' }],
    tests: [
      { call: 'solution(Xh)', expect: '(4, 3)', name: 'one column becomes 1, x, x^2' },
      { call: 'solution(X2)', expect: '(6, 6)', name: 'two columns become 1, a, b, a^2, ab, b^2' },
      { call: 'solution(X)', expect: '(200, 10)', name: 'three columns' },
      { call: 'solution(np.zeros((5, 4)))', expect: '(5, 15)', name: 'four columns', hidden: true },
      { call: 'solution(Xh)[0] == Xh.shape[0]', expect: 'True', name: 'rows never change', hidden: true }
    ],
    hint: 'Make the transformer, call .fit_transform(X), and read .shape from the result.',
    solution: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    return poly.fit_transform(X).shape\n',
    walk: 'The number of rows stays the same; only columns are added. For one column x you get 1, x, x squared, so 3 columns. For two columns a and b you get 1, a, b, a squared, ab, b squared, so 6. Degree 2 on k columns gives 1 + k + k(k+1)/2 columns.',
    complexity: 'O(n k^2)' },

  { topic: 'linreg', id: 'linreg-11', title: 'Polynomial regression in a pipeline',
    idea: 'A straight line cannot follow a curve, but a line through polynomial features can. make_pipeline(PolynomialFeatures(2), LinearRegression()) chains the two steps into one model that you fit, predict and score as usual.',
    brief: 'Build make_pipeline(PolynomialFeatures(2), LinearRegression()). Fit it on X_train and y_train, then return its R squared on X_test and y_test (use .score) as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: CURVES,
    examples: [{ in: 'solution(Xq_train, yq_train, Xq_test, yq_test)', out: '0.948' }],
    tests: [
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '0.948', name: 'curved data (a line only got 0.779)' },
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.988', name: 'linear data still fine' },
      { call: 'solution(Xs[:8], ys[:8], Xs[8:], ys[8:])', expect: '1.0', name: 'exact parabola' },
      { call: 'solution(Xq_train, yq_train, Xq_train, yq_train) > 0.9', expect: 'True', name: 'training score', hidden: true },
      { call: 'isinstance(solution(Xs[:8], ys[:8], Xs[8:], ys[8:]), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'The pipeline object has .fit and .score, exactly like a plain model.',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(PolynomialFeatures(2), LinearRegression())\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'The pipeline first turns x into 1, x, x squared, then fits a line on those. That line is a parabola in the original x, so it follows the curve: R squared jumps from 0.779 to 0.948 on the curved data. On data that really is linear the extra columns do little harm.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-12', title: 'Overfitting: degree 1 vs degree 8',
    idea: 'A higher degree can always fit the training data better, but it can bend to fit the noise. That is overfitting, and it shows up as a worse score on the test set. Compare degrees on test data, never on training data.',
    brief: 'Fit two pipelines, make_pipeline(PolynomialFeatures(d), LinearRegression()), with d = 1 and d = 8, on X_train and y_train. Return the degree whose test R squared (.score on X_test, y_test) is higher, as an int: 1 or 8.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\n' + FIT4 + ':\n    # fit both degrees, score both on the test set, return the winner\n    # your code here\n    pass\n',
    setup: CURVES,
    examples: [{ in: 'solution(Xl_train, yl_train, Xl_test, yl_test)', out: '1' }, { in: 'solution(Xq_train, yq_train, Xq_test, yq_test)', out: '8' }],
    tests: [
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test)', expect: '1', name: 'noisy straight line: degree 8 overfits' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '8', name: 'curved data: a line underfits' },
      { call: 'solution(Xc_train, yc_train, Xc_test, yc_test)', expect: '8', name: 'cubic data', hidden: true },
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test) in (1, 8)', expect: 'True', name: 'answer is one of the two degrees' },
      { call: 'isinstance(solution(Xq_train, yq_train, Xq_test, yq_test), int)', expect: 'True', name: 'returns an int', hidden: true }
    ],
    hint: 'Score each fitted pipeline on the test set and return 1 if the first score is higher, else 8.',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X_train, y_train, X_test, y_test):\n    scores = {}\n    for d in (1, 8):\n        model = make_pipeline(PolynomialFeatures(d), LinearRegression())\n        model.fit(X_train, y_train)\n        scores[d] = model.score(X_test, y_test)\n    return 1 if scores[1] >= scores[8] else 8\n',
    walk: 'On 30 noisy points that follow a straight line, a degree-8 curve wiggles through the noise and its test R squared collapses far below zero, so degree 1 wins. When the true shape is a curve, degree 8 wins because a line cannot bend at all. The test score is the referee: the training score would always favour degree 8.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-13', title: 'Ridge shrinks coefficients',
    idea: 'Ridge(alpha=...) from sklearn.linear_model is linear regression with a penalty on the size of the coefficients. alpha controls the penalty. alpha=0 is plain least squares; a bigger alpha pulls every coefficient towards 0 (shrinkage).',
    brief: 'Fit Ridge(alpha=0) and Ridge(alpha=10) on X and y. For each, compute the sum of the absolute coefficients, np.abs(model.coef_).sum(). Return the two sums as a list [sum_alpha_0, sum_alpha_10], each rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(Xh, yh)', out: '[2.0, 0.67]' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '[2.0, 0.67]', name: 'four points' },
      { call: 'solution(X2, y2)', expect: '[1.95, 1.43]', name: 'two columns' },
      { call: 'solution(X, y)', expect: '[142.86, 136.2]', name: '200 rows, gentle shrinkage' },
      { call: 'solution(X_train, y_train)', expect: '[142.63, 133.83]', name: 'training split', hidden: true },
      { call: 'solution(X, y)[0] > solution(X, y)[1]', expect: 'True', name: 'more alpha means smaller coefficients' }
    ],
    hint: 'Loop over (0, 10), fit Ridge(alpha=a), and collect round(float(np.abs(model.coef_).sum()), 2).',
    solution: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    out = []\n    for a in (0, 10):\n        model = Ridge(alpha=a)\n        model.fit(X, y)\n        out.append(round(float(np.abs(model.coef_).sum()), 2))\n    return out\n',
    walk: 'With alpha=0 Ridge gives the same slopes as LinearRegression (2.0 for the hand data). With alpha=10 the penalty pulls them down: 2.0 becomes 0.67 on four points. With 200 rows the data outweighs the penalty, so the shrinkage is gentle (142.86 to 136.2). Shrinkage trades a little bias for less variance, which helps when the data is small or noisy.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-14', title: 'Lasso sets coefficients to zero',
    idea: 'Lasso(alpha=...) uses a different penalty that can push a coefficient to exactly 0, which drops that feature. Ridge only makes them small. Counting (model.coef_ == 0).sum() tells you how many features Lasso switched off.',
    brief: 'Fit Lasso(alpha=1) on X and y. Return how many coefficients are exactly 0, as an int.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE +
      'X6, y6 = make_regression(n_samples=200, n_features=6, n_informative=2, noise=10, random_state=0)\n' +
      'X8, y8 = make_regression(n_samples=100, n_features=8, n_informative=3, noise=5, random_state=1)\n',
    examples: [{ in: 'solution(X6, y6)', out: '3' }],
    tests: [
      { call: 'solution(X6, y6)', expect: '3', name: '6 features, 2 useful' },
      { call: 'solution(X8, y8)', expect: '5', name: '8 features, 3 useful' },
      { call: 'solution(X, y)', expect: '0', name: 'every feature useful, nothing dropped' },
      { call: 'solution(Xh, yh)', expect: '0', name: 'one strong feature', hidden: true },
      { call: 'isinstance(solution(X6, y6), int)', expect: 'True', name: 'returns an int', hidden: true }
    ],
    hint: 'model.coef_ == 0 is a boolean array; its sum is the count. Wrap the count in int().',
    solution: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1)\n    model.fit(X, y)\n    return int((model.coef_ == 0).sum())\n',
    walk: 'make_regression with n_informative=2 builds y from only 2 of the 6 columns. Lasso finds that out: 3 of the 4 useless columns get exactly 0 and the fourth is tiny. This built-in feature selection is the reason to pick Lasso when you suspect many features do nothing. Ridge would keep all 6 small but nonzero.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-15', title: 'Scale before Ridge or Lasso',
    idea: 'The Ridge and Lasso penalties treat every coefficient the same, but a column measured in thousands gets a tiny coefficient and one measured in fractions gets a huge one. StandardScaler puts all columns on the same scale first. Chain them: make_pipeline(StandardScaler(), Ridge(alpha=1.0)).',
    brief: 'Build make_pipeline(StandardScaler(), Ridge(alpha=1.0)). Fit it on X_train and y_train and return its R squared on X_test and y_test (.score) as a float rounded to 3 decimals.',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.988' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.988', name: 'three features' },
      { call: 'solution(Xw_train, yw_train, Xw_test, yw_test)', expect: '0.912', name: 'ten features on wildly different scales' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '0.779', name: 'curved data, still a line' },
      { call: 'solution(X2[:4], y2[:4], X2[4:], y2[4:])', expect: '-2.206', name: 'tiny data can score below 0', hidden: true },
      { call: 'isinstance(solution(X_train, y_train, X_test, y_test), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'Same pattern as the polynomial pipeline: the scaler is the first step, Ridge is the last.',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'StandardScaler subtracts each column mean and divides by its standard deviation, learned on the training rows only because it sits inside the pipeline. After that, one unit of penalty means the same thing for every column, so alpha is fair. With only four training rows and two features the model can be worse than guessing the mean, which is what a negative R squared says.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-16', title: 'Capstone: pick alpha on a validation split',
    idea: 'You must not pick alpha by looking at the test set. Split the training data again into a fit part and a validation part, score every alpha on the validation part, and only then measure the chosen model once on the test set.',
    brief: 'Split X_train and y_train with train_test_split(X_train, y_train, test_size=0.25, random_state=0) into a fit part and a validation part. For each alpha in alphas, fit make_pipeline(StandardScaler(), Ridge(alpha=alpha)) on the fit part and take its .score on the validation part. Choose the alpha with the highest validation score. Refit that pipeline on all of X_train and y_train, predict X_test, and return the dict {"alpha": chosen alpha, "rmse": test RMSE rounded to 2 decimals}.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test, alphas)',
    starter: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test, alphas):\n    # 1. split the training data again  2. score each alpha on the validation part\n    # 3. refit the best on all of X_train  4. RMSE on the test set\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', out: '{"alpha": 1, "rmse": 42.17}' }],
    tests: [
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', expect: '{"alpha": 1, "rmse": 42.17}', name: '20 noisy features: a middle alpha wins' },
      { call: 'solution(X_train, y_train, X_test, y_test, [1, 10, 100])', expect: '{"alpha": 1, "rmse": 10.25}', name: 'clean data: the smallest alpha wins' },
      { call: 'solution(Xw_train, yw_train, Xw_test, yw_test, [0.1, 1, 10, 100])', expect: '{"alpha": 0.1, "rmse": 23.18}', name: 'mixed scales' },
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [10])', expect: '{"alpha": 10, "rmse": 74.37}', name: 'one candidate only', hidden: true },
      { call: 'sorted(solution(X_train, y_train, X_test, y_test, [1, 10]).keys())', expect: '["alpha", "rmse"]', name: 'dict keys', hidden: true }
    ],
    hint: 'Keep a dict of alpha to validation score, pick max(alphas, key=scores.get), then refit on the full training set before touching X_test.',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test, alphas):\n    X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    scores = {}\n    for a in alphas:\n        model = make_pipeline(StandardScaler(), Ridge(alpha=a))\n        model.fit(X_fit, y_fit)\n        scores[a] = model.score(X_val, y_val)\n    best = max(alphas, key=scores.get)\n    final = make_pipeline(StandardScaler(), Ridge(alpha=best))\n    final.fit(X_train, y_train)\n    pred = final.predict(X_test)\n    rmse = np.sqrt(mean_squared_error(y_test, pred))\n    return {"alpha": best, "rmse": round(float(rmse), 2)}\n',
    walk: 'The validation part plays the role of the test set while you choose alpha, so the real test set stays unseen until the very end. With 20 noisy features and few rows, alpha=1 beats both less and more regularisation; on clean data with 150 rows the smallest alpha wins because shrinkage is not needed. Refitting on all of X_train gives the final model more data than the fit part alone. This is exactly what GridSearchCV automates, with several splits instead of one.',
    complexity: 'O(n * len(alphas))', capstone: true }

  );
})();
