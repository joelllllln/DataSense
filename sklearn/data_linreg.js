/* scikit-learn Trainer - topic "linreg": Linear regression (21 lessons, one small library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Ready-made data, built before the learner's code runs (np, pd and sklearn are pre-imported).
  // X, y lie on the line y = 2x + 1. MODEL is fitted on them; preds = MODEL.predict(X_test).
  // On y_test, preds: MSE 4, RMSE 2, MAE 1, R2 0.8. X3, y3: y = x0 + 2*x1 + 3*x2 + 4.
  // Xc, yc lie on the curve y = x^2 + 1. X2, X5 (make_regression) are for hidden tests.
  var DATA = [
    'from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet',
    'from sklearn.preprocessing import PolynomialFeatures',
    'from sklearn.pipeline import make_pipeline, Pipeline',
    'from sklearn.metrics import mean_squared_error, root_mean_squared_error, mean_absolute_error, r2_score',
    'from sklearn.datasets import make_regression',
    'from sklearn.model_selection import train_test_split',
    'X = np.array([[0], [1], [2], [3], [4]])',
    'y = np.array([1, 3, 5, 7, 9])',
    'X_new = np.array([[5], [10]])',
    'X_train, y_train = X, y',
    'X_test = np.array([[4], [6], [8], [8]])',
    'y_test = np.array([9, 13, 17, 21])',
    'MODEL = LinearRegression().fit(X, y)',
    'preds = MODEL.predict(X_test)',
    'X3 = np.array([[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 1], [2, 1, 0], [0, 2, 3]])',
    'y3 = np.array([5, 6, 7, 10, 8, 17])',
    'Xc = np.array([[0], [1], [2], [3]])',
    'yc = np.array([1, 2, 5, 10])',
    'Xc_test = np.array([[4], [5], [6]])',
    'yc_test = np.array([16, 26, 36])',
    'X2, y2 = make_regression(n_samples=60, n_features=3, noise=10, random_state=0)',
    'X2_train, X2_test, y2_train, y2_test = train_test_split(X2, y2, test_size=0.25, random_state=0)',
    'MODEL2 = LinearRegression().fit(X2_train, y2_train)',
    'preds2 = MODEL2.predict(X2_test)',
    'X5, y5 = make_regression(n_samples=60, n_features=5, n_informative=2, noise=5, random_state=0)',
    ''
  ].join('\n');

  var LR = 'from sklearn.linear_model import LinearRegression\n\n';

  window.LESSONS.push(

  { topic: 'linreg', id: 'linreg-01', title: 'LinearRegression: make and fit',
    idea: 'LinearRegression fits a straight line. Make it with LinearRegression(), then fit it.',
    brief: 'Make a LinearRegression called model and fit it on X and y. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LR + 'def solution(X, y):\n    # make a LinearRegression called model\n    # fit it on X and y\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'LinearRegression()' }],
    tests: [
      { call: 'solution(X, y)', expect: 'LinearRegression()' },
      { call: 'solution(X, y).predict(X_new)', expect: '[11.0, 21.0]', name: 'it is fitted' },
      { call: 'solution(X3, y3).coef_', expect: '[1.0, 2.0, 3.0]', name: 'three features', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'LinearRegression().fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = LinearRegression(), then model.fit(X, y)',
    solution: LR + 'def solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model\n',
    walk: 'LinearRegression() makes an empty model. fit(X, y) finds the line and keeps it in model.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-02', title: 'coef_: one slope per feature',
    idea: 'After fit, model.coef_ holds the slopes: one number for each column of X.',
    brief: 'The model is made and fitted. Save its slopes (coef_) in a variable called slopes. Return slopes.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LR + 'def solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    # slopes = ...\n    return slopes\n',
    setup: DATA,
    examples: [{ in: 'solution(X3, y3)', out: '[1.0, 2.0, 3.0]' }],
    tests: [
      { call: 'solution(X3, y3)', expect: '[1.0, 2.0, 3.0]' },
      { call: 'solution(X, y)', expect: '[2.0]', name: 'one feature' },
      { call: 'solution(X2, y2)', expect: 'LinearRegression().fit(X2, y2).coef_', name: 'other data', hidden: true },
      { call: 'len(solution(X5, y5))', expect: '5', name: 'one slope per column', hidden: true }
    ],
    hint: 'slopes = model.coef_',
    solution: LR + 'def solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    slopes = model.coef_\n    return slopes\n',
    walk: 'X3 has three columns, so coef_ has three slopes, in the same order as the columns.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-03', title: 'intercept_: the start value',
    idea: 'model.intercept_ is the guess when every feature is 0. It is one number.',
    brief: 'The model is made and fitted. Save its intercept_ in a variable called intercept. Return intercept.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LR + 'def solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    # intercept = ...\n    return intercept\n',
    setup: DATA,
    examples: [{ in: 'solution(X3, y3)', out: '4.0' }],
    tests: [
      { call: 'solution(X3, y3)', expect: '4.0' },
      { call: 'solution(X, y)', expect: '1.0', name: 'y = 2x + 1' },
      { call: 'solution(X, y + 10)', expect: '11.0', name: 'y moved up by 10', hidden: true },
      { call: 'solution(X2, y2)', expect: 'LinearRegression().fit(X2, y2).intercept_', name: 'other data', hidden: true }
    ],
    hint: 'intercept = model.intercept_',
    solution: LR + 'def solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    intercept = model.intercept_\n    return intercept\n',
    walk: 'The line is intercept_ + coef_ * x. For y = 2x + 1 the intercept is 1.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-04', title: 'predict new rows',
    idea: 'model.predict(X_new) uses the learned line to guess y for each new row.',
    brief: 'The model is made and fitted. Predict X_new and save it in a variable called preds. Return preds.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: LR + 'def solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    # preds = ...\n    return preds\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, X_new)', out: '[11.0, 21.0]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '[11.0, 21.0]' },
      { call: 'solution(X, y, X_test)', expect: '[9.0, 13.0, 17.0, 17.0]', name: 'four rows' },
      { call: 'solution(X2_train, y2_train, X2_test)', expect: 'preds2', name: 'other data', hidden: true },
      { call: 'len(solution(X2, y2, X2))', expect: '60', name: 'one guess per row', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: LR + 'def solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'predict uses the slope and intercept that fit found. You get one number per row.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-05', title: 'mean_squared_error',
    idea: 'mean_squared_error(y_test, preds) is the mean of the squared misses. Lower is better.',
    brief: 'Work out the mean squared error of preds against y_test. Save it in a variable called mse. Return mse.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import mean_squared_error\n\ndef solution(y_test, preds):\n    # mse = ...\n    return mse\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '4.0' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '4.0' },
      { call: 'solution(y_test, y_test)', expect: '0.0', name: 'perfect guesses' },
      { call: 'solution([1, 2], [3, 4])', expect: '4.0', name: 'every miss is 2' },
      { call: 'solution(y2_test, preds2)', expect: 'mean_squared_error(y2_test, preds2)', name: 'other data', hidden: true }
    ],
    hint: 'mse = mean_squared_error(y_test, preds)',
    solution: 'from sklearn.metrics import mean_squared_error\n\ndef solution(y_test, preds):\n    mse = mean_squared_error(y_test, preds)\n    return mse\n',
    walk: 'The misses are 0, 0, 0 and 4. Squared they are 0, 0, 0 and 16. Their mean is 4.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-06', title: 'root_mean_squared_error',
    idea: 'root_mean_squared_error is the square root of the MSE. It is in the same units as y.',
    brief: 'Work out the RMSE of preds against y_test. Save it in a variable called rmse. Return rmse.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import root_mean_squared_error\n\ndef solution(y_test, preds):\n    # rmse = ...\n    return rmse\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '2.0' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '2.0' },
      { call: 'solution(y_test, y_test)', expect: '0.0', name: 'perfect guesses' },
      { call: 'solution([1, 2], [4, 5])', expect: '3.0', name: 'every miss is 3' },
      { call: 'solution(y2_test, preds2)', expect: 'root_mean_squared_error(y2_test, preds2)', name: 'other data', hidden: true }
    ],
    hint: 'rmse = root_mean_squared_error(y_test, preds)',
    solution: 'from sklearn.metrics import root_mean_squared_error\n\ndef solution(y_test, preds):\n    rmse = root_mean_squared_error(y_test, preds)\n    return rmse\n',
    walk: 'The MSE was 4, so the RMSE is 2. A typical miss is about 2 units of y.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-07', title: 'mean_absolute_error',
    idea: 'mean_absolute_error is the mean size of the misses, with no squaring.',
    brief: 'Work out the mean absolute error of preds against y_test. Save it in a variable called mae. Return mae.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import mean_absolute_error\n\ndef solution(y_test, preds):\n    # mae = ...\n    return mae\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '1.0' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '1.0' },
      { call: 'solution(y_test, y_test)', expect: '0.0', name: 'perfect guesses' },
      { call: 'solution([1, 2], [4, 0])', expect: '2.5', name: 'misses of 3 and 2' },
      { call: 'solution(y2_test, preds2)', expect: 'mean_absolute_error(y2_test, preds2)', name: 'other data', hidden: true }
    ],
    hint: 'mae = mean_absolute_error(y_test, preds)',
    solution: 'from sklearn.metrics import mean_absolute_error\n\ndef solution(y_test, preds):\n    mae = mean_absolute_error(y_test, preds)\n    return mae\n',
    walk: 'The misses 0, 0, 0 and 4 have a mean size of 1. One big miss hurts MAE less than RMSE.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-08', title: 'r2_score',
    idea: 'r2_score(y_test, preds) is 1.0 for perfect guesses and 0.0 for always guessing the mean.',
    brief: 'Work out the R squared of preds against y_test. Save it in a variable called r2. Return r2.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import r2_score\n\ndef solution(y_test, preds):\n    # r2 = ...\n    return r2\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '0.8' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '0.8' },
      { call: 'solution(y_test, y_test)', expect: '1.0', name: 'perfect guesses' },
      { call: 'solution(y_test, [15, 15, 15, 15])', expect: '0.0', name: 'always the mean' },
      { call: 'solution(y2_test, preds2)', expect: 'r2_score(y2_test, preds2)', name: 'other data, y_test first', hidden: true }
    ],
    hint: 'r2 = r2_score(y_test, preds)',
    solution: 'from sklearn.metrics import r2_score\n\ndef solution(y_test, preds):\n    r2 = r2_score(y_test, preds)\n    return r2\n',
    walk: 'R squared compares your misses with the misses of always guessing the mean. Put y_test first.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-09', title: 'model.score gives R squared',
    idea: 'For a regressor, model.score(X_test, y_test) predicts and gives R squared in one step.',
    brief: 'model is fitted. Score it on X_test and y_test. Save it in a variable called r2. Return r2.',
    fn: 'solution', sig: 'def solution(model, X_test, y_test)',
    starter: 'def solution(model, X_test, y_test):\n    # r2 = ...\n    return r2\n',
    setup: DATA,
    examples: [{ in: 'solution(MODEL, X_test, y_test)', out: '0.8' }],
    tests: [
      { call: 'solution(MODEL, X_test, y_test)', expect: '0.8' },
      { call: 'solution(MODEL, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(MODEL2, X2_test, y2_test)', expect: 'r2_score(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution(MODEL2, X2_train, y2_train)', expect: 'r2_score(y2_train, MODEL2.predict(X2_train))', name: 'other rows', hidden: true }
    ],
    hint: 'r2 = model.score(X_test, y_test)',
    solution: 'def solution(model, X_test, y_test):\n    r2 = model.score(X_test, y_test)\n    return r2\n',
    walk: 'score runs predict and then r2_score for you. You get the same 0.8 as before.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-10', title: 'PolynomialFeatures: fit_transform',
    idea: 'PolynomialFeatures(degree=2) turns a column x into three columns: 1, x and x squared.',
    brief: 'poly is made for you. Use poly.fit_transform on X. Save it in a variable called X_poly. Return X_poly.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    # X_poly = ...\n    return X_poly\n',
    setup: DATA,
    examples: [{ in: 'solution([[2], [3]])', out: '[[1, 2, 4], [1, 3, 9]]' }],
    tests: [
      { call: 'solution([[2], [3]])', expect: '[[1, 2, 4], [1, 3, 9]]' },
      { call: 'solution([[5]])', expect: '[[1, 5, 25]]', name: 'one row' },
      { call: 'solution(X3).shape', expect: '(6, 10)', name: 'three features', hidden: true },
      { call: 'solution(X2)', expect: 'PolynomialFeatures(degree=2).fit_transform(X2)', name: 'other data', hidden: true }
    ],
    hint: 'X_poly = poly.fit_transform(X)',
    solution: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    X_poly = poly.fit_transform(X)\n    return X_poly\n',
    walk: 'fit_transform learns how many columns X has, then gives back the new columns: 1, x, x squared.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-11', title: 'get_feature_names_out',
    idea: 'poly.get_feature_names_out() gives a name for each new column, like x0 and x0^2.',
    brief: 'poly is made and fitted. Get the names of its columns. Save them in a variable called names. Return names.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    poly.fit_transform(X)\n    # names = ...\n    return names\n',
    setup: DATA,
    examples: [{ in: 'solution(X)', out: '[\'1\', \'x0\', \'x0^2\']' }],
    tests: [
      { call: 'solution(X)', expect: '["1", "x0", "x0^2"]' },
      { call: 'solution([[1, 2]])', expect: '["1", "x0", "x1", "x0^2", "x0 x1", "x1^2"]', name: 'two features' },
      { call: 'len(solution(X3))', expect: '10', name: 'three features', hidden: true },
      { call: 'solution(X3)[-1]', expect: '"x2^2"', name: 'last name', hidden: true }
    ],
    hint: 'names = poly.get_feature_names_out()',
    solution: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2)\n    poly.fit_transform(X)\n    names = poly.get_feature_names_out()\n    return names\n',
    walk: '1 is the column of 1s, x0 is the input and x0^2 its square. x0 x1 means x0 times x1.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-12', title: 'include_bias=False',
    idea: 'include_bias=False drops the column of 1s. LinearRegression has its own intercept.',
    brief: 'Make poly with degree=2 and include_bias=False. The fit_transform line is done. Return X_poly.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    # poly = ...\n    X_poly = poly.fit_transform(X)\n    return X_poly\n',
    setup: DATA,
    examples: [{ in: 'solution([[2], [3]])', out: '[[2, 4], [3, 9]]' }],
    tests: [
      { call: 'solution([[2], [3]])', expect: '[[2, 4], [3, 9]]' },
      { call: 'solution([[5]])', expect: '[[5, 25]]', name: 'one row' },
      { call: 'solution(X3).shape', expect: '(6, 9)', name: 'three features', hidden: true },
      { call: 'solution(X2)', expect: 'PolynomialFeatures(degree=2, include_bias=False).fit_transform(X2)', name: 'other data', hidden: true }
    ],
    hint: 'poly = PolynomialFeatures(degree=2, include_bias=False)',
    solution: 'from sklearn.preprocessing import PolynomialFeatures\n\ndef solution(X):\n    poly = PolynomialFeatures(degree=2, include_bias=False)\n    X_poly = poly.fit_transform(X)\n    return X_poly\n',
    walk: 'The column of 1s is gone, so only x and x squared are left.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-13', title: 'make_pipeline: curve + line',
    idea: 'make_pipeline(A, B) joins two steps into one model. fit runs A, then B.',
    brief: 'Make a pipeline of PolynomialFeatures(2) and LinearRegression(). Save it in model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\n' + LR +
      'def solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(Xc, yc).predict([[4]])', out: '[17.0]' }],
    tests: [
      { call: 'solution(Xc, yc).predict([[4]])', expect: '[17.0]' },
      { call: 'solution(Xc, yc).predict(Xc)', expect: '[1.0, 2.0, 5.0, 10.0]', name: 'follows the curve' },
      { call: 'type(solution(Xc, yc)).__name__', expect: '"Pipeline"', name: 'a pipeline', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'make_pipeline(PolynomialFeatures(2), LinearRegression()).fit(X2, y2).predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = make_pipeline(PolynomialFeatures(2), LinearRegression())',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\n' + LR +
      'def solution(X, y):\n    model = make_pipeline(PolynomialFeatures(2), LinearRegression())\n    model.fit(X, y)\n    return model\n',
    walk: 'The pipeline adds x squared, then fits a line on it. So it can follow a curve like y = x^2 + 1.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-14', title: 'Ridge: keep slopes small',
    idea: 'Ridge is linear regression that pulls slopes toward 0. You use it like LinearRegression.',
    brief: 'Make a Ridge model with default settings. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'Ridge()' }],
    tests: [
      { call: 'solution(X, y)', expect: 'Ridge()' },
      { call: 'solution(X, y).coef_', expect: '[1.82]', name: 'slope pulled below 2', tol: 0.01 },
      { call: 'solution(X, y).coef_[0] < 2', expect: 'True', name: 'smaller than the true slope', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'Ridge().fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = Ridge()',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    model = Ridge()\n    model.fit(X, y)\n    return model\n',
    walk: 'The true slope is 2. Ridge pulls it down to about 1.82. On noisy data that often helps.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-15', title: 'alpha: how hard Ridge pulls',
    idea: 'alpha sets how hard Ridge pulls the slopes. The default is 1.0. Bigger alpha, smaller slopes.',
    brief: 'Make a Ridge model with alpha=10. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'Ridge(alpha=10)' }],
    tests: [
      { call: 'solution(X, y)', expect: 'Ridge(alpha=10)' },
      { call: 'solution(X, y).coef_', expect: '[1.0]', name: 'slope pulled down to 1' },
      { call: 'solution(X, y).intercept_', expect: '3.0', name: 'intercept moves up', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'Ridge(alpha=10).fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = Ridge(alpha=10)',
    solution: 'from sklearn.linear_model import Ridge\n\ndef solution(X, y):\n    model = Ridge(alpha=10)\n    model.fit(X, y)\n    return model\n',
    walk: 'With alpha=10 the slope falls from 2 to 1. A small alpha like 0.1 keeps it close to 2.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-16', title: 'Lasso: another penalty',
    idea: 'Lasso also pulls slopes toward 0, in a different way. It can push a slope all the way to 0.',
    brief: 'Make a Lasso model with alpha=1.0 (the default). Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y).coef_', out: '[1.5]' }],
    tests: [
      { call: 'solution(X, y).coef_', expect: '[1.5]' },
      { call: 'solution(X, y)', expect: 'Lasso()', name: 'default settings print as Lasso()' },
      { call: 'solution(X, y).intercept_', expect: '2.0', name: 'intercept', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'Lasso(alpha=1.0).fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = Lasso(alpha=1.0)',
    solution: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1.0)\n    model.fit(X, y)\n    return model\n',
    walk: 'Here Lasso pulls the slope from 2 down to 1.5. A model printed with no settings uses the defaults.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-17', title: 'Lasso sets weak slopes to 0',
    idea: 'With many features, Lasso sets the slopes of weak features to exactly 0.',
    brief: 'The Lasso is made and fitted. Save its coef_ in a variable called slopes. Return slopes.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1.0)\n    model.fit(X, y)\n    # slopes = ...\n    return slopes\n',
    setup: DATA,
    examples: [{ in: 'solution(X5, y5) == 0', out: '[False, False, True, True, True]' }],
    tests: [
      { call: 'solution(X5, y5) == 0', expect: '[False, False, True, True, True]' },
      { call: 'solution(X, y)', expect: '[1.5]', name: 'one feature' },
      { call: 'int((solution(X5, y5) == 0).sum())', expect: '3', name: 'three slopes are 0', hidden: true },
      { call: 'solution(X5, y5)', expect: 'Lasso(alpha=1.0).fit(X5, y5).coef_', name: 'all five slopes', hidden: true }
    ],
    hint: 'slopes = model.coef_',
    solution: 'from sklearn.linear_model import Lasso\n\ndef solution(X, y):\n    model = Lasso(alpha=1.0)\n    model.fit(X, y)\n    slopes = model.coef_\n    return slopes\n',
    walk: 'Only 2 of the 5 features in X5 matter. Lasso keeps those and sets the other 3 slopes to 0.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-18', title: 'ElasticNet: l1_ratio',
    idea: 'ElasticNet mixes the Lasso and Ridge penalties. l1_ratio=0.5 means half of each.',
    brief: 'Make an ElasticNet with l1_ratio=0.5. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import ElasticNet\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y).coef_', out: '[1.4]' }],
    tests: [
      { call: 'solution(X, y).coef_', expect: '[1.4]' },
      { call: 'solution(X, y).l1_ratio', expect: '0.5', name: 'the mix' },
      { call: 'type(solution(X, y)).__name__', expect: '"ElasticNet"', name: 'an ElasticNet', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'ElasticNet(l1_ratio=0.5).fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = ElasticNet(l1_ratio=0.5)',
    solution: 'from sklearn.linear_model import ElasticNet\n\ndef solution(X, y):\n    model = ElasticNet(l1_ratio=0.5)\n    model.fit(X, y)\n    return model\n',
    walk: 'l1_ratio=1 is pure Lasso and 0 is pure Ridge. With half of each the slope ends at 1.4.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-19', title: 'fit_intercept=False',
    idea: 'fit_intercept=False makes the line pass through 0, so intercept_ stays 0.',
    brief: 'Make a LinearRegression with fit_intercept=False. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LR + 'def solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y).intercept_', out: '0.0' }],
    tests: [
      { call: 'solution(X, y).intercept_', expect: '0.0' },
      { call: 'solution(X, y)', expect: 'LinearRegression(fit_intercept=False)', name: 'the setting' },
      { call: 'solution(X3, y3).intercept_', expect: '0.0', name: 'three features', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'LinearRegression(fit_intercept=False).fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = LinearRegression(fit_intercept=False)',
    solution: LR + 'def solution(X, y):\n    model = LinearRegression(fit_intercept=False)\n    model.fit(X, y)\n    return model\n',
    walk: 'Use it only when y must be 0 when every x is 0. Here the slope bends to about 2.33 to make up.',
    complexity: 'n/a' },

  { topic: 'linreg', id: 'linreg-20', title: 'Capstone: RMSE on the test rows',
    idea: 'Put it together: make, fit on the train rows, predict the test rows, then score.',
    brief: 'Fit a LinearRegression on X_train, y_train. Predict X_test. Save the RMSE against y_test in rmse. Return rmse.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import root_mean_squared_error\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    # make and fit a LinearRegression\n    # predict X_test\n    # rmse = ...\n    return rmse\n',
    setup: DATA,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '2.0' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '2.0' },
      { call: 'solution(X, y, X, y)', expect: '0.0', name: 'the training rows' },
      { call: 'solution(X2_train, y2_train, X2_test, y2_test)', expect: 'root_mean_squared_error(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution(X2_test, y2_test, X2_train, y2_train)', expect: 'root_mean_squared_error(y2_train, LinearRegression().fit(X2_test, y2_test).predict(X2_train))', name: 'train and test swapped', hidden: true }
    ],
    hint: 'rmse = root_mean_squared_error(y_test, preds)',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import root_mean_squared_error\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    preds = model.predict(X_test)\n    rmse = root_mean_squared_error(y_test, preds)\n    return rmse\n',
    walk: 'Fit on the train rows only, then judge on the test rows. An RMSE of 2 means a typical miss of about 2.',
    complexity: 'n/a',
    capstone: true },

  { topic: 'linreg', id: 'linreg-21', title: 'Capstone: score a curve pipeline',
    idea: 'A pipeline is fitted and scored just like a single model.',
    brief: 'Fit make_pipeline(PolynomialFeatures(2), LinearRegression()) on the train rows. Save its test score in r2.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\n' + LR +
      'def solution(X_train, y_train, X_test, y_test):\n    # make the pipeline and fit it\n    # r2 = ...\n    return r2\n',
    setup: DATA,
    examples: [{ in: 'solution(Xc, yc, Xc_test, yc_test)', out: '0.99' }],
    tests: [
      { call: 'solution(Xc, yc, Xc_test, yc_test)', expect: '0.99' },
      { call: 'solution(Xc, yc, Xc, yc)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(X2_train, y2_train, X2_test, y2_test)', expect: 'make_pipeline(PolynomialFeatures(2), LinearRegression()).fit(X2_train, y2_train).score(X2_test, y2_test)', name: 'other data', hidden: true },
      { call: 'solution(X, y, X_test, y_test)', expect: '0.8', name: 'a straight line', hidden: true }
    ],
    hint: 'r2 = model.score(X_test, y_test)',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\n' + LR +
      'def solution(X_train, y_train, X_test, y_test):\n    model = make_pipeline(PolynomialFeatures(2), LinearRegression())\n    model.fit(X_train, y_train)\n    r2 = model.score(X_test, y_test)\n    return r2\n',
    walk: 'The data lie near y = x^2 + 1, so the pipeline nearly nails the test rows: R squared 0.99.',
    complexity: 'n/a',
    capstone: true }

  );
})();
