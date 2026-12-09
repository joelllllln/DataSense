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
    idea: 'After fit, the slopes the model learned live in model.coef_. It is a NumPy array with one number per column of X.',
    brief: 'Fit a LinearRegression on X and y. Return model.coef_ as a plain Python list. Round each number to 2 decimals.',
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
    hint: 'Fit the model, then build a list with round(float(c), 2) for each c in model.coef_.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return [round(float(c), 2) for c in model.coef_]\n',
    walk: 'fit finds the best straight line. coef_ holds one slope per column, in the same order as the columns of X. Rounding each value and turning it into a float gives a clean Python list.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-02', title: 'The offset: intercept_',
    idea: 'The model also learns an offset, model.intercept_. It is one number: the prediction when every feature is 0.',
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
    hint: 'model.intercept_ is already one number; wrap it in float() and round(..., 2).',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return round(float(model.intercept_), 2)\n',
    walk: 'A fitted line is prediction = intercept_ + coef_ times x. For y = 2x + 1 the slope is 2 and the intercept is 1. Adding 10 to every y moves only the intercept, not the slope.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-03', title: 'Predict one new row',
    idea: 'predict wants a table of rows, so one row must be wrapped as [row]. The result is an array with one number.',
    brief: 'Fit a LinearRegression on X and y. row is a list with one value per feature. Return the prediction for that row as a float rounded to 2 decimals.',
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
    walk: 'A bare list like [1.0, 2.0, 3.0] looks like three rows of one feature. Wrapping it as [[1.0, 2.0, 3.0]] makes it one row of three features. predict returns an array, so index [0] to get the single number.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-04', title: 'Mean squared error of two arrays',
    idea: 'mean_squared_error(y_true, y_pred) from sklearn.metrics measures how far predictions are from the truth. It squares each miss, then takes the mean.',
    brief: 'y_true and y_pred are arrays of the same length. Return mean_squared_error(y_true, y_pred) as a float rounded to 3 decimals.',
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
    hint: 'The order is mean_squared_error(y_true, y_pred): true values first, predictions second.',
    solution: 'from sklearn.metrics import mean_squared_error\n\ndef solution(y_true, y_pred):\n    return round(float(mean_squared_error(y_true, y_pred)), 3)\n',
    walk: 'Each miss is y_true minus y_pred. Squaring makes every miss positive and makes big misses count more. The mean of the squares is the MSE, so misses of 3 and 1 give (9 + 1) / 2 = 5.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-05', title: 'MSE on the test set',
    idea: 'You judge a model on rows it did not train on. Fit on the train part, predict the test part, then measure the error.',
    brief: 'Fit a LinearRegression on X_train and y_train. Predict X_test. Return mean_squared_error(y_test, predictions) as a float rounded to 3 decimals.',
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
    hint: 'Three steps: fit on the train part, pred = model.predict(X_test), then the metric with y_test first.',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    pred = model.predict(X_test)\n    return round(float(mean_squared_error(y_test, pred)), 3)\n',
    walk: 'The model never sees X_test while fitting, so the test error is an honest score. The data was made with noise of about 10, so an MSE near 100 is as good as it gets. A perfect line gives 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-06', title: 'Root mean squared error',
    idea: 'MSE is in squared units, which is hard to read. np.sqrt(mse) gives the RMSE, which is back in the units of y.',
    brief: 'Fit a LinearRegression on X_train and y_train, then predict X_test. Return np.sqrt of the mean squared error as a float rounded to 3 decimals.',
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
    walk: 'The data has noise of about 10, and the RMSE comes out near 10: the model is as good as the noise allows. An MSE of 4 is an RMSE of 2, which is the real size of the miss.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-07', title: 'Mean absolute error',
    idea: 'mean_absolute_error(y_true, y_pred) takes the mean of the plain absolute misses, with no squaring. Big misses count less than in MSE.',
    brief: 'Fit a LinearRegression on X_train and y_train, then predict X_test. Return mean_absolute_error(y_test, pred) as a float rounded to 3 decimals.',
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
    walk: 'MAE answers "how far off am I on average?" in plain units. RMSE is always at least as large as MAE, and the gap grows when a few misses are much bigger than the rest. Use MAE when every unit of error costs the same.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-08', title: 'R squared',
    idea: 'r2_score(y_true, y_pred) is a score with no units. 1.0 is perfect, and 0.0 means no better than always guessing the mean of y.',
    brief: 'Fit a LinearRegression on X_train and y_train, then predict X_test. Return r2_score(y_test, pred) as a float rounded to 3 decimals.',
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
    walk: 'R squared compares your squared errors with those of the dumbest model, which always guesses the mean. 0.988 means the line removes 98.8 percent of that baseline error. For a regressor, model.score(X_test, y_test) gives this same number.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-09', title: 'Residuals: the miss on each row',
    idea: 'A residual is the true value minus the prediction: y - model.predict(X). There is one residual per row.',
    brief: 'Fit a LinearRegression on X and y, then predict the same X. Return y minus the predictions as a NumPy array of shape (n,).',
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
    hint: 'Fit, then return y - model.predict(X) with no rounding.',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return y - model.predict(X)\n',
    walk: 'Residuals are the misses row by row. A positive residual means the model predicted too low; negative means too high. For a line with an intercept the residuals always add up to 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-10', title: 'The worst miss',
    idea: 'np.abs(residuals).max() is the single worst miss. It tells you how far off the model can be on one row.',
    brief: 'Fit a LinearRegression on X and y and compute the residuals on X. Return the largest absolute residual as a float rounded to 2 decimals.',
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
    hint: 'Take np.abs of the residuals, then .max().',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    residuals = y - model.predict(X)\n    return round(float(np.abs(residuals).max()), 2)\n',
    walk: 'np.abs turns every miss positive, so too high and too low count the same. .max() picks the biggest one. 31.93 on data with noise 10 is one unlucky row; 0.0 means the fit is exact.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-11', title: 'Which feature matters most?',
    idea: 'coef_[i] belongs to column i, so it belongs to names[i]. np.argmax(np.abs(model.coef_)) gives the position of the biggest slope.',
    brief: 'Fit a LinearRegression on X and y. names has one name per column of X. Return the name (a string) of the column whose coefficient has the largest absolute value.',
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
    hint: 'np.argmax(np.abs(model.coef_)) is a position; use it to pick from names.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef solution(X, y, names):\n    model = LinearRegression()\n    model.fit(X, y)\n    i = int(np.argmax(np.abs(model.coef_)))\n    return names[i]\n',
    walk: 'A slope of -3 is a stronger effect than +0.5, so compare absolute values, not raw ones. argmax returns the position of the biggest value, and names uses the same positions as the columns. This is only fair when the columns are on similar scales.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-12', title: 'PolynomialFeatures',
    idea: 'PolynomialFeatures(degree=2) from sklearn.preprocessing adds columns: a 1, each column, each square and each product of two columns. .fit_transform(X) returns the wider array.',
    brief: 'Call PolynomialFeatures(degree=2).fit_transform(X). Return the shape of the result as a tuple (rows, columns).',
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
    walk: 'The number of rows stays the same; only columns are added. One column x becomes 1, x, x squared, so 3 columns. Two columns a and b become 1, a, b, a squared, ab, b squared, so 6.',
    complexity: 'O(n k^2)' },

  { topic: 'linreg', id: 'linreg-13', title: 'Polynomial regression in a pipeline',
    idea: 'make_pipeline(PolynomialFeatures(2), LinearRegression()) is one model that can follow a curve. You fit and score it like any model.',
    brief: 'Build make_pipeline(PolynomialFeatures(2), LinearRegression()). Fit it on X_train and y_train. Return its .score on X_test and y_test as a float rounded to 3 decimals.',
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
    hint: 'The pipeline object has .fit and .score, exactly like a plain model.',
    solution: POLY_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(PolynomialFeatures(2), LinearRegression())\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'The pipeline first turns x into 1, x, x squared, then fits a line on those columns. In the original x that line is a curve, so R squared jumps from 0.779 to 0.948 on the curved data. On data that really is linear the extra columns do little harm.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-14', title: 'Any degree you like',
    idea: 'The degree can be any whole number: PolynomialFeatures(d). A higher degree can bend more.',
    brief: 'Build make_pipeline(PolynomialFeatures(d), LinearRegression()) and fit it on X_train and y_train. Return its .score on X_test and y_test as a float rounded to 3 decimals.',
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
    walk: 'Degree 1 adds no curve, so it scores the same as plain LinearRegression. Degree 8 can score well on curved data, but on 30 noisy points along a line it scores -13.7, far below zero. More bend is not always better.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-15', title: 'Overfitting: degree 1 vs degree 8',
    idea: 'A high degree can bend to fit the noise. That is overfitting, and it shows up as a worse score on the test set.',
    brief: 'Fit the pipeline twice on X_train and y_train, with d = 1 and with d = 8. Score both on X_test and y_test. Return the degree with the higher test score as an int, 1 or 8.',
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
    hint: 'Score each fitted pipeline on the test set and return 1 if the first score is higher, else 8.',
    solution: POLY_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    scores = {}\n    for d in (1, 8):\n        model = make_pipeline(PolynomialFeatures(d), LinearRegression())\n        model.fit(X_train, y_train)\n        scores[d] = model.score(X_test, y_test)\n    return 1 if scores[1] >= scores[8] else 8\n',
    walk: 'On 30 noisy points along a line, a degree-8 curve wiggles through the noise and its test score collapses, so degree 1 wins. When the true shape is a curve, degree 8 wins because a line cannot bend. The test score is the referee; the training score would always favour degree 8.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-16', title: 'Ridge: a penalty on big slopes',
    idea: 'Ridge(alpha=1) from sklearn.linear_model is linear regression with a penalty on big slopes. It has coef_ too, and the slopes come out a bit smaller.',
    brief: 'Fit Ridge(alpha=1) on X and y. Return model.coef_ as a plain Python list, each number rounded to 2 decimals.',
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
    hint: 'Same code as lesson 1, with Ridge(alpha=1) in place of LinearRegression().',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    model = Ridge(alpha=1)\n    model.fit(X, y)\n    return [round(float(c), 2) for c in model.coef_]\n',
    walk: 'Ridge fits the same kind of line but also pays a price for big slopes, so it settles on smaller ones. On four points the slope drops from 2.0 to 1.67. With 200 rows the data outweighs the penalty and the change is tiny.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-17', title: 'alpha controls the shrinkage',
    idea: 'alpha sets how strong the penalty is. alpha=0 is plain least squares; a bigger alpha pulls every slope closer to 0.',
    brief: 'Fit Ridge(alpha=0) and Ridge(alpha=10) on X and y. For each, add up the absolute slopes with np.abs(model.coef_).sum(). Return the two sums as a list [sum_alpha_0, sum_alpha_10], each rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: SPLIT,
    examples: [{ in: 'solution(Xh, yh)', out: '[2.0, 0.67]' }],
    tests: [
      { call: 'solution(Xh, yh)', expect: '[2.0, 0.67]', name: 'four points' },
      { call: 'solution(X2, y2)', expect: '[1.95, 1.43]', name: 'two columns' },
      { call: 'solution(X, y)', expect: '[142.86, 136.2]', name: '200 rows, gentle shrinkage' },
      { call: 'solution(X_train, y_train)', expect: '[142.63, 133.83]', name: 'training split', hidden: true },
      { call: 'solution(X, y)[0] > solution(X, y)[1]', expect: 'True', name: 'more alpha means smaller slopes' }
    ],
    hint: 'Loop over (0, 10), fit Ridge(alpha=a), and collect round(float(np.abs(model.coef_).sum()), 2).',
    solution: 'import numpy as np\nfrom sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    out = []\n    for a in (0, 10):\n        model = Ridge(alpha=a)\n        model.fit(X, y)\n        out.append(round(float(np.abs(model.coef_).sum()), 2))\n    return out\n',
    walk: 'With alpha=0 Ridge gives the same slopes as LinearRegression: 2.0 on the hand data. With alpha=10 the penalty pulls 2.0 down to 0.67. Shrinking slopes a little makes the model steadier when the data is small or noisy.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-18', title: 'Lasso sets slopes to zero',
    idea: 'Lasso(alpha=1) uses a different penalty that can set a slope to exactly 0. That drops the column from the model.',
    brief: 'Fit Lasso(alpha=1) on X and y. Return how many slopes in model.coef_ are exactly 0, as an int.',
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
    hint: 'model.coef_ == 0 is a boolean array; its sum is the count, so wrap it in int().',
    solution: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1)\n    model.fit(X, y)\n    return int((model.coef_ == 0).sum())\n',
    walk: 'make_regression with n_informative=2 builds y from only 2 of the 6 columns. Lasso finds that out and sets 3 of the useless slopes to exactly 0. Ridge would keep all 6 small but never exactly 0.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-19', title: 'Scale before Ridge or Lasso',
    idea: 'The penalty is only fair when all columns use the same scale. Put StandardScaler() before Ridge in a pipeline.',
    brief: 'Build make_pipeline(StandardScaler(), Ridge(alpha=1.0)). Fit it on X_train and y_train. Return its .score on X_test and y_test as a float rounded to 3 decimals.',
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
    hint: 'Same pattern as the polynomial pipeline: the scaler is the first step, Ridge is the last.',
    solution: RIDGE_IMPORTS + 'def solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))\n    model.fit(X_train, y_train)\n    return round(float(model.score(X_test, y_test)), 3)\n',
    walk: 'A column measured in thousands gets a tiny slope and one measured in fractions gets a huge one, so the penalty would treat them unfairly. StandardScaler puts every column on the same scale first. Inside the pipeline it learns its scale from the training rows only.',
    complexity: 'O(n)' },

  { topic: 'linreg', id: 'linreg-20', title: 'Pick alpha on a validation split',
    idea: 'Never pick alpha by looking at the test set. Split the training data again and score each alpha on the held-out part.',
    brief: 'Split X_train and y_train with train_test_split(X_train, y_train, test_size=0.25, random_state=0). For each alpha in alphas, fit make_pipeline(StandardScaler(), Ridge(alpha=alpha)) on the first part and take its .score on the second part. Return the alpha with the highest score.',
    fn: 'solution', sig: 'def solution(X_train, y_train, alphas)',
    starter: 'from sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS + 'def solution(X_train, y_train, alphas):\n    # X_fit, X_val, y_fit, y_val = train_test_split(...)\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(Xn_train, yn_train, [0.1, 1, 10, 100])', out: '1' }],
    tests: [
      { call: 'solution(Xn_train, yn_train, [0.1, 1, 10, 100])', expect: '1', name: '20 noisy features: a middle alpha wins' },
      { call: 'solution(X_train, y_train, [1, 10, 100])', expect: '1', name: 'clean data: the smallest alpha wins' },
      { call: 'solution(Xw_train, yw_train, [0.1, 1, 10, 100])', expect: '0.1', name: 'mixed scales' },
      { call: 'solution(Xn_train, yn_train, [100, 10, 1, 0.1])', expect: '1', name: 'order of alphas does not matter', hidden: true },
      { call: 'solution(Xn_train, yn_train, [10])', expect: '10', name: 'one candidate only', hidden: true }
    ],
    hint: 'Keep a dict of alpha to validation score, then return max(alphas, key=scores.get).',
    solution: 'from sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS + 'def solution(X_train, y_train, alphas):\n    X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    scores = {}\n    for a in alphas:\n        model = make_pipeline(StandardScaler(), Ridge(alpha=a))\n        model.fit(X_fit, y_fit)\n        scores[a] = model.score(X_val, y_val)\n    return max(alphas, key=scores.get)\n',
    walk: 'The validation part plays the role of the test set while you choose alpha, so the real test set stays unseen. With 20 noisy features and few rows, alpha=1 beats both less and more shrinkage. On clean data the smallest alpha wins because shrinkage is not needed.',
    complexity: 'O(n * len(alphas))', capstone: true },

  { topic: 'linreg', id: 'linreg-21', title: 'Capstone: refit the winner and report RMSE',
    idea: 'Once alpha is chosen, refit on all of X_train. Only then measure the model once on the test set.',
    brief: 'Pick the best alpha exactly as in the last lesson. Refit make_pipeline(StandardScaler(), Ridge(alpha=best)) on all of X_train and y_train and predict X_test. Return the dict {"alpha": best, "rmse": test RMSE rounded to 2 decimals}.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test, alphas)',
    starter: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS.replace('\n\n', '\nfrom sklearn.metrics import mean_squared_error\n\n') + 'def solution(X_train, y_train, X_test, y_test, alphas):\n    # 1. pick the best alpha on a validation split  2. refit on all of X_train\n    # 3. RMSE on the test set\n    # your code here\n    pass\n',
    setup: WIDE,
    examples: [{ in: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', out: '{"alpha": 1, "rmse": 42.17}' }],
    tests: [
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [0.1, 1, 10, 100])', expect: '{"alpha": 1, "rmse": 42.17}', name: '20 noisy features: a middle alpha wins' },
      { call: 'solution(X_train, y_train, X_test, y_test, [1, 10, 100])', expect: '{"alpha": 1, "rmse": 10.25}', name: 'clean data: the smallest alpha wins' },
      { call: 'solution(Xw_train, yw_train, Xw_test, yw_test, [0.1, 1, 10, 100])', expect: '{"alpha": 0.1, "rmse": 23.18}', name: 'mixed scales' },
      { call: 'solution(Xn_train, yn_train, Xn_test, yn_test, [10])', expect: '{"alpha": 10, "rmse": 74.37}', name: 'one candidate only', hidden: true },
      { call: 'sorted(solution(X_train, y_train, X_test, y_test, [1, 10]).keys())', expect: '["alpha", "rmse"]', name: 'dict keys', hidden: true }
    ],
    hint: 'Reuse the last lesson to get best, then build a fresh pipeline with that alpha and fit it on X_train before touching X_test.',
    solution: 'import numpy as np\nfrom sklearn.model_selection import train_test_split\n' + RIDGE_IMPORTS.replace('\n\n', '\nfrom sklearn.metrics import mean_squared_error\n\n') + 'def solution(X_train, y_train, X_test, y_test, alphas):\n    X_fit, X_val, y_fit, y_val = train_test_split(X_train, y_train, test_size=0.25, random_state=0)\n    scores = {}\n    for a in alphas:\n        model = make_pipeline(StandardScaler(), Ridge(alpha=a))\n        model.fit(X_fit, y_fit)\n        scores[a] = model.score(X_val, y_val)\n    best = max(alphas, key=scores.get)\n    final = make_pipeline(StandardScaler(), Ridge(alpha=best))\n    final.fit(X_train, y_train)\n    pred = final.predict(X_test)\n    rmse = np.sqrt(mean_squared_error(y_test, pred))\n    return {"alpha": best, "rmse": round(float(rmse), 2)}\n',
    walk: 'Refitting on all of X_train gives the final model more data than the fit part alone. The test set is touched exactly once, at the very end, so the RMSE is honest. GridSearchCV automates this, with several splits instead of one.',
    complexity: 'O(n * len(alphas))', capstone: true }

  );
})();
