/* scikit-learn Trainer - topic "zero": scikit-learn from zero (22 lessons, one small library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Ready-made data, built once per lesson before the learner's code runs (np, pd and sklearn are pre-imported).
  // The learner only sees the short names: X, y, y_b, X_new, y_new, MODEL. The rest is for hidden tests.
  // REG: y = 2x is a perfect line (slope 2, start 0). y_b is bumpy: slope 0.8, start 0.5, R squared 0.64.
  var REG = 'from sklearn.linear_model import LinearRegression\n' +
    'from sklearn.datasets import make_regression\n' +
    'X = np.array([[1], [2], [3], [4]])\n' +
    'y = np.array([2, 4, 6, 8])\n' +
    'y_b = np.array([1, 3, 2, 4])\n' +
    'X_new = np.array([[5], [10]])\n' +
    'y_new = np.array([10, 20])\n' +
    'X2, y2 = make_regression(n_samples=50, n_features=3, noise=5.0, random_state=0)\n' +
    'X3, y3 = make_regression(n_samples=30, n_features=1, noise=10.0, random_state=1)\n' +
    'MODEL = LinearRegression().fit(X, y)\n' +
    'MODEL_B = LinearRegression().fit(X, y_b)\n' +
    'MODEL2 = LinearRegression().fit(X2, y2)\n' +
    'MODEL3 = LinearRegression().fit(X3, y3)\n';
  // CLS: small numbers are "cat", big numbers are "dog". X2/y2 has two labels (0, 1), X3/y3 has three.
  var CLS = 'from sklearn.linear_model import LogisticRegression\n' +
    'from sklearn.neighbors import KNeighborsClassifier\n' +
    'from sklearn.tree import DecisionTreeClassifier\n' +
    'from sklearn.naive_bayes import GaussianNB\n' +
    'from sklearn.datasets import make_classification\n' +
    'X = np.array([[1], [2], [3], [10], [11], [12]])\n' +
    'y = np.array(["cat", "cat", "cat", "dog", "dog", "dog"])\n' +
    'X_new = np.array([[0], [20]])\n' +
    'y_new = np.array(["cat", "dog"])\n' +
    'X2, y2 = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, class_sep=0.8, random_state=0)\n' +
    'X3, y3 = make_classification(n_samples=90, n_features=3, n_informative=3, n_redundant=0, n_classes=3, random_state=1)\n' +
    'MODEL = LogisticRegression().fit(X, y)\n' +
    'MODEL2 = LogisticRegression().fit(X2, y2)\n' +
    'MODEL3 = LogisticRegression().fit(X3, y3)\n';
  window.LESSONS.push(

  { topic: 'zero', id: 'zero-01', title: 'Make a model',
    idea: 'A model is an object. You make one by calling its class with brackets: LinearRegression().',
    brief: 'Make a LinearRegression and save it in a variable called model. Return model.',
    fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    # model = ...\n    return model\n',
    setup: REG,
    examples: [{ in: 'solution()', out: 'LinearRegression()' }],
    tests: [
      { call: 'solution()', expect: 'LinearRegression()' },
      { call: 'type(solution()).__name__', expect: '"LinearRegression"', name: 'the right class' },
      { call: 'hasattr(solution(), "coef_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'solution() is not solution()', expect: 'True', name: 'a new model each time', hidden: true }
    ],
    hint: 'model = LinearRegression()',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution():\n    model = LinearRegression()\n    return model\n',
    walk: 'The brackets make a new, empty model. Saving it in a variable lets you use it on the next lines.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-02', title: 'Teach it with fit',
    idea: 'model.fit(X, y) teaches the model. X holds the inputs, y holds the answers.',
    brief: 'The model is made for you. Fit it on X and y. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    # fit the model on X and y\n    return model\n',
    setup: REG,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[10.0, 20.0]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[10.0, 20.0]' },
      { call: 'solution(X, y).coef_', expect: '[2.0]', name: 'learned slope' },
      { call: 'solution(X2, y2).coef_', expect: 'MODEL2.coef_', name: 'other data', hidden: true },
      { call: 'solution(X2, y2).intercept_', expect: 'MODEL2.intercept_', name: 'other data, start', hidden: true }
    ],
    hint: 'model.fit(X, y)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model\n',
    walk: 'fit finds the best line through the data and keeps it inside model.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-03', title: 'Guess with predict',
    idea: 'model.predict(X_new) gives one guess for each row of X_new.',
    brief: 'model is already fitted. Predict X_new and save it in a variable called preds. Return preds.',
    fn: 'solution', sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # preds = ...\n    return preds\n',
    setup: REG,
    examples: [{ in: 'solution(MODEL, X_new)', out: '[10.0, 20.0]' }],
    tests: [
      { call: 'solution(MODEL, X_new)', expect: '[10.0, 20.0]' },
      { call: 'solution(MODEL, X)', expect: '[2.0, 4.0, 6.0, 8.0]', name: 'the training rows' },
      { call: 'solution(MODEL2, X2[:3])', expect: 'MODEL2.predict(X2[:3])', name: 'other model', hidden: true },
      { call: 'len(solution(MODEL2, X2))', expect: '50', name: 'one guess per row', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: 'def solution(model, X_new):\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'predict uses what fit learned. It gives back one number per row.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-04', title: 'fit gives back the model',
    idea: 'fit gives back the model. So LinearRegression().fit(X, y) makes and fits in one line.',
    brief: 'Make and fit a LinearRegression on X and y in one line. Save it as model. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    # model = make and fit in one line\n    return model\n',
    setup: REG,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[10.0, 20.0]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[10.0, 20.0]' },
      { call: 'solution(X, y_b).coef_', expect: '[0.8]', name: 'bumpy data' },
      { call: 'solution(X, y)', expect: 'LinearRegression()', name: 'returns the model' },
      { call: 'solution(X2, y2).coef_', expect: 'MODEL2.coef_', name: 'other data', hidden: true },
      { call: 'solution(X3, y3).predict(X3)', expect: 'MODEL3.predict(X3)', name: 'other data, guesses', hidden: true }
    ],
    hint: 'model = LinearRegression().fit(X, y)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    return model\n',
    walk: 'fit teaches the model and then hands it back, so you can save it straight away.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-05', title: 'Predict one new row',
    idea: 'predict wants a table, even for one row. Write one row with one value as [[x]].',
    brief: 'model is fitted. Predict for the value x, written as [[x]]. Save it as pred. Return pred.',
    fn: 'solution', sig: 'def solution(model, x)',
    starter: 'def solution(model, x):\n    # pred = ...\n    return pred\n',
    setup: REG,
    examples: [{ in: 'solution(MODEL, 5)', out: '[10.0]' }],
    tests: [
      { call: 'solution(MODEL, 5)', expect: '[10.0]' },
      { call: 'solution(MODEL, 7)', expect: '[14.0]', name: 'another value' },
      { call: 'solution(MODEL_B, 5)', expect: '[4.5]', name: 'the bumpy model' },
      { call: 'len(solution(MODEL3, 2))', expect: '1', name: 'one guess', hidden: true },
      { call: 'solution(MODEL3, 2)', expect: 'MODEL3.predict([[2]])', name: 'other model', hidden: true }
    ],
    hint: 'pred = model.predict([[x]])',
    solution: 'def solution(model, x):\n    pred = model.predict([[x]])\n    return pred\n',
    walk: 'The outer brackets are the table, the inner ones are the row. You get back one guess.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-06', title: 'Make, fit, predict',
    idea: 'Now all three steps together: make the model, fit it, then predict.',
    brief: 'Make a LinearRegression, fit it on X and y, then predict X_new. Save it as preds. Return preds.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    # make the model\n    # fit it on X and y\n    # preds = ...\n    return preds\n',
    setup: REG,
    examples: [{ in: 'solution(X, y, X_new)', out: '[10.0, 20.0]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '[10.0, 20.0]' },
      { call: 'solution(X, y_b, X_new)', expect: '[4.5, 8.5]', name: 'bumpy data' },
      { call: 'solution(X2, y2, X2)', expect: 'MODEL2.predict(X2)', name: 'other data', hidden: true },
      { call: 'len(solution(X3, y3, X3))', expect: '30', name: 'one guess per row', hidden: true }
    ],
    hint: 'model = LinearRegression(), model.fit(X, y), preds = model.predict(X_new)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'This is the core of scikit-learn: make, fit, predict. Every model works this way.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-07', title: 'score gives R squared',
    idea: 'model.score(X, y) says how well the model fits X and y. 1.0 is perfect.',
    brief: 'model is fitted. Score it on X and y. Save it as score. Return score.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'def solution(model, X, y):\n    # score = ...\n    return score\n',
    setup: REG,
    examples: [{ in: 'solution(MODEL_B, X, y_b)', out: '0.64' }],
    tests: [
      { call: 'solution(MODEL_B, X, y_b)', expect: '0.64' },
      { call: 'solution(MODEL, X, y)', expect: '1.0', name: 'a perfect line' },
      { call: 'solution(MODEL2, X2, y2)', expect: 'MODEL2.score(X2, y2)', name: 'other data', hidden: true },
      { call: 'solution(MODEL, X, y_b)', expect: 'MODEL.score(X, y_b)', name: 'a bad fit can go below 0', hidden: true }
    ],
    hint: 'score = model.score(X, y)',
    solution: 'def solution(model, X, y):\n    score = model.score(X, y)\n    return score\n',
    walk: 'For a regressor, score is R squared. 1.0 means every guess is right. Lower is worse.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-08', title: 'Score on new rows',
    idea: 'Score on rows the model did not learn from. That shows how well it guesses new data.',
    brief: 'The model is fitted on X and y. Score it on X_new and y_new. Save it as score. Return score.',
    fn: 'solution', sig: 'def solution(X, y, X_new, y_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new, y_new):\n    model = LinearRegression().fit(X, y)\n    # score = ... on X_new and y_new\n    return score\n',
    setup: REG + 'NEW_SCORE = LinearRegression().fit(X2[:40], y2[:40]).score(X2[40:], y2[40:])\n',
    examples: [{ in: 'solution(X, y, X_new, y_new)', out: '1.0' }],
    tests: [
      { call: 'solution(X, y, X_new, y_new)', expect: '1.0' },
      { call: 'solution(X, y_b, X_new, y_new)', expect: '-2.25', name: 'learned from bumpy data, so it guesses badly' },
      { call: 'solution(X2[:40], y2[:40], X2[40:], y2[40:])', expect: 'NEW_SCORE', name: 'other data', hidden: true },
      { call: 'solution(X3, y3, X3, y3)', expect: 'MODEL3.score(X3, y3)', name: 'same rows', hidden: true }
    ],
    hint: 'score = model.score(X_new, y_new)',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new, y_new):\n    model = LinearRegression().fit(X, y)\n    score = model.score(X_new, y_new)\n    return score\n',
    walk: 'A model can look good on the rows it learned from. New rows give a fairer score.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-09', title: 'coef_ is the slope',
    idea: 'After fit, model.coef_ holds the slope: how much y grows when x grows by 1.',
    brief: 'The model is fitted for you. Get its coef_ and save it as coef. Return coef.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    # coef = ...\n    return coef\n',
    setup: REG,
    examples: [{ in: 'solution(X, y)', out: '[2.0]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[2.0]' },
      { call: 'solution(X, y_b)', expect: '[0.8]', name: 'bumpy data' },
      { call: 'solution(X2, y2)', expect: 'MODEL2.coef_', name: 'other data', hidden: true },
      { call: 'len(solution(X2, y2))', expect: '3', name: 'one number per column', hidden: true }
    ],
    hint: 'coef = model.coef_',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    coef = model.coef_\n    return coef\n',
    walk: 'Names that end in _ are learned by fit. coef_ has one number per column of X.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-10', title: 'intercept_ is the start',
    idea: 'model.intercept_ is the guess when x is 0: where the line starts.',
    brief: 'The model is fitted for you. Get its intercept_ and save it as start. Return start.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    # start = ...\n    return start\n',
    setup: REG,
    examples: [{ in: 'solution(X, y_b)', out: '0.5' }],
    tests: [
      { call: 'solution(X, y_b)', expect: '0.5' },
      { call: 'solution(X, y)', expect: '0.0', name: 'the line y = 2x starts at 0' },
      { call: 'solution(X2, y2)', expect: 'MODEL2.intercept_', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'MODEL3.intercept_', name: 'more data', hidden: true }
    ],
    hint: 'start = model.intercept_',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y):\n    model = LinearRegression().fit(X, y)\n    start = model.intercept_\n    return start\n',
    walk: 'The line is coef_ times x plus intercept_. For y_b that is 0.8 * x + 0.5.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-11', title: 'A classifier: LogisticRegression',
    idea: 'A classifier guesses a label, like "cat" or "dog". LogisticRegression is one.',
    brief: 'Make a LogisticRegression and fit it on X and y. Save it as model. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # model = ...\n    return model\n',
    setup: CLS,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '["cat", "dog"]' },
      { call: 'solution(X, y)', expect: 'LogisticRegression()', name: 'returns the model' },
      { call: 'solution(X2, y2).predict(X2)', expect: 'MODEL2.predict(X2)', name: 'other data', hidden: true },
      { call: 'solution(X3, y3).predict(X3)', expect: 'MODEL3.predict(X3)', name: 'three labels', hidden: true }
    ],
    hint: 'model = LogisticRegression().fit(X, y)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    model = LogisticRegression().fit(X, y)\n    return model\n',
    walk: 'Same steps as before: make, then fit. Only the class is new. Here y holds labels, not numbers.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-12', title: 'predict gives labels',
    idea: 'A classifier\'s predict gives one label per row, taken from the labels in y.',
    brief: 'model is a fitted classifier. Predict X_new and save it as labels. Return labels.',
    fn: 'solution', sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # labels = ...\n    return labels\n',
    setup: CLS,
    examples: [{ in: 'solution(MODEL, X_new)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(MODEL, X_new)', expect: '["cat", "dog"]' },
      { call: 'solution(MODEL, [[4]])', expect: '["cat"]', name: 'a small number' },
      { call: 'solution(MODEL, [[9]])', expect: '["dog"]', name: 'a big number' },
      { call: 'solution(MODEL2, X2)', expect: 'MODEL2.predict(X2)', name: 'other model', hidden: true },
      { call: 'solution(MODEL3, X3[:5])', expect: 'MODEL3.predict(X3[:5])', name: 'three labels', hidden: true }
    ],
    hint: 'labels = model.predict(X_new)',
    solution: 'def solution(model, X_new):\n    labels = model.predict(X_new)\n    return labels\n',
    walk: 'predict works the same for every model. A classifier answers with labels like "cat".',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-13', title: 'score gives accuracy',
    idea: 'For a classifier, score is accuracy: the share of labels it gets right.',
    brief: 'model is a fitted classifier. Score it on X and y. Save it as acc. Return acc.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'def solution(model, X, y):\n    # acc = ...\n    return acc\n',
    setup: CLS,
    examples: [{ in: 'solution(MODEL, X_new, ["cat", "cat"])', out: '0.5' }],
    tests: [
      { call: 'solution(MODEL, X_new, ["cat", "cat"])', expect: '0.5' },
      { call: 'solution(MODEL, X, y)', expect: '1.0', name: 'all right' },
      { call: 'solution(MODEL2, X2, y2)', expect: 'MODEL2.score(X2, y2)', name: 'other model', hidden: true },
      { call: 'solution(MODEL3, X3, y3)', expect: 'MODEL3.score(X3, y3)', name: 'three labels', hidden: true }
    ],
    hint: 'acc = model.score(X, y)',
    solution: 'def solution(model, X, y):\n    acc = model.score(X, y)\n    return acc\n',
    walk: 'Same score method, new meaning: 0.5 means half of the labels were right.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-14', title: 'classes_ lists the labels',
    idea: 'After fit, model.classes_ lists every label the classifier knows, in sorted order.',
    brief: 'model is a fitted classifier. Get its classes_ and save it as labels. Return labels.',
    fn: 'solution', sig: 'def solution(model)',
    starter: 'def solution(model):\n    # labels = ...\n    return labels\n',
    setup: CLS,
    examples: [{ in: 'solution(MODEL)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(MODEL)', expect: '["cat", "dog"]' },
      { call: 'len(solution(MODEL3))', expect: '3', name: 'a model with three labels' },
      { call: 'solution(MODEL2)', expect: '[0, 1]', name: 'number labels', hidden: true },
      { call: 'solution(MODEL3)', expect: '[0, 1, 2]', name: 'three labels', hidden: true }
    ],
    hint: 'labels = model.classes_',
    solution: 'def solution(model):\n    labels = model.classes_\n    return labels\n',
    walk: 'classes_ ends in _, so fit learned it from y. Each label is listed once.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-15', title: 'predict_proba gives chances',
    idea: 'predict_proba(X_new) gives a chance for each label. Each row adds up to 1.',
    brief: 'model is a fitted classifier. Get predict_proba of X_new and save it as probs. Return probs.',
    fn: 'solution', sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # probs = ...\n    return probs\n',
    setup: CLS,
    tol: 0.01,
    examples: [{ in: 'solution(MODEL, X_new)', out: '[[0.99, 0.01], [0.0, 1.0]]' }],
    tests: [
      { call: 'solution(MODEL, X_new)', expect: '[[0.99, 0.01], [0.0, 1.0]]' },
      { call: 'solution(MODEL, X_new).shape', expect: '(2, 2)', name: 'one column per label' },
      { call: 'solution(MODEL, X_new).sum(axis=1)', expect: '[1.0, 1.0]', name: 'each row adds up to 1' },
      { call: 'solution(MODEL2, X2)', expect: 'MODEL2.predict_proba(X2)', name: 'other model', hidden: true },
      { call: 'solution(MODEL3, X3).shape', expect: '(90, 3)', name: 'three labels, three columns', hidden: true }
    ],
    hint: 'probs = model.predict_proba(X_new)',
    solution: 'def solution(model, X_new):\n    probs = model.predict_proba(X_new)\n    return probs\n',
    walk: 'Row 1 says 0.99 cat and 0.01 dog. The columns follow the order of model.classes_.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-16', title: 'A setting: n_neighbors=3',
    idea: 'Settings go in the brackets when you make a model: KNeighborsClassifier(n_neighbors=3).',
    brief: 'Make a KNeighborsClassifier with n_neighbors=3. Save it as model. Return model (no fit).',
    fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution():\n    # model = ...\n    return model\n',
    setup: CLS,
    examples: [{ in: 'solution()', out: 'KNeighborsClassifier(n_neighbors=3)' }],
    tests: [
      { call: 'solution()', expect: 'KNeighborsClassifier(n_neighbors=3)' },
      { call: 'solution().n_neighbors', expect: '3', name: 'the setting is kept' },
      { call: 'hasattr(solution(), "classes_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'solution().fit(X, y).predict(X_new)', expect: '["cat", "dog"]', name: 'it can fit and predict', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(n_neighbors=3)',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution():\n    model = KNeighborsClassifier(n_neighbors=3)\n    return model\n',
    walk: 'KNN guesses from the closest rows. n_neighbors says how many it looks at. The default is 5.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-17', title: 'get_params shows the settings',
    idea: 'model.get_params() gives every setting as a dict: setting name to value.',
    brief: 'Get the settings of model with get_params. Save them as params. Return params.',
    fn: 'solution', sig: 'def solution(model)',
    starter: 'def solution(model):\n    # params = ...\n    return params\n',
    setup: CLS + 'MODEL = KNeighborsClassifier(n_neighbors=3)\n',
    examples: [{ in: 'solution(MODEL)["n_neighbors"]', out: '3' }],
    tests: [
      { call: 'solution(MODEL)["n_neighbors"]', expect: '3' },
      { call: 'solution(MODEL)["weights"]', expect: '"uniform"', name: 'a setting you did not set' },
      { call: 'solution(MODEL2)["C"]', expect: '1.0', name: 'a LogisticRegression', hidden: true },
      { call: 'solution(MODEL) == MODEL.get_params()', expect: 'True', name: 'every setting', hidden: true },
      { call: 'type(solution(MODEL)).__name__', expect: '"dict"', name: 'a dict', hidden: true }
    ],
    hint: 'params = model.get_params()',
    solution: 'def solution(model):\n    params = model.get_params()\n    return params\n',
    walk: 'get_params shows all settings, even the defaults you did not set. Every model has it.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-18', title: 'set_params changes a setting',
    idea: 'model.set_params(n_neighbors=1) changes a setting on a model you already made.',
    brief: 'model has n_neighbors=3. Change it to 1 with set_params. Return model.',
    fn: 'solution', sig: 'def solution(model)',
    starter: 'def solution(model):\n    # change n_neighbors to 1\n    return model\n',
    setup: CLS + 'MODEL = KNeighborsClassifier(n_neighbors=3)\n',
    examples: [{ in: 'solution(MODEL)', out: 'KNeighborsClassifier(n_neighbors=1)' }],
    tests: [
      { call: 'solution(MODEL)', expect: 'KNeighborsClassifier(n_neighbors=1)' },
      { call: 'solution(MODEL).n_neighbors', expect: '1', name: 'the new value' },
      { call: 'solution(MODEL) is MODEL', expect: 'True', name: 'the same model, changed', hidden: true },
      { call: 'solution(KNeighborsClassifier(weights="distance"))', expect: 'KNeighborsClassifier(n_neighbors=1, weights="distance")', name: 'other settings stay', hidden: true }
    ],
    hint: 'model.set_params(n_neighbors=1)',
    solution: 'def solution(model):\n    model.set_params(n_neighbors=1)\n    return model\n',
    walk: 'set_params changes the model in place. Use it to try a new value without making a new model.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-19', title: 'Same steps: DecisionTreeClassifier',
    idea: 'Every model has the same fit and predict. Swap in a new class: DecisionTreeClassifier.',
    brief: 'Make a DecisionTreeClassifier and fit it on X and y. Save it as model. The predict line is done.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    # model = ...\n    preds = model.predict(X_new)\n    return preds\n',
    setup: CLS + 'XZ = np.array([[1], [2], [3], [4]])\nyZ = np.array(["a", "b", "a", "b"])\n',
    examples: [{ in: 'solution(X, y, X_new)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '["cat", "dog"]' },
      { call: 'solution(X, y, [[5], [9]])', expect: '["cat", "dog"]', name: 'two more rows' },
      { call: 'solution(XZ, yZ, XZ)', expect: 'yZ', name: 'a tree can learn a zigzag', hidden: true },
      { call: 'solution(X2, y2, X2)', expect: 'y2', name: 'a full tree learns every training row', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier().fit(X, y)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    model = DecisionTreeClassifier().fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'Only the class name changed. fit, predict and score work the same on every model.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-20', title: 'A tree setting: max_depth',
    idea: 'max_depth=1 lets a tree ask only one question. A smaller tree is simpler.',
    brief: 'Make a DecisionTreeClassifier with max_depth=1 and fit it on X and y. Save it as model. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # model = ...\n    return model\n',
    setup: CLS + 'STUMP = DecisionTreeClassifier(max_depth=1).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y)', out: 'DecisionTreeClassifier(max_depth=1)' }],
    tests: [
      { call: 'solution(X, y)', expect: 'DecisionTreeClassifier(max_depth=1)' },
      { call: 'solution(X, y).predict(X_new)', expect: '["cat", "dog"]', name: 'it is fitted' },
      { call: 'solution(X2, y2).get_depth()', expect: '1', name: 'only one question deep', hidden: true },
      { call: 'solution(X2, y2).predict(X2)', expect: 'STUMP.predict(X2)', name: 'other data', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(max_depth=1).fit(X, y)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(max_depth=1).fit(X, y)\n    return model\n',
    walk: 'Settings go in the brackets, then fit as usual. max_depth stops the tree growing too deep.',
    complexity: 'n/a' },

  { topic: 'zero', id: 'zero-21', title: 'Capstone: make, fit, score',
    idea: 'GaussianNB is one more classifier. Use the steps you know: make, fit, score.',
    brief: 'Make a GaussianNB, fit it on X and y, then score it on X_new and y_new. Save it as acc. Return acc.',
    fn: 'solution', sig: 'def solution(X, y, X_new, y_new)',
    starter: 'from sklearn.naive_bayes import GaussianNB\n\ndef solution(X, y, X_new, y_new):\n    # make a GaussianNB\n    # fit it on X and y\n    # acc = ... on X_new and y_new\n    return acc\n',
    setup: CLS + 'NB_SCORE = GaussianNB().fit(X2[:70], y2[:70]).score(X2[70:], y2[70:])\nNB_SCORE3 = GaussianNB().fit(X3, y3).score(X3, y3)\n',
    examples: [{ in: 'solution(X, y, X_new, y_new)', out: '1.0' }],
    tests: [
      { call: 'solution(X, y, X_new, y_new)', expect: '1.0' },
      { call: 'solution(X, y, X_new, ["dog", "dog"])', expect: '0.5', name: 'half right' },
      { call: 'solution(X2[:70], y2[:70], X2[70:], y2[70:])', expect: 'NB_SCORE', name: 'other data', hidden: true },
      { call: 'solution(X3, y3, X3, y3)', expect: 'NB_SCORE3', name: 'three labels', hidden: true }
    ],
    hint: 'model = GaussianNB().fit(X, y), then acc = model.score(X_new, y_new)',
    solution: 'from sklearn.naive_bayes import GaussianNB\n\ndef solution(X, y, X_new, y_new):\n    model = GaussianNB()\n    model.fit(X, y)\n    acc = model.score(X_new, y_new)\n    return acc\n',
    walk: 'New class, same steps. Once you know make, fit and score, you can use any model.',
    complexity: 'n/a', capstone: true },

  { topic: 'zero', id: 'zero-22', title: 'Capstone: setting, fit, predict',
    idea: 'Put it together: make a model with a setting, fit it, then predict.',
    brief: 'Make a KNeighborsClassifier with n_neighbors=1, fit it on X and y, predict X_new. Return preds.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_new):\n    # make the model with n_neighbors=1\n    # fit it on X and y\n    # preds = ...\n    return preds\n',
    setup: CLS + 'NN1 = KNeighborsClassifier(n_neighbors=1).fit(X2[:70], y2[:70]).predict(X2[70:])\n',
    examples: [{ in: 'solution(X, y, X_new)', out: '["cat", "dog"]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '["cat", "dog"]' },
      { call: 'solution(X, y, [[4], [9]])', expect: '["cat", "dog"]', name: 'two more rows' },
      { call: 'solution(X2, y2, X2)', expect: 'y2', name: 'one neighbour: each row is its own nearest', hidden: true },
      { call: 'solution(X2[:70], y2[:70], X2[70:])', expect: 'NN1', name: 'other data', hidden: true },
      { call: 'solution(X3, y3, X3)', expect: 'y3', name: 'three labels', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(n_neighbors=1).fit(X, y)',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_new):\n    model = KNeighborsClassifier(n_neighbors=1)\n    model.fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'The setting goes in the brackets. fit and predict are the same as always.',
    complexity: 'n/a', capstone: true }

  );
})();
