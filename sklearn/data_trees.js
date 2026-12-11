/* scikit-learn Trainer — topic "trees": Trees & ensembles (21 lessons, one small step each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Shared data for the whole topic. Every lesson's setup starts with this so the numbers in the
     briefs, examples and tests all refer to the same arrays.
     X, y        : 300 rows, 6 features, 3 informative (classification)
     Xtr/Xte ... : a 75/25 split of X, y with random_state=0
     X2, y2      : 200 rows, 5 features, random_state=1 (a second classification set for hidden tests)
     X3, y3      : 200 rows, 5 features, random_state=2
     X6, y6      : 200 rows, 5 features, random_state=6
     Xs, ys      : 4 tiny hand-made rows; ys_r is a numeric target for the same 4 rows
     Xr, yr      : 300 rows, 4 features (regression); Xr2, yr2: 200 rows, 3 features           */
  var DATA = [
    'import numpy as np',
    'from sklearn.datasets import make_classification, make_regression',
    'from sklearn.model_selection import train_test_split',
    'X, y = make_classification(n_samples=300, n_features=6, n_informative=3, random_state=0)',
    'Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)',
    'X2, y2 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=1)',
    'X2tr, X2te, y2tr, y2te = train_test_split(X2, y2, test_size=0.25, random_state=0)',
    'X3, y3 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=2)',
    'X3tr, X3te, y3tr, y3te = train_test_split(X3, y3, test_size=0.25, random_state=0)',
    'X6, y6 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=6)',
    'X6tr, X6te, y6tr, y6te = train_test_split(X6, y6, test_size=0.25, random_state=0)',
    'Xs = np.array([[0.0], [1.0], [2.0], [3.0]])',
    'ys = np.array([0, 0, 1, 1])',
    'ys_r = np.array([1.0, 1.0, 5.0, 5.0])',
    'Xr, yr = make_regression(n_samples=300, n_features=4, noise=10, random_state=0)',
    'Xrtr, Xrte, yrtr, yrte = train_test_split(Xr, yr, test_size=0.25, random_state=0)',
    'Xr2, yr2 = make_regression(n_samples=200, n_features=3, noise=5, random_state=1)',
    'Xr2tr, Xr2te, yr2tr, yr2te = train_test_split(Xr2, yr2, test_size=0.25, random_state=0)'
  ].join('\n');

  window.LESSONS.push(

  /* ------------------------------------------------------------------ 01 */
  { topic: 'trees', id: 'trees-01', title: 'Fit a decision tree',
    idea: 'DecisionTreeClassifier learns a chain of yes/no questions. random_state=0 grows the same tree every run.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return the predictions for X_new (array).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, X[:5])', out: 'np.array([1, 0, 0, 0, 1])' }],
    tests: [
      { call: 'solution(X, y, X[:5])', expect: 'np.array([1, 0, 0, 0, 1])' },
      { call: 'solution(X, y, X[:5]).shape', expect: '(5,)', name: 'shape' },
      { call: 'solution(Xs, ys, np.array([[0.5], [2.5]]))', expect: 'np.array([0, 1])', name: 'tiny data' },
      { call: 'solution(X, y, X)', expect: 'y', name: 'a full tree memorises its training rows', hidden: true },
      { call: 'solution(X2, y2, X2[:5])', expect: 'np.array([0, 0, 1, 1, 0])', name: 'second data set', hidden: true }
    ],
    hint: 'model.fit(X, y), then return model.predict(X_new)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'The tree keeps asking the question that best splits the classes. With no limit it gets every training row right.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 02 */
  { topic: 'trees', id: 'trees-02', title: 'How deep is the tree?',
    idea: 'model.get_depth() is the number of questions on the longest path from the top to a leaf.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return the depth of the tree (int).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # fit, then ask the tree about itself\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '10' }],
    tests: [
      { call: 'solution(X, y)', expect: '10' },
      { call: 'solution(Xs, ys)', expect: '1', name: 'one split is enough' },
      { call: 'solution(Xs, np.zeros(4, dtype=int))', expect: '0', name: 'one class: no split at all' },
      { call: 'solution(Xtr, ytr)', expect: '11', name: 'training part only', hidden: true },
      { call: 'solution(X2, y2)', expect: '6', name: 'second data set', hidden: true }
    ],
    hint: 'After fit, return int(model.get_depth())',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return int(model.get_depth())\n',
    walk: 'Depth counts levels of questions. If every row has the same class, there is nothing to split, so the depth is 0.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 03 */
  { topic: 'trees', id: 'trees-03', title: 'How many leaves?',
    idea: 'A leaf is an end box where the tree makes its prediction. model.get_n_leaves() counts them.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return the number of leaves (int).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # fit, then count the leaves\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '35' }],
    tests: [
      { call: 'solution(X, y)', expect: '35' },
      { call: 'solution(Xs, ys)', expect: '2', name: 'one split gives two leaves' },
      { call: 'solution(Xs, np.zeros(4, dtype=int))', expect: '1', name: 'one class: a single leaf' },
      { call: 'solution(Xtr, ytr)', expect: '23', name: 'training part only', hidden: true },
      { call: 'solution(X2, y2)', expect: '19', name: 'second data set', hidden: true }
    ],
    hint: 'After fit, return int(model.get_n_leaves())',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return int(model.get_n_leaves())\n',
    walk: 'Every path of questions ends in a leaf. One split makes two leaves. No split means one leaf.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 04 */
  { topic: 'trees', id: 'trees-04', title: 'max_depth stops the tree early',
    idea: 'max_depth=k stops the tree after k levels of questions. It can be shallower, but never deeper.',
    brief: 'Fit DecisionTreeClassifier(max_depth=k, random_state=0) on X, y. Return the depth of the tree (int).',
    fn: 'solution', sig: 'def solution(X, y, k)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    # DecisionTreeClassifier(max_depth=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, 2)', out: '2' }],
    tests: [
      { call: 'solution(X, y, 2)', expect: '2' },
      { call: 'solution(X, y, 1)', expect: '1', name: 'a stump' },
      { call: 'solution(X, y, 50)', expect: '10', name: 'a limit above the natural depth changes nothing' },
      { call: 'solution(Xs, ys, 3)', expect: '1', name: 'tiny data stops at 1', hidden: true },
      { call: 'solution(X2, y2, 2)', expect: '2', name: 'second data set', hidden: true }
    ],
    hint: 'DecisionTreeClassifier(max_depth=k, random_state=0), then get_depth()',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    model = DecisionTreeClassifier(max_depth=k, random_state=0)\n    model.fit(X, y)\n    return int(model.get_depth())\n',
    walk: 'max_depth is a ceiling. If every leaf is pure before k levels, the tree stops there anyway.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 05 */
  { topic: 'trees', id: 'trees-05', title: 'model.score gives accuracy',
    idea: 'model.score(X_test, y_test) returns accuracy: the share of rows the model gets right.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return the accuracy on X_test, y_test, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.88' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.88' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '1.0', name: 'scored on its own training rows' },
      { call: 'type(solution(Xtr, ytr, Xte, yte)).__name__', expect: '"float"', name: 'a plain float' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '1.0', name: 'tiny data', hidden: true },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '0.92', name: 'second data set', hidden: true },
      { call: 'solution(X3tr, y3tr, X3te, y3te)', expect: '0.9', name: 'third data set', hidden: true }
    ],
    hint: 'After fit, return round(model.score(X_test, y_test), 2)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'score predicts X_test and compares the answers with y_test. Judge a model on rows it did not train on.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 06 */
  { topic: 'trees', id: 'trees-06', title: 'Overfitting: the train-test gap',
    idea: 'A full tree scores 1.0 on its training rows but less on new rows. That gap is overfitting.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return train accuracy minus test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    # score on the training rows, then on the test rows\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.12' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.12' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '0.0', name: 'testing on the training rows hides the gap' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '0.08', name: 'second data set' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '0.0', name: 'tiny data', hidden: true },
      { call: 'solution(X3tr, y3tr, X3te, y3te)', expect: '0.1', name: 'third data set', hidden: true }
    ],
    hint: 'round(model.score(X, y) - model.score(X_test, y_test), 2)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return round(model.score(X, y) - model.score(X_test, y_test), 2)\n',
    walk: 'The tree memorises its training rows, so train accuracy is 1.0. A big gap means it will do worse on new data.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 07 */
  { topic: 'trees', id: 'trees-07', title: 'min_samples_leaf makes bigger leaves',
    idea: 'min_samples_leaf=k forbids any leaf with fewer than k rows. A bigger k gives fewer leaves.',
    brief: 'Fit DecisionTreeClassifier(min_samples_leaf=k, random_state=0) on X, y. Return the number of leaves (int).',
    fn: 'solution', sig: 'def solution(X, y, k)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    # DecisionTreeClassifier(min_samples_leaf=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, 1)', out: '23' }, { in: 'solution(Xtr, ytr, 10)', out: '14' }],
    tests: [
      { call: 'solution(Xtr, ytr, 1)', expect: '23', name: 'k=1 is the default: the full tree' },
      { call: 'solution(Xtr, ytr, 10)', expect: '14' },
      { call: 'solution(Xtr, ytr, 20)', expect: '8' },
      { call: 'solution(Xtr, ytr, 100)', expect: '2', name: 'huge k: only one split fits' },
      { call: 'solution(X2tr, y2tr, 5)', expect: '10', name: 'second data set', hidden: true },
      { call: 'solution(X2tr, y2tr, 100)', expect: '1', name: 'k bigger than half the rows: no split possible', hidden: true }
    ],
    hint: 'Pass min_samples_leaf=k, then return int(model.get_n_leaves())',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    model = DecisionTreeClassifier(min_samples_leaf=k, random_state=0)\n    model.fit(X, y)\n    return int(model.get_n_leaves())\n',
    walk: 'A split is allowed only if both sides keep at least k rows. If k is over half the rows, no split fits, so there is one leaf.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 08 */
  { topic: 'trees', id: 'trees-08', title: 'feature_importances_',
    idea: 'model.feature_importances_ has one number per feature. They add up to 1. Bigger means used more.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return feature_importances_ rounded to 2 (array).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'np.array([0.16, 0.28, 0.05, 0.15, 0.03, 0.32])' }],
    tests: [
      { call: 'solution(X, y)', expect: 'np.array([0.16, 0.28, 0.05, 0.15, 0.03, 0.32])' },
      { call: 'solution(X, y).shape', expect: '(6,)', name: 'one value per feature' },
      { call: 'round(float(solution(X, y).sum()), 1)', expect: '1.0', name: 'importances add up to 1' },
      { call: 'solution(Xs, ys)', expect: 'np.array([1.0])', name: 'a single feature gets everything' },
      { call: 'solution(X2, y2)', expect: 'np.array([0.73, 0.04, 0.04, 0.17, 0.01])', name: 'second data set', hidden: true }
    ],
    hint: 'After fit, return model.feature_importances_.round(2)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return model.feature_importances_.round(2)\n',
    walk: 'A feature\'s importance is its share of how much the splits cleaned up the groups. A lone feature gets it all: 1.0.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 09 */
  { topic: 'trees', id: 'trees-09', title: 'The most important feature',
    idea: 'np.argmax(arr) gives the position of the biggest value. On feature_importances_ it finds the top feature.',
    brief: 'Fit DecisionTreeClassifier(random_state=0) on X, y. Return the index of the most important feature (int).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # fit, then find the biggest importance\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '5' }],
    tests: [
      { call: 'solution(X, y)', expect: '5' },
      { call: 'solution(Xs, ys)', expect: '0', name: 'a single feature: position 0' },
      { call: 'type(solution(X, y)).__name__', expect: '"int"', name: 'a plain int' },
      { call: 'solution(X2, y2)', expect: '0', name: 'second data set', hidden: true },
      { call: 'solution(X3, y3)', expect: '3', name: 'third data set', hidden: true }
    ],
    hint: 'int(np.argmax(model.feature_importances_))',
    solution: 'import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return int(np.argmax(model.feature_importances_))\n',
    walk: 'argmax returns a position, not a value. Wrap it in int() to get a plain Python int.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 10 */
  { topic: 'trees', id: 'trees-10', title: 'criterion: gini or entropy',
    idea: 'criterion is how the tree measures how mixed a group is: "gini" (the default) or "entropy".',
    brief: 'Fit DecisionTreeClassifier(criterion=c, random_state=0) on X, y. Return the test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test, c)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test, c):\n    # DecisionTreeClassifier(criterion=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte, "gini")', out: '0.88' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte, "gini")', expect: '0.88' },
      { call: 'solution(Xtr, ytr, Xte, yte, "entropy")', expect: '0.88', name: 'often they tie' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, "gini")', expect: '0.92', name: 'second data set, gini' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, "entropy")', expect: '0.86', name: 'second data set, entropy: sometimes they differ' },
      { call: 'solution(Xs, ys, Xs, ys, "entropy")', expect: '1.0', name: 'tiny data', hidden: true },
      { call: 'solution(X3tr, y3tr, X3te, y3te, "entropy")', expect: '0.84', name: 'third data set', hidden: true }
    ],
    hint: 'DecisionTreeClassifier(criterion=c, random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test, c):\n    model = DecisionTreeClassifier(criterion=c, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'The tree picks the split that lowers the chosen measure most. The two often tie, but they can pick different splits.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 11 */
  { topic: 'trees', id: 'trees-11', title: 'DecisionTreeRegressor',
    idea: 'DecisionTreeRegressor is the same tree for a number target. Each leaf predicts the mean of its rows.',
    brief: 'Fit DecisionTreeRegressor(random_state=0) on X, y. Return the predictions for X_new (float array).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.tree import DecisionTreeRegressor\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xs, ys_r, np.array([[0.5], [2.5]]))', out: 'np.array([1.0, 5.0])' }],
    tests: [
      { call: 'solution(Xs, ys_r, np.array([[0.5], [2.5]]))', expect: 'np.array([1.0, 5.0])', name: 'each leaf predicts its mean' },
      { call: 'solution(Xs, ys_r, np.array([[-10.0], [10.0]]))', expect: 'np.array([1.0, 5.0])', name: 'far outside the data: still the nearest leaf' },
      { call: 'solution(Xrtr, yrtr, Xrte).shape', expect: '(75,)', name: 'one number per new row' },
      { call: 'solution(Xrtr, yrtr, Xrte[:3]).round(1)', expect: 'np.array([80.9, -14.7, -15.1])', name: 'regression set', hidden: true },
      { call: 'solution(Xrtr, yrtr, Xrtr)', expect: 'yrtr', name: 'training rows come back exactly', hidden: true }
    ],
    hint: 'Same as the classifier: fit, then model.predict(X_new)',
    solution: 'from sklearn.tree import DecisionTreeRegressor\n\ndef solution(X, y, X_new):\n    model = DecisionTreeRegressor(random_state=0)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'Rows that land in the same leaf get the same number: the leaf mean. Rows far outside the data still land in a leaf.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 12 */
  { topic: 'trees', id: 'trees-12', title: 'Mean squared error',
    idea: 'mean_squared_error(y_true, y_pred) averages the squared gaps. Smaller is better. 0 is perfect.',
    brief: 'Fit DecisionTreeRegressor(random_state=0) on X, y. Return the MSE on X_test, y_test, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeRegressor\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X, y, X_test, y_test):\n    # pred = model.predict(X_test), then compare pred with y_test\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xrtr, yrtr, Xrte, yrte) < 1000', out: 'True' }],
    tests: [
      { call: 'solution(Xrtr, yrtr, Xrte, yrte)', expect: '895.01', tol: 15, name: 'test MSE (small platform differences allowed)' },
      { call: 'solution(Xrtr, yrtr, Xrtr, yrtr)', expect: '0.0', name: 'on the training rows the error is zero' },
      { call: 'type(solution(Xrtr, yrtr, Xrte, yrte)).__name__', expect: '"float"', name: 'a plain float' },
      { call: 'solution(Xs, ys_r, np.array([[2.5]]), np.array([4.0]))', expect: '1.0', name: 'tiny data: leaf mean 5 vs truth 4', hidden: true },
      { call: 'solution(Xr2tr, yr2tr, Xr2te, yr2te)', expect: '750.82', tol: 15, name: 'second regression set', hidden: true }
    ],
    hint: 'round(float(mean_squared_error(y_test, pred)), 2)',
    solution: 'from sklearn.tree import DecisionTreeRegressor\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X, y, X_test, y_test):\n    model = DecisionTreeRegressor(random_state=0)\n    model.fit(X, y)\n    pred = model.predict(X_test)\n    return round(float(mean_squared_error(y_test, pred)), 2)\n',
    walk: 'On training rows a full tree is exact, so the MSE is 0. On new rows its step-shaped guesses miss by more.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 13 */
  { topic: 'trees', id: 'trees-13', title: 'RandomForestClassifier',
    idea: 'A random forest is many trees that vote. RandomForestClassifier grows each tree on a random sample of rows.',
    brief: 'Fit RandomForestClassifier(n_estimators=100, random_state=0) on X, y. Return the test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.91' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.91', name: 'better than the single tree (0.88)' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '1.0', name: 'still perfect on training rows' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '1.0', name: 'tiny data' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '0.96', name: 'second data set', hidden: true }
    ],
    hint: 'Fit, then return round(model.score(X_test, y_test), 2)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'Each tree sees different rows, so the trees make different mistakes. The vote cancels much of that noise.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 14 */
  { topic: 'trees', id: 'trees-14', title: 'n_estimators: how many trees?',
    idea: 'n_estimators is the number of trees in the forest. More trees give a steadier vote, but take longer.',
    brief: 'Fit RandomForestClassifier(n_estimators=n, random_state=0) on X, y. Return the test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test, n)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test, n):\n    # RandomForestClassifier(n_estimators=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte, 1)', out: '0.84' }, { in: 'solution(Xtr, ytr, Xte, yte, 100)', out: '0.91' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte, 1)', expect: '0.84', name: 'one tree is shaky' },
      { call: 'solution(Xtr, ytr, Xte, yte, 10)', expect: '0.88', name: 'ten trees' },
      { call: 'solution(Xtr, ytr, Xte, yte, 100)', expect: '0.91', name: 'a hundred trees' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, 1)', expect: '0.9', name: 'second data set, one tree', hidden: true },
      { call: 'solution(X6tr, y6tr, X6te, y6te, 100)', expect: '0.98', name: 'fourth data set', hidden: true }
    ],
    hint: 'RandomForestClassifier(n_estimators=n, random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test, n):\n    model = RandomForestClassifier(n_estimators=n, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'One tree is shaky. Many trees average out each other\'s mistakes. The gain flattens out, so 100 is a common choice.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 15 */
  { topic: 'trees', id: 'trees-15', title: 'Forest feature importances',
    idea: 'A forest also has feature_importances_. It is the mean over all its trees, so it is steadier than one tree.',
    brief: 'Fit RandomForestClassifier(n_estimators=100, random_state=0) on X, y. Return the index of the top feature (int).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # the same argmax as for one tree\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '5' }],
    tests: [
      { call: 'solution(X, y)', expect: '5' },
      { call: 'solution(Xs, ys)', expect: '0', name: 'a single feature' },
      { call: 'solution(X2, y2)', expect: '0', name: 'second data set', hidden: true },
      { call: 'solution(X3, y3)', expect: '3', name: 'third data set', hidden: true }
    ],
    hint: 'int(np.argmax(model.feature_importances_))',
    solution: 'import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return int(np.argmax(model.feature_importances_))\n',
    walk: 'Each tree ranks the features and the forest takes the mean. One odd tree cannot change the ranking much.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 16 */
  { topic: 'trees', id: 'trees-16', title: 'oob_score: a free test set',
    idea: 'Each tree skips some rows. oob_score=True scores each row with trees that never saw it, in model.oob_score_.',
    brief: 'Fit RandomForestClassifier(n_estimators=100, oob_score=True, random_state=0) on X, y. Return oob_score_ rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # RandomForestClassifier(n_estimators=100, oob_score=True, random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr)', out: '0.88' }],
    tests: [
      { call: 'solution(Xtr, ytr)', expect: '0.88', name: 'close to the real test accuracy 0.91' },
      { call: 'solution(X, y)', expect: '0.9', name: 'all 300 rows' },
      { call: 'solution(X2tr, y2tr)', expect: '0.87', name: 'second data set', hidden: true },
      { call: 'solution(X3, y3)', expect: '0.92', name: 'third data set', hidden: true }
    ],
    hint: 'After fit, return round(float(model.oob_score_), 2)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(n_estimators=100, oob_score=True, random_state=0)\n    model.fit(X, y)\n    return round(float(model.oob_score_), 2)\n',
    walk: 'Each row is judged only by trees that did not train on it. So you get a fair score without a separate test split.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 17 */
  { topic: 'trees', id: 'trees-17', title: 'RandomForestRegressor',
    idea: 'RandomForestRegressor averages the numbers from its trees. Its score is R squared, where 1.0 is perfect.',
    brief: 'Fit RandomForestRegressor(n_estimators=100, random_state=0) on X, y. Return R squared on X_test, y_test, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y, X_test, y_test):\n    # .score on a regressor is R squared\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xrtr, yrtr, Xrte, yrte)', out: '0.89' }],
    tests: [
      { call: 'solution(Xrtr, yrtr, Xrte, yrte)', expect: '0.89', name: 'the single tree only reached 0.74' },
      { call: 'solution(Xrtr, yrtr, Xrtr, yrtr)', expect: '0.99', name: 'near perfect on training rows' },
      { call: 'solution(Xrtr, yrtr, Xrte, yrte) <= 1.0', expect: 'True', name: 'R squared never exceeds 1' },
      { call: 'solution(Xr2tr, yr2tr, Xr2te, yr2te)', expect: '0.9', name: 'second regression set', hidden: true }
    ],
    hint: 'Fit, then return round(model.score(X_test, y_test), 2)',
    solution: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y, X_test, y_test):\n    model = RandomForestRegressor(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'Averaging many step-shaped trees gives a smoother curve. score means accuracy for classifiers, R squared for regressors.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 18 */
  { topic: 'trees', id: 'trees-18', title: 'GradientBoostingClassifier',
    idea: 'Boosting grows small trees one after another. Each new tree fixes the mistakes of the ones before.',
    brief: 'Fit GradientBoostingClassifier(n_estimators=n, random_state=0) on X, y. Return the test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test, n)',
    starter: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, n):\n    # GradientBoostingClassifier(n_estimators=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte, 100)', out: '0.93' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte, 100)', expect: '0.93', name: 'better than the forest (0.91)' },
      { call: 'solution(Xtr, ytr, Xte, yte, 10)', expect: '0.84', name: 'only 10 trees: not far enough yet' },
      { call: 'solution(Xs, ys, Xs, ys, 10)', expect: '1.0', name: 'tiny data' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, 50)', expect: '0.92', name: 'second data set', hidden: true },
      { call: 'solution(X3tr, y3tr, X3te, y3te, 100)', expect: '0.86', name: 'third data set', hidden: true }
    ],
    hint: 'GradientBoostingClassifier(n_estimators=n, random_state=0)',
    solution: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, n):\n    model = GradientBoostingClassifier(n_estimators=n, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'A forest averages deep trees side by side. Boosting adds shallow trees in a line. With too few trees it underfits.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 19 */
  { topic: 'trees', id: 'trees-19', title: 'learning_rate: how big a step',
    idea: 'learning_rate shrinks how much each boosting tree can change the answer. Small steps need more trees.',
    brief: 'Fit GradientBoostingClassifier(learning_rate=lr, n_estimators=100, random_state=0). Return test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test, lr)',
    starter: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, lr):\n    # GradientBoostingClassifier(learning_rate=..., n_estimators=100, random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte, 0.1)', out: '0.93' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte, 0.1)', expect: '0.93', name: 'the default step' },
      { call: 'solution(Xtr, ytr, Xte, yte, 0.01)', expect: '0.84', name: 'tiny steps with only 100 trees: underfits' },
      { call: 'solution(Xtr, ytr, Xte, yte, 1.0)', expect: '0.92', name: 'big steps: a little worse' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, 0.05)', expect: '0.92', name: 'second data set', hidden: true },
      { call: 'solution(X2tr, y2tr, X2te, y2te, 1.0)', expect: '0.96', name: 'second data set, big steps', hidden: true }
    ],
    hint: 'Pass learning_rate=lr and n_estimators=100',
    solution: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, lr):\n    model = GradientBoostingClassifier(learning_rate=lr, n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'Tiny steps with few trees barely move, so the model underfits. Tune learning_rate and n_estimators together.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 20 */
  { topic: 'trees', id: 'trees-20', title: 'Tree vs forest vs boosting',
    idea: 'All models share fit and score, so you can loop over a dict of them. max(d, key=d.get) gives the best key.',
    brief: 'Fit the three models in the starter on X, y and score each on the test pair. Return the best name (str). On a tie, the first wins.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test):\n    # in this order, all with random_state=0:\n    # "tree": DecisionTreeClassifier\n    # "forest": RandomForestClassifier(n_estimators=50)\n    # "boosting": GradientBoostingClassifier(n_estimators=50)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '"boosting"' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '"boosting"', name: '0.88 vs 0.88 vs 0.91' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '"forest"', name: 'the forest wins here' },
      { call: 'solution(X3tr, y3tr, X3te, y3te)', expect: '"tree"', name: 'sometimes the plain tree wins' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '"tree"', name: 'all tie at 1.0: first in order wins' },
      { call: 'solution(X6tr, y6tr, X6te, y6te)', expect: '"forest"', name: 'forest and boosting tie: forest comes first', hidden: true }
    ],
    hint: 'scores[name] = model.score(X_test, y_test), then max(scores, key=scores.get)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test):\n    models = {\n        "tree": DecisionTreeClassifier(random_state=0),\n        "forest": RandomForestClassifier(n_estimators=50, random_state=0),\n        "boosting": GradientBoostingClassifier(n_estimators=50, random_state=0),\n    }\n    scores = {}\n    for name, model in models.items():\n        model.fit(X, y)\n        scores[name] = model.score(X_test, y_test)\n    return max(scores, key=scores.get)\n',
    walk: 'max with key=scores.get returns the key with the top value, and the first one on a tie. Ensembles do not always win, so measure.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 21 */
  { topic: 'trees', id: 'trees-21', title: 'Capstone: an importance table',
    idea: 'Pair a forest\'s feature_importances_ with the feature names in a DataFrame, biggest first.',
    brief: 'Fit RandomForestClassifier(n_estimators=100, random_state=0). Return a DataFrame of feature and importance (3 dp), biggest first, index reset.',
    fn: 'solution', sig: 'def solution(X, y, names)',
    starter: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, names):\n    # names: one feature name per column of X\n    # columns: feature, importance\n    pass\n',
    setup: DATA + '\n' +
      'names = ["f0", "f1", "f2", "f3", "f4", "f5"]\n' +
      'names2 = ["a", "b", "c", "d", "e"]\n' +
      'exp20 = pd.DataFrame({"feature": ["f5", "f1", "f2", "f3", "f0", "f4"], "importance": [0.271, 0.201, 0.168, 0.161, 0.138, 0.060]})\n' +
      'exp20b = pd.DataFrame({"feature": ["a", "e", "b", "d", "c"], "importance": [0.537, 0.154, 0.151, 0.096, 0.063]})',
    examples: [{ in: 'solution(X, y, names)', out: 'exp20' }],
    tests: [
      { call: 'solution(X, y, names)', expect: 'exp20' },
      { call: 'list(solution(X, y, names).columns)', expect: '["feature", "importance"]', name: 'column names' },
      { call: 'solution(Xs, ys, ["only"])', expect: 'pd.DataFrame({"feature": ["only"], "importance": [1.0]})', name: 'a single feature' },
      { call: 'solution(X2, y2, names2)', expect: 'exp20b', name: 'second data set', hidden: true }
    ],
    hint: 'sort_values("importance", ascending=False).reset_index(drop=True)',
    solution: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, names):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    df = pd.DataFrame({"feature": names, "importance": model.feature_importances_.round(3)})\n    df = df.sort_values("importance", ascending=False)\n    return df.reset_index(drop=True)\n',
    walk: 'feature_importances_ lines up with the columns of X, so pairing it with names labels each number. Round before you sort.',
    complexity: 'O(trees * n log n * features)',
    capstone: true }

  );
})();
