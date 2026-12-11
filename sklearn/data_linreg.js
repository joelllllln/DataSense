/* scikit-learn Trainer - topic "linreg": Linear regression (21 small lessons). */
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
  var FIT4D = 'def solution(X_train, y_train, X_test, y_test, d)';
  var POLY_IMPORTS = 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\n';
  var RIDGE_IMPORTS = 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\n';

  window.LESSONS.push(

  { topic: 'linreg', id: 'linreg-01', title: 'The learned slopes: coef_',
    idea: 'After fit, model.coef_ holds the learned slopes: one number per column of X.',
    brief: 'Fit LinearRegression on X, y. Return model.coef_ as a list of floats, each rounded to 2.',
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
    hint: '[round(float(c), 2) for c in model.coef_]',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return [round(float(c), 2) for c in model.coef_]\n',
    walk: 'fit finds the best straight line. coef_ has one slope per column, in the same order as the columns of X.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-02', title: 'The offset: intercept_',
    idea: 'model.intercept_ is the offset: the prediction when every feature is 0. It is one number.',
    brief: 'Fit LinearRegression on X, y. Return model.intercept_, rounded to 2 (float).',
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
    hint: 'round(float(model.intercept_), 2)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.intercept_), 2)\n',
    walk: 'A line is intercept_ + coef_ * x. For y = 2x + 1 the intercept is 1. Adding 10 to every y moves only the intercept.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-03', title: 'Predict one new row',
    idea: 'predict wants a table of rows, so wrap one row as [row]. You get back an array with one number.',
    brief: 'Fit LinearRegression on X, y. row is a list with one value per feature. Return its prediction, rounded to 2 (float).',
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
    hint: 'model.predict([row])[0]',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, row):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.predict([row])[0]), 2)\n',
    walk: '[row] makes a table with one row. predict returns an array, so take [0] to get the number.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-04', title: 'Mean squared error',
    idea: 'mean_squared_error(y_true, y_pred) squares each miss, then takes the mean.',
    brief: 'Return mean_squared_error(y_true, y_pred), rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import mean_squared_error\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(np.array([1., 2., 3.]), np.array([2., 3., 4.]))', out: '1.0' }],
    tests: [
      { call: 'solution(np.array([1., 2., 3.]), np.array([2., 3., 4.]))', expect: '1.0', name: 'off by 1 everywhere' },
      { call: 'solution(np.array([1., 2., 3.]), np.array([1., 2., 3.]))', expect: '0.0', name: 'perfect predictions' },
      { call: 'solution(np.array([0., 0.]), np.array([3., 1.]))', expect: '5.0', name: '(9 + 1) / 2' },
      { call: 'solution(yh, yh + 2)', expect: '4.0', name: 'off by 2 means 4' },
      { call: 'solution(np.array([5.]), np.array([2.]))', expect: '9.0', name: 'one value, off by 3', hidden: true },
      { call: 'isinstance(solution(yh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'True values first: mean_squared_error(y_true, y_pred)',
    solution: 'from sklearn.metrics import mean_squared_error\n\ndef solution(y_true, y_pred):\n    return round(float(mean_squared_error(y_true, y_pred)), 3)\n',
    walk: 'Squaring makes every miss positive and makes big misses count more. Misses of 3 and 1 give (9 + 1) / 2 = 5.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-05', title: 'MSE on the test set',
    idea: 'Judge a model on rows it did not train on: fit on train, predict test, then measure.',
    brief: 'Fit LinearRegression on train. Predict X_test. Return the MSE against y_test, rounded to 3 (float).',
    fn: 'solution', sig: FIT4,
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\n' + FIT4 + ':\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '102.893' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '102.893', name: 'noisy data' },
      { call: 'solution(Xh, yh, Xh, yh)', expect: '0.0', name: 'perfect line gives 0' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '4.062', name: 'straight line on curved data' },
      { call: 'solution(Xh[:3], yh[:3], Xh[3:], yh[3:] + 2)', expect: '4.0', name: 'off by 2 means 4', hidden: true },
      { call: 'isinstance(solution(Xh, yh, Xh, yh), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'pred = model.predict(X_test), then mean_squared_error(y_test, pred)',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(mean_squared_error(y_test, pred)), 3)\n',
    walk: 'The model never saw X_test while fitting, so the test error is an honest score.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-06', title: 'Root mean squared error',
    idea: 'MSE is in squared units. np.sqrt(mse) gives the RMSE, back in the units of y.',
    brief: 'Fit on train, predict X_test. Return the square root of the test MSE, rounded to 3 (float).',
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
    hint: 'np.sqrt(mean_squared_error(y_test, pred))',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(np.sqrt(mean_squared_error(y_test, pred))), 3)\n',
    walk: 'An MSE of 4 is an RMSE of 2, which is the real size of a typical miss.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-07', title: 'Mean absolute error',
    idea: 'mean_absolute_error(y_true, y_pred) is the mean of the plain misses, with no squaring.',
    brief: 'Fit on train, predict X_test. Return mean_absolute_error(y_test, pred), rounded to 3 (float).',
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
    hint: 'Same as the last lesson; only the metric changes.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(mean_absolute_error(y_test, pred)), 3)\n',
    walk: 'MAE is how far off you are on average, in plain units. It is never above RMSE, because big misses count less.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-08', title: 'R squared',
    idea: 'r2_score(y_true, y_pred) has no units. 1.0 is perfect. 0.0 is no better than guessing the mean.',
    brief: 'Fit on train, predict X_test. Return r2_score(y_test, pred), rounded to 3 (float).',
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
    hint: 'r2_score(y_test, pred)',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import r2_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(r2_score(y_test, pred)), 3)\n',
    walk: 'R squared compares your errors with always guessing the mean. For a regressor, model.score gives the same number.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-09', title: 'Residuals: the miss on each row',
    idea: 'A residual is the true value minus the prediction: y - model.predict(X). There is one per row.',
    brief: 'Fit LinearRegression on X, y. Return y minus the predictions on X, as an array of shape (n,).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X2, y2).round(2)', out: 'np.array([-0.51, 0.48, 0.11, 0.06, 0.21, -0.34])' }],
    tests: [
      { call: 'solution(X2, y2).round(2)', expect: 'np.array([-0.51, 0.48, 0.11, 0.06, 0.21, -0.34])', name: 'two columns' },
      { call: 'solution(Xh, yh).round(2)', expect: 'np.zeros(4)', name: 'perfect line, every residual is 0' },
      { call: 'solution(X, y).shape', expect: '(200,)', name: 'one residual per row' },
      { call: 'round(float(solution(X, y).sum()), 6)', expect: '0.0', name: 'residuals add up to 0' },
      { call: 'solution(Xh, yh + 10).round(2)', expect: 'np.zeros(4)', name: 'shifted target, still exact', hidden: true },
      { call: 'solution(X2, y2)[0] < 0', expect: 'True', name: 'first row was predicted too high', hidden: true }
    ],
    hint: 'return y - model.predict(X)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return y - model.predict(X)\n',
    walk: 'Positive means the model guessed too low; negative means too high. With an intercept, the residuals add up to 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-10', title: 'The worst miss',
    idea: 'np.abs(residuals).max() is the single worst miss on any row.',
    brief: 'Fit LinearRegression on X, y. Return the largest absolute residual on X, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # residuals = y - model.predict(X)\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(Xh, yh)', out: '0.0' }, { in: 'solution(X, y)', out: '31.93' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '0.0', name: 'perfect line, no residual' },
      { call: 'solution(X, y)', expect: '31.93', name: 'noisy data' },
      { call: 'solution(X2, y2)', expect: '0.51', name: 'two columns' },
      { call: 'solution(Xq, yq)', expect: '4.42', name: 'curved data', hidden: true },
      { call: 'solution(X, y) >= 0', expect: 'True', name: 'absolute value is never negative', hidden: true }
    ],
    hint: 'np.abs(residuals).max()',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    residuals = y - model.predict(X)\n    return round(float(np.abs(residuals).max()), 2)\n',
    walk: 'np.abs makes too high and too low count the same. .max() then picks the biggest miss.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-11', title: 'Which feature matters most?',
    idea: 'coef_[i] belongs to column i. np.argmax(np.abs(model.coef_)) finds the position of the biggest slope.',
    brief: 'Fit LinearRegression on X, y. names has one name per column. Return the name (str) with the largest absolute slope.',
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
    hint: 'names[int(np.argmax(np.abs(model.coef_)))]',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, names):\n    model = LinearRegression()\n    model.fit(X, y)\n    i = int(np.argmax(np.abs(model.coef_)))\n    return names[i]\n',
    walk: 'A slope of -3 is stronger than +0.5, so compare absolute values. This is only fair when the columns share a scale.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-12', title: 'PolynomialFeatures',
    idea: 'PolynomialFeatures(degree=2).fit_transform(X) adds columns: a 1, the squares, and the products of pairs.',
    brief: 'Return the shape of PolynomialFeatures(degree=2).fit_transform(X) as a tuple (rows, cols).',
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
    hint: 'poly.fit_transform(X).shape',
    solution: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    return poly.fit_transform(X).shape\n',
    walk: 'Rows stay the same; only columns are added. One column x becomes 1, x, x squared: 3 columns.',
    complexity: 'O(n k^2)' },

  { topic: 'linreg', id: 'linreg-13', title: 'Polynomial regression in a pipeline',
    idea: 'make_pipeline(PolynomialFeatures(2), LinearRegression()) is one model that can follow a curve.',
    brief: 'Fit make_pipeline(PolynomialFeatures(2), LinearRegression()) on train. Return its test .score, rounded to 3 (float).',
    fn: 'solution', sig: FIT4,
    starter: POLY_IMPORTS + FIT4 + ':\n    # your code here\n    pass\n',
    setup: CURVES,
    examples: [{ in: 'solution(Xq_train, yq_train, Xq_test, yq_test)', out: '0.948' }],
    tests: [
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '0.948', name: 'curved data (a line only got 0.779)' },
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.988', name: 'linear data still fine' },
      { call: 'solution(Xs[:8], ys[:8], Xs[8:], ys[8:])', expect: '1.0', name: 'exact parabola' },
      { call: 'solution(Xq_train, yq_train, Xq_train, yq_train) > 0.9', expect: 'True', name: 'training score', hidden: true },
      { call: 'isinstance(solution(Xs[:8], ys[:8], Xs[8:], ys[8:]), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'model.fit(X_train, y_train), then model.score(X_test, y_test)',
    solution: POLY_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(PolynomialFeatures(2), LinearRegression())\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'The line is fitted on 1, x, x squared, so in plain x it is a curve. On curved data the score jumps.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-14', title: 'Any degree you like',
    idea: 'PolynomialFeatures(d) takes any whole number d. A higher degree can bend more.',
    brief: 'Fit make_pipeline(PolynomialFeatures(d), LinearRegression()) on train. Return its test .score, rounded to 3 (float).',
    fn: 'solution', sig: FIT4D,
    starter: POLY_IMPORTS + FIT4D + ':\n    # your code here\n    pass\n',
    setup: CURVES,
    examples: [{ in: 'solution(Xq_train, yq_train, Xq_test, yq_test, 2)', out: '0.948' }, { in: 'solution(Xq_train, yq_train, Xq_test, yq_test, 1)', out: '0.779' }],
    tests: [
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test, 2)', expect: '0.948', name: 'degree 2 on curved data' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test, 1)', expect: '0.779', name: 'degree 1 is a plain line' },
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test, 8)', expect: '-13.724', name: 'degree 8 on 30 noisy points' },
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test, 1)', expect: '0.497', name: 'degree 1 on the same points' },
      { call: 'solution(Xc_train, yc_train, Xc_test, yc_test, 8)', expect: '0.972', name: 'degree 8 on cubic data', hidden: true },
      { call: 'solution(Xs[:8], ys[:8], Xs[8:], ys[8:], 2)', expect: '1.0', name: 'exact parabola', hidden: true }
    ],
    hint: 'Pass d where the last lesson had 2.',
    solution: POLY_IMPORTS + 'def solution(X_train, y_train, X_test, y_test, d):\n    model = make_pipeline(PolynomialFeatures(d), LinearRegression())\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'Degree 1 is a plain line. On a few noisy points, degree 8 can score far below 0. More bend is not always better.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-15', title: 'Overfitting: degree 1 vs degree 8',
    idea: 'A high degree can bend to fit the noise. That is overfitting: the test score gets worse.',
    brief: 'Fit the pipeline with d = 1 and with d = 8 on train. Return the degree with the higher test score (int, 1 or 8).',
    fn: 'solution', sig: FIT4,
    starter: POLY_IMPORTS + FIT4 + ':\n    # fit both degrees, score both on the test set, return the winner\n    # your code here\n    pass\n',
    setup: CURVES,
    examples: [{ in: 'solution(Xl_train, yl_train, Xl_test, yl_test)', out: '1' }, { in: 'solution(Xq_train, yq_train, Xq_test, yq_test)', out: '8' }],
    tests: [
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test)', expect: '1', name: 'noisy straight line: degree 8 overfits' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '8', name: 'curved data: a line underfits' },
      { call: 'solution(Xc_train, yc_train, Xc_test, yc_test)', expect: '8', name: 'cubic data', hidden: true },
      { call: 'solution(Xl_train, yl_train, Xl_test, yl_test) in (1, 8)', expect: 'True', name: 'answer is one of the two degrees' },
      { call: 'isinstance(solution(Xq_train, yq_train, Xq_test, yq_test), int)', expect: 'True', name: 'returns an int', hidden: true }
    ],
    hint: 'return 1 if score_1 >= score_8 else 8',
    solution: POLY_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    scores = {}\n    for d in (1, 8):\n        model = make_pipeline(PolynomialFeatures(d), LinearRegression())\n        model.fit(X_train, y_train)\n        scores[d] = model.score(X_test, y_test)\n    return 1 if scores[1] >= scores[8] else 8\n',
    walk: 'The test score is the judge. The training score would always pick degree 8, because more bend fits the noise.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-16', title: 'Ridge: a penalty on big slopes',
    idea: 'Ridge(alpha=1) is linear regression with a penalty on big slopes. Its coef_ come out smaller.',
    brief: 'Fit Ridge(alpha=1) on X, y. Return model.coef_ as a list of floats, each rounded to 2.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(Xh, yh)', out: '[1.67]' }, { in: 'solution(X, y)', out: '[25.06, 60.02, 57.09]' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '[1.67]', name: 'four points: 2.0 shrinks to 1.67' },
      { call: 'solution(X2, y2)', expect: '[1.38, 0.49]', name: 'two columns' },
      { call: 'solution(X, y)', expect: '[25.06, 60.02, 57.09]', name: '200 rows: gentle shrinkage' },
      { call: 'solution(X, y)[0] < 25.2', expect: 'True', name: 'smaller than LinearRegression (25.2)' },
      { call: 'solution(X, -y)', expect: '[-25.06, -60.02, -57.09]', name: 'negative slopes', hidden: true },
      { call: 'isinstance(solution(Xh, yh), list)', expect: 'True', name: 'returns a list', hidden: true }
    ],
    hint: 'Lesson 1 again, with Ridge(alpha=1) in place of LinearRegression().',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    model = Ridge(alpha=1)\n    model.fit(X, y)\n    return [round(float(c), 2) for c in model.coef_]\n',
    walk: 'Ridge pays a price for big slopes, so it picks smaller ones. With many rows the data wins and the change is tiny.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-17', title: 'alpha sets the penalty strength',
    idea: 'alpha sets how strong the penalty is. alpha=0 is plain linear regression. A bigger alpha gives smaller slopes.',
    brief: 'Fit Ridge(alpha=alpha) on X, y. Return the total slope size np.abs(model.coef_).sum(), rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, alpha)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y, alpha):\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(Xh, yh, 0)', out: '2.0' }, { in: 'solution(Xh, yh, 10)', out: '0.67' }],
    tests: [
      { call: 'solution(Xh, yh, 0)', expect: '2.0', name: 'alpha 0 is plain least squares' },
      { call: 'solution(Xh, yh, 10)', expect: '0.67', name: 'alpha 10 shrinks 2.0 a lot' },
      { call: 'solution(X2, y2, 0)', expect: '1.95', name: 'two columns, alpha 0' },
      { call: 'solution(X2, y2, 10)', expect: '1.43', name: 'two columns, alpha 10' },
      { call: 'solution(X, y, 10)', expect: '136.2', name: '200 rows, gentle shrinkage' },
      { call: 'solution(X, y, 0) > solution(X, y, 10)', expect: 'True', name: 'more alpha means smaller slopes', hidden: true },
      { call: 'solution(X_train, y_train, 10)', expect: '133.83', name: 'training split', hidden: true }
    ],
    hint: 'round(float(np.abs(model.coef_).sum()), 2)',
    solution: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y, alpha):\n    model = Ridge(alpha=alpha)\n    model.fit(X, y)\n    return round(float(np.abs(model.coef_).sum()), 2)\n',
    walk: 'alpha=0 gives the same slopes as LinearRegression. A bigger alpha pulls every slope closer to 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-18', title: 'Lasso sets slopes to zero',
    idea: 'Lasso(alpha=1) uses a penalty that can set a slope to exactly 0. That drops the column.',
    brief: 'Fit Lasso(alpha=1) on X, y. Return how many slopes in model.coef_ are exactly 0 (int).',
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
    hint: 'int((model.coef_ == 0).sum())',
    solution: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1)\n    model.fit(X, y)\n    return int((model.coef_ == 0).sum())\n',
    walk: 'When y is built from only a few columns, Lasso sets the useless slopes to 0. Ridge keeps them small but never 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-19', title: 'Scale before Ridge or Lasso',
    idea: 'The penalty is only fair when columns share a scale. Put StandardScaler() before Ridge in a pipeline.',
    brief: 'Fit make_pipeline(StandardScaler(), Ridge(alpha=1.0)) on train. Return its test .score, rounded to 3 (float).',
    fn: 'solution', sig: FIT4,
    starter: RIDGE_IMPORTS + FIT4 + ':\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.988' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.988', name: 'three features' },
      { call: 'solution(Xw_train, yw_train, Xw_test, yw_test)', expect: '0.912', name: 'ten features on very different scales' },
      { call: 'solution(Xq_train, yq_train, Xq_test, yq_test)', expect: '0.779', name: 'curved data, still a line' },
      { call: 'solution(X2[:4], y2[:4], X2[4:], y2[4:])', expect: '-2.206', name: 'tiny data can score below 0', hidden: true },
      { call: 'isinstance(solution(X_train, y_train, X_test, y_test), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'Like the polynomial pipeline: the scaler first, Ridge last.',
    solution: RIDGE_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'Unscaled, a column in thousands gets a tiny slope that the penalty barely touches. Scaling first makes it fair.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-20', title: 'Pick alpha on a validation split',
    idea: 'Never pick alpha with the test set. Split the training data again and score each alpha on the held-out part.',
    brief: 'For each a in alphas, fit make_pipeline(StandardScaler(), Ridge(alpha=a)) on the fit part (see starter). Return the a with the best validation score.',
    fn: 'solution', sig: 'def solution(X_train, y_train, alphas)',
    starter: 'from sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS + 'def solution(X_train, y_train, alphas):\n    # X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(Xn_train, yn_train, [0.1, 1, 10, 100])', out: '1' }],
    tests: [
      { call: 'solution(Xn_train, yn_train, [0.1, 1, 10, 100])', expect: '1', name: '20 noisy features: a middle alpha wins' },
      { call: 'solution(X_train, y_train, [1, 10, 100])', expect: '1', name: 'clean data: the smallest alpha wins' },
      { call: 'solution(Xw_train, yw_train, [0.1, 1, 10, 100])', expect: '0.1', name: 'mixed scales' },
      { call: 'solution(Xn_train, yn_train, [100, 10, 1, 0.1])', expect: '1', name: 'order of alphas does not matter', hidden: true },
      { call: 'solution(Xn_train, yn_train, [10])', expect: '10', name: 'one candidate only', hidden: true }
    ],
    hint: 'scores[a] = model.score(X_val, y_val), then max(alphas, key=scores.get)',
    solution: 'from sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS + 'def solution(X_train, y_train, alphas):\n    X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    scores = {}\n    for a in alphas:\n        model = make_pipeline(StandardScaler(), Ridge(alpha=a))\n        model.fit(X_fit, y_fit)\n        scores[a] = model.score(X_val, y_val)\n    return max(alphas, key=scores.get)\n',
    walk: 'The validation part stands in for the test set while you choose, so the real test set stays unseen.',
    complexity: 'O(n * len(alphas))', capstone: true },

  { topic: 'linreg', id: 'linreg-21', title: 'Capstone: refit the winner, report RMSE',
    idea: 'Once alpha is chosen, refit on all of X_train. Only then measure on the test set, once.',
    brief: 'Pick the best alpha as in the last lesson. Refit the pipeline with it on all of train. Return the test RMSE, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test, alphas)',
    starter: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS.replace('\n\n', '\nfrom sklearn.metrics import mean_squared_error\n\n') + 'def solution(X_train, y_train, X_test, y_test, alphas):\n    # 1. pick the best alpha on a validation split  2. refit on all of X_train\n    # 3. RMSE on the test set\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', out: '42.17' }],
    tests: [
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', expect: '42.17', name: '20 noisy features: a middle alpha wins' },
      { call: 'solution(X_train, y_train, X_test, y_test, [1, 10, 100])', expect: '10.25', name: 'clean data: the smallest alpha wins' },
      { call: 'solution(Xw_train, yw_train, Xw_test, yw_test, [0.1, 1, 10, 100])', expect: '23.18', name: 'mixed scales' },
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [10])', expect: '74.37', name: 'one candidate only', hidden: true },
      { call: 'isinstance(solution(X_train, y_train, X_test, y_test, [1, 10]), float)', expect: 'True', name: 'returns a float', hidden: true }
    ],
    hint: 'final.fit(X_train, y_train), then np.sqrt(mean_squared_error(y_test, pred))',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS.replace('\n\n', '\nfrom sklearn.metrics import mean_squared_error\n\n') + 'def solution(X_train, y_train, X_test, y_test, alphas):\n    X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    scores = {}\n    for a in alphas:\n        model = make_pipeline(StandardScaler(), Ridge(alpha=a))\n        model.fit(X_fit, y_fit)\n        scores[a] = model.score(X_val, y_val)\n    best = max(alphas, key=scores.get)\n    final = make_pipeline(StandardScaler(), Ridge(alpha=best))\n    final.fit(X_train, y_train)\n    pred = final.predict(X_test)\n    return round(float(np.sqrt(mean_squared_error(y_test, pred))), 2)\n',
    walk: 'Refitting on all of X_train gives the final model more data. The test set is used once, at the end, so the score is honest.',
    complexity: 'O(n * len(alphas))', capstone: true }

  );
})();
