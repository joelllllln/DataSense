/* scikit-learn Trainer — topic "cv": Validation & tuning (22 lessons, one small step each). */
(function () {
  window.LESSONS = window.LESSONS || [];
  var S = 'from sklearn.datasets import make_classification, make_regression, make_moons\n' +
    'from sklearn.linear_model import LogisticRegression, LinearRegression, Ridge\n' +
    'from sklearn.neighbors import KNeighborsClassifier\n' +
    'from sklearn.tree import DecisionTreeClassifier\n' +
    'X, y = make_classification(n_samples=200, random_state=0)\n' +
    'X2, y2 = make_classification(n_samples=200, random_state=1)\n' +
    'Xi, yi = make_classification(n_samples=200, weights=[0.8, 0.2], random_state=0)\n' +
    'lr = LogisticRegression(max_iter=1000)\n' +
    'knn = KNeighborsClassifier()\n' +
    'dt = DecisionTreeClassifier(random_state=0)\n';
  var R = 'Xr, yr = make_regression(n_samples=200, n_features=5, noise=10, random_state=0)\n' +
    'Xr2, yr2 = make_regression(n_samples=100, n_features=3, noise=5, random_state=1)\n';
  // Extra data for the two capstones: curved classes where KNN beats a straight line.
  var CAP = 'from sklearn.datasets import make_circles\n' +
    'Xm, ym = make_moons(n_samples=200, noise=0.25, random_state=0)\n' +
    'X3, y3 = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=3)\n' +
    'Xc, yc = make_circles(n_samples=200, noise=0.1, factor=0.5, random_state=0)\n';
  // Capstone starter: imports, the split and the two searches as comments.
  var CAP_START = 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n' +
    '    # split: train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n' +
    '    # search 1: GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [3, 5, 7]}, cv=5)\n' +
    '    # search 2: GridSearchCV(LogisticRegression(max_iter=1000), {"C": [0.1, 1, 10]}, cv=5)\n' +
    '    # your code here\n    pass\n';
  var CAP_BUILD = 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n' +
    '    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n' +
    '    gs_knn = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [3, 5, 7]}, cv=5)\n' +
    '    gs_knn.fit(X_train, y_train)\n' +
    '    gs_lr = GridSearchCV(LogisticRegression(max_iter=1000), {"C": [0.1, 1, 10]}, cv=5)\n' +
    '    gs_lr.fit(X_train, y_train)\n' +
    '    best = gs_knn if gs_knn.best_score_ >= gs_lr.best_score_ else gs_lr\n';
  window.LESSONS.push(

  { topic: 'cv', id: 'cv-01', title: 'cross_val_score: five scores',
    idea: 'One split gives one lucky score. cross_val_score(model, X, y, cv=5) trains and tests 5 times and gives 5 scores.',
    brief: 'Run cross_val_score(model, X, y, cv=5). Return the 5 scores as a list of floats, rounded to 2.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '[0.98, 0.95, 0.95, 0.9, 0.88]' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '[0.98, 0.95, 0.95, 0.9, 0.88]', tol: 0.011 },
      { call: 'solution(dt, X, y)', expect: '[0.92, 0.95, 0.88, 0.98, 0.9]', name: 'decision tree', tol: 0.011 },
      { call: 'len(solution(lr, X2, y2))', expect: '5', name: 'five scores' },
      { call: 'solution(lr, Xi, yi)', expect: '[0.95, 0.92, 0.95, 0.82, 0.9]', name: 'imbalanced data', hidden: true, tol: 0.011 },
      { call: 'solution(lr, X2, y2)', expect: '[0.88, 0.92, 0.78, 0.8, 0.8]', name: 'other data', hidden: true, tol: 0.011 }
    ],
    hint: 'cross_val_score(...) gives an array: use .round(2).tolist()',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return scores.round(2).tolist()\n',
    walk: 'The rows are cut into 5 folds. Each fold is the test set once while the model trains on the other 4.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-02', title: 'Mean of the fold scores',
    idea: 'scores.mean() turns the 5 fold scores into one number: the model quality you report.',
    brief: 'Run cross_val_score(model, X, y, cv=5). Return the mean score as a float, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '0.93' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '0.93' },
      { call: 'solution(dt, X, y)', expect: '0.925', name: 'decision tree' },
      { call: 'solution(knn, X, y)', expect: '0.89', name: 'KNN' },
      { call: 'isinstance(solution(lr, X, y), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(lr, Xi, yi)', expect: '0.91', name: 'imbalanced data', hidden: true },
      { call: 'solution(lr, X2, y2)', expect: '0.835', name: 'other data', hidden: true }
    ],
    hint: 'round(float(scores.mean()), 3)',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return round(float(scores.mean()), 3)\n',
    walk: 'The mean uses all 5 test folds, so it is steadier than any single split.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-03', title: 'Spread of the fold scores',
    idea: 'scores.std() says how far the fold scores spread out. A big spread means one split could mislead you.',
    brief: 'Run cross_val_score(model, X, y, cv=5). Return the std of the scores as a float, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '0.037' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '0.037' },
      { call: 'solution(dt, X, y)', expect: '0.035', name: 'decision tree' },
      { call: 'solution(knn, X, y)', expect: '0.046', name: 'KNN' },
      { call: 'solution(lr, X2, y2) >= 0', expect: 'True', name: 'never negative' },
      { call: 'solution(lr, Xi, yi)', expect: '0.046', name: 'imbalanced data', hidden: true },
      { call: 'solution(lr, X2, y2)', expect: '0.056', name: 'other data', hidden: true }
    ],
    hint: 'round(float(scores.std()), 3)',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return round(float(scores.std()), 3)\n',
    walk: 'A mean of 0.93 with std 0.04 means one split could easily show 0.89 or 0.97. Report the mean and the std.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-04', title: 'KFold: shuffle the rows first',
    idea: 'cv=5 cuts the rows in their current order. KFold(n_splits=5, shuffle=True, random_state=0) shuffles first.',
    brief: 'Pass KFold(n_splits=5, shuffle=True, random_state=0) as cv= to cross_val_score. Return the scores as a list of floats, rounded to 2.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    # cv = KFold(...)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '[0.92, 1.0, 0.9, 0.88, 0.9]' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '[0.92, 1.0, 0.9, 0.88, 0.9]', tol: 0.011 },
      { call: 'solution(dt, X, y)', expect: '[0.85, 0.92, 0.88, 0.9, 0.8]', name: 'decision tree', tol: 0.011 },
      { call: 'solution(lr, X, y) == solution(lr, X, y)', expect: 'True', name: 'same folds every call' },
      { call: 'solution(dt, X2, y2)', expect: '[0.88, 0.68, 0.8, 0.9, 0.8]', name: 'tree, other data', hidden: true, tol: 0.011 },
      { call: 'solution(lr, X2, y2)', expect: '[0.82, 0.85, 0.8, 0.82, 0.62]', name: 'other data', hidden: true, tol: 0.011 }
    ],
    hint: 'cross_val_score(model, X, y, cv=cv), where cv is your KFold',
    solution: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    cv = KFold(n_splits=5, shuffle=True, random_state=0)\n    scores = cross_val_score(model, X, y, cv=cv)\n    return scores.round(2).tolist()\n',
    walk: 'Shuffling matters when the rows are sorted, e.g. by date. random_state gives the same folds every call.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-05', title: 'KFold.split: see the folds',
    idea: 'kf.split(X) gives one (train_index, test_index) pair per fold, so you can loop over the folds.',
    brief: 'Loop over KFold(n_splits=n).split(X). Return the size of each test fold as a list of ints.',
    fn: 'solution', sig: 'def solution(X, n)',
    starter: 'from sklearn.model_selection import KFold\n\ndef solution(X, n):\n    # for train_index, test_index in KFold(n_splits=n).split(X): ...\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(X, 5)', out: '[40, 40, 40, 40, 40]' }, { in: 'solution(X[:10], 3)', out: '[4, 3, 3]' }],
    tests: [
      { call: 'solution(X, 5)', expect: '[40, 40, 40, 40, 40]' },
      { call: 'solution(X[:10], 3)', expect: '[4, 3, 3]', name: 'uneven folds' },
      { call: 'solution(X, 2)', expect: '[100, 100]', name: 'two folds' },
      { call: 'solution(np.zeros((203, 2)), 5)', expect: '[41, 41, 41, 40, 40]', name: '203 rows', hidden: true },
      { call: 'sum(solution(X2, 7))', expect: '200', name: 'test folds cover every row', hidden: true }
    ],
    hint: 'Inside the loop: sizes.append(len(test_index))',
    solution: 'from sklearn.model_selection import KFold\n\ndef solution(X, n):\n    sizes = []\n    for train_index, test_index in KFold(n_splits=n).split(X):\n        sizes.append(int(len(test_index)))\n    return sizes\n',
    walk: 'Every row is in exactly one test fold. If the rows do not divide evenly, the first folds get one extra row.',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-06', title: 'StratifiedKFold keeps the class mix',
    idea: 'StratifiedKFold(n_splits=5) gives every fold the same mix of classes as y. Its split needs y.',
    brief: 'Take the first fold of StratifiedKFold(n_splits=5).split(X, y). Return the share of class 1 in its test rows (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import StratifiedKFold\n\ndef solution(X, y):\n    # for train_index, test_index in skf.split(X, y): ...\n    # your code here\n    pass\n',
    setup: S + 'order = np.argsort(y, kind="stable")\nXs, ys = X[order], y[order]\nXw, yw = make_classification(n_samples=300, weights=[0.9, 0.1], random_state=2)\n',
    examples: [{ in: 'solution(X, y)', out: '0.5' }, { in: 'solution(Xs, ys)  # rows sorted by class: plain KFold would give 0.0 here', out: '0.5' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.5' },
      { call: 'solution(Xs, ys)', expect: '0.5', name: 'rows sorted by class' },
      { call: 'solution(Xi, yi)', expect: '0.2', name: 'imbalanced classes' },
      { call: 'solution(Xw, yw)', expect: '0.1', name: '300 rows, 10 percent positives', hidden: true },
      { call: 'solution(Xi[::-1], yi[::-1])', expect: '0.2', name: 'imbalanced, reversed', hidden: true }
    ],
    hint: 'Return inside the for loop, so only the first fold is used.',
    solution: 'from sklearn.model_selection import StratifiedKFold\n\ndef solution(X, y):\n    skf = StratifiedKFold(n_splits=5)\n    for train_index, test_index in skf.split(X, y):\n        return round(float(y[test_index].mean()), 2)\n',
    walk: 'On rows sorted by class, plain KFold can put only zeros in a fold. StratifiedKFold spreads both classes over every fold.',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-07', title: 'scoring: pick the metric',
    idea: 'cross_val_score uses accuracy by default. scoring= picks another metric by name, e.g. scoring="f1".',
    brief: 'Run cross_val_score with cv=5 and scoring="f1". Return the mean F1 as a float, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5, scoring=...)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '0.934' }, { in: 'solution(lr, Xi, yi)  # accuracy here is 0.91', out: '0.784' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '0.934' },
      { call: 'solution(dt, X, y)', expect: '0.925', name: 'decision tree' },
      { call: 'solution(lr, Xi, yi)', expect: '0.784', name: 'imbalanced: F1 is lower than accuracy' },
      { call: 'solution(knn, X, y)', expect: '0.896', name: 'KNN', hidden: true },
      { call: 'solution(dt, Xi, yi)', expect: '0.74', name: 'tree, imbalanced', hidden: true }
    ],
    hint: 'Add scoring="f1" to the call, then take .mean().',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5, scoring="f1")\n    return round(float(scores.mean()), 3)\n',
    walk: 'On imbalanced data, accuracy can look fine while F1 is low. So choose the metric on purpose.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-08', title: 'Error metrics come out negative',
    idea: 'Scores are always "bigger is better", so errors are negated: scoring="neg_mean_squared_error".',
    brief: 'Run cross_val_score with cv=5 and scoring="neg_mean_squared_error". Return the mean MSE as a positive float, rounded to 2.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5, scoring=...)\n    # your code here\n    pass\n',
    setup: S + R,
    examples: [{ in: 'solution(LinearRegression(), Xr, yr)', out: '115.38' }],
    tests: [
      { call: 'solution(LinearRegression(), Xr, yr)', expect: '115.38' },
      { call: 'solution(Ridge(alpha=1.0), Xr, yr)', expect: '116.26', name: 'ridge' },
      { call: 'solution(LinearRegression(), Xr, yr) > 0', expect: 'True', name: 'positive' },
      { call: 'solution(LinearRegression(), Xr2, yr2)', expect: '21.15', name: 'other data', hidden: true },
      { call: 'solution(Ridge(alpha=10.0), Xr2, yr2)', expect: '272.45', name: 'ridge, other data', hidden: true }
    ],
    hint: 'round(float(-scores.mean()), 2)',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")\n    return round(float(-scores.mean()), 2)\n',
    walk: 'The "neg_" prefix stores the error as a negative number, so higher is still better. Flip the sign back to report it.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-09', title: 'cross_validate returns a dict',
    idea: 'cross_validate(model, X, y, cv=5) runs the same folds but returns a dict of arrays, with key "test_score".',
    brief: 'Run cross_validate(model, X, y, cv=5). Return the mean of res["test_score"] as a float, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # res = cross_validate(model, X, y, cv=5)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '0.93' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '0.93' },
      { call: 'solution(dt, X, y)', expect: '0.925', name: 'decision tree' },
      { call: 'solution(knn, X, y)', expect: '0.89', name: 'KNN' },
      { call: 'solution(lr, Xi, yi)', expect: '0.91', name: 'imbalanced data', hidden: true },
      { call: 'solution(lr, X2, y2)', expect: '0.835', name: 'other data', hidden: true }
    ],
    hint: 'res["test_score"] is the array of 5 scores.',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5)\n    return round(float(res["test_score"].mean()), 3)\n',
    walk: 'Same folds as cross_val_score, so the same mean. The dict can also hold fit times and more metrics.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-10', title: 'Several metrics at once',
    idea: 'cross_validate takes a list, e.g. scoring=["accuracy", "f1"]. Each metric gets its own key "test_<name>".',
    brief: 'Run cross_validate with cv=5 and scoring=metrics (a list of names). Return the mean test score of each metric, in order (list of floats, rounded to 3).',
    fn: 'solution', sig: 'def solution(model, X, y, metrics)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y, metrics):\n    # res = cross_validate(model, X, y, cv=5, scoring=metrics)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, ["accuracy", "f1"])', out: '[0.93, 0.934]' }],
    tests: [
      { call: 'solution(lr, X, y, ["accuracy", "f1"])', expect: '[0.93, 0.934]' },
      { call: 'solution(dt, X, y, ["accuracy", "f1"])', expect: '[0.925, 0.925]', name: 'decision tree' },
      { call: 'solution(lr, Xi, yi, ["accuracy", "f1"])', expect: '[0.91, 0.784]', name: 'imbalanced: accuracy and F1 disagree' },
      { call: 'solution(lr, X, y, ["precision", "recall"])', expect: '[0.907, 0.97]', name: 'precision and recall' },
      { call: 'solution(lr, X, y, ["f1"])', expect: '[0.934]', name: 'one metric', hidden: true },
      { call: 'solution(dt, Xi, yi, ["accuracy", "f1"])', expect: '[0.895, 0.74]', name: 'tree, imbalanced', hidden: true }
    ],
    hint: '[res["test_" + m].mean() for m in metrics], then round each',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y, metrics):\n    res = cross_validate(model, X, y, cv=5, scoring=metrics)\n    return [round(float(res["test_" + m].mean()), 3) for m in metrics]\n',
    walk: 'All metrics come from the same folds, so they are fair to compare. One run, many scores.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-11', title: 'return_train_score: spot overfitting',
    idea: 'return_train_score=True also scores each fold on its own training rows. They land in res["train_score"].',
    brief: 'Run cross_validate with cv=5 and return_train_score=True. Return mean train score minus mean test score (float, rounded to 3).',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # res = cross_validate(model, X, y, cv=5, return_train_score=True)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(dt, X, y)', out: '0.075' }, { in: 'solution(lr, X, y)', out: '0.025' }],
    tests: [
      { call: 'solution(dt, X, y)', expect: '0.075', name: 'tree overfits' },
      { call: 'solution(lr, X, y)', expect: '0.025', name: 'logistic regression' },
      { call: 'solution(KNeighborsClassifier(n_neighbors=1), X, y)', expect: '0.18', name: '1-NN: train score is 1.0' },
      { call: 'solution(dt, X, y) > solution(lr, X, y)', expect: 'True', name: 'bigger gap for the tree' },
      { call: 'solution(DecisionTreeClassifier(max_depth=1, random_state=0), X, y)', expect: '0.03', name: 'stump: small gap', hidden: true }
    ],
    hint: 'res["train_score"].mean() - res["test_score"].mean()',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5, return_train_score=True)\n    return round(float(res["train_score"].mean() - res["test_score"].mean()), 3)\n',
    walk: 'A big gap means the model memorises its training rows instead of learning. 1-NN is the extreme case.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-12', title: 'cross_val_predict: fair predictions',
    idea: 'cross_val_predict(model, X, y, cv=5) gives one prediction per row, from a model that never saw that row.',
    brief: 'Get predictions with cross_val_predict(model, X, y, cv=5). Return their accuracy_score against y (float, rounded to 3).',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_predict\nfrom sklearn.metrics import accuracy_score\n\ndef solution(model, X, y):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '0.93' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '0.93' },
      { call: 'solution(dt, X, y)', expect: '0.925', name: 'decision tree' },
      { call: 'solution(dt, X2, y2)', expect: '0.79', name: 'tree, other data' },
      { call: 'solution(lr, X2, y2)', expect: '0.835', name: 'other data', hidden: true },
      { call: 'solution(lr, Xi, yi)', expect: '0.91', name: 'imbalanced', hidden: true }
    ],
    hint: 'accuracy_score(y, pred), where pred comes from cross_val_predict',
    solution: 'from sklearn.model_selection import cross_val_predict\nfrom sklearn.metrics import accuracy_score\n\ndef solution(model, X, y):\n    pred = cross_val_predict(model, X, y, cv=5)\n    return round(float(accuracy_score(y, pred)), 3)\n',
    walk: 'Each fold model predicts only its own test rows. Use the predictions for a confusion matrix or to study the errors.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-13', title: 'GridSearchCV: try every setting',
    idea: 'GridSearchCV(model, param_grid, cv=5) cross-validates every setting in the grid. best_params_ is the winner.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X, y. Return best_params_ (dict).',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', out: "{'C': 0.01}" }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', expect: "{'C': 0.01}" },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]})', expect: "{'max_depth': 3}", name: 'tree depth' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]})', expect: "{'n_neighbors': 15}", name: 'KNN' },
      { call: 'solution(dt, X, y, {"max_depth": [2, 4], "min_samples_leaf": [1, 10]})', expect: "{'max_depth': 4, 'min_samples_leaf': 1}", name: 'two parameters', hidden: true }
    ],
    hint: 'gs = GridSearchCV(model, param_grid, cv=5), then gs.fit(X, y)',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'Grid keys are model arguments, and the values are lists to try. The winner has the highest mean fold score.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-14', title: 'best_score_: how good is the winner',
    idea: 'gs.best_score_ is the mean cross-validation score of the winning setting.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X, y. Return best_score_ as a float, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # gs = GridSearchCV(model, param_grid, cv=5).fit(X, y)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', out: '0.935' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', expect: '0.935' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]})', expect: '0.93', name: 'tree' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]})', expect: '0.92', name: 'KNN' },
      { call: 'solution(lr, X2, y2, {"C": [0.01, 1, 100]})', expect: '0.86', name: 'other data', hidden: true }
    ],
    hint: 'round(float(gs.best_score_), 3)',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return round(float(gs.best_score_), 3)\n',
    walk: 'It is a bit optimistic, because the setting was picked to make it high. A held-out test set gives an honest number.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-15', title: 'best_estimator_: the model to use',
    idea: 'gs.best_estimator_ is the winning model, refit on all of X and y. It predicts like any fitted model.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X, y. Predict X_new with best_estimator_. Return a list of ints.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid, X_new)',
    starter: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid, X_new):\n    # gs = GridSearchCV(model, param_grid, cv=5).fit(X, y)\n    # your code here\n    pass\n',
    setup: S + 'Xn = X[:5]\n',
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]}, Xn)', out: '[0, 0, 1, 0, 1]' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]}, Xn)', expect: '[0, 0, 1, 0, 1]' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]}, X[-5:])', expect: '[0, 1, 0, 1, 1]', name: 'tree' },
      { call: 'len(solution(lr, X, y, {"C": [0.01, 1, 100]}, X[:7]))', expect: '7', name: 'one prediction per row' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]}, Xn)', expect: '[0, 0, 1, 0, 1]', name: 'KNN', hidden: true },
      { call: 'solution(lr, X2, y2, {"C": [0.01, 1, 100]}, X2[:5])', expect: '[1, 0, 1, 1, 0]', name: 'other data', hidden: true }
    ],
    hint: '[int(p) for p in gs.best_estimator_.predict(X_new)]',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid, X_new):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    pred = gs.best_estimator_.predict(X_new)\n    return [int(p) for p in pred]\n',
    walk: 'It was refit on all rows with the best setting, so it is the model you would ship. gs.predict does the same.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-16', title: 'Grid over a Pipeline: step__param',
    idea: 'In a Pipeline, a step\'s parameter is named "step__param". For the step "model", C is "model__C".',
    brief: 'Grid-search C of the "model" step over the list Cs, with cv=5. Use the pipeline in the starter. Return best_params_ (dict).',
    fn: 'solution', sig: 'def solution(X, y, Cs)',
    starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X, y, Cs):\n    # pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression(max_iter=1000))])\n    # your code here\n    pass\n',
    setup: S + 'Xm, ym = make_moons(n_samples=200, noise=0.25, random_state=0)\n',
    examples: [{ in: 'solution(X, y, [0.01, 1, 100])', out: "{'model__C': 0.01}" }],
    tests: [
      { call: 'solution(X, y, [0.01, 1, 100])', expect: "{'model__C': 0.01}" },
      { call: 'solution(X, y, [0.001, 0.1, 10])', expect: "{'model__C': 0.1}", name: 'other grid' },
      { call: 'list(solution(X, y, [1]).keys())', expect: "['model__C']", name: 'key name' },
      { call: 'solution(X2, y2, [0.01, 1, 100])', expect: "{'model__C': 100}", name: 'other data', hidden: true },
      { call: 'solution(Xm, ym, [0.01, 1, 100])', expect: "{'model__C': 0.01}", name: 'moons', hidden: true }
    ],
    hint: 'GridSearchCV(pipe, {"model__C": Cs}, cv=5)',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X, y, Cs):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression(max_iter=1000))])\n    gs = GridSearchCV(pipe, {"model__C": Cs}, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'The scaler is refit inside each training fold, so no test fold leaks into the scaling.',
    complexity: 'O(len(Cs) x 5 x fit)' },

  { topic: 'cv', id: 'cv-17', title: 'cv_results_: every setting\'s score',
    idea: 'gs.cv_results_ is a dict of arrays with one entry per setting. "mean_test_score" holds their mean scores.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X, y. Return cv_results_["mean_test_score"] as a list of floats, rounded to 3.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # gs = GridSearchCV(model, param_grid, cv=5).fit(X, y)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', out: '[0.935, 0.94, 0.93, 0.895, 0.895]' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', expect: '[0.935, 0.94, 0.93, 0.895, 0.895]', tol: 0.0011 },
      { call: 'solution(dt, X, y, {"max_depth": [1, 2, 3]})', expect: '[0.92, 0.925, 0.93]', name: 'tree', tol: 0.0011 },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]})', expect: '[0.82, 0.89, 0.92]', name: 'KNN', tol: 0.0011 },
      { call: 'len(solution(lr, X, y, {"C": [0.01, 1, 100]}))', expect: '3', name: 'one score per setting' },
      { call: 'solution(lr, X2, y2, {"C": [0.001, 0.1, 10]})', expect: '[0.805, 0.83, 0.83]', name: 'other data', hidden: true, tol: 0.0011 }
    ],
    hint: 'gs.cv_results_["mean_test_score"].round(3).tolist()',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return gs.cv_results_["mean_test_score"].round(3).tolist()\n',
    walk: 'One score per setting, in grid order. It shows how close the losers came to the winner.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-18', title: 'cv_results_ as a DataFrame',
    idea: 'pd.DataFrame(gs.cv_results_) gives one row per setting. Sort by "rank_test_score" to put the best first.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5). Put cv_results_ in a DataFrame, sort by rank_test_score. Return the top 3 "params" (list of dicts).',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # res = pd.DataFrame(gs.cv_results_)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', out: '[{"C": 0.1}, {"C": 0.01}, {"C": 1}]' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', expect: '[{"C": 0.1}, {"C": 0.01}, {"C": 1}]' },
      { call: 'solution(lr, X, y, {"C": [0.001, 0.1, 10]})', expect: '[{"C": 0.1}, {"C": 0.001}, {"C": 10}]', name: 'grid of exactly 3' },
      { call: 'len(solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]}))', expect: '3', name: 'three rows' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 2, 3]})', expect: '[{"max_depth": 3}, {"max_depth": 2}, {"max_depth": 1}]', name: 'tree', hidden: true },
      { call: 'solution(lr, X2, y2, {"C": [0.003, 0.03, 0.3, 3, 30]})', expect: '[{"C": 0.03}, {"C": 0.003}, {"C": 30}]', name: 'other data', hidden: true }
    ],
    hint: 'res.sort_values("rank_test_score")["params"].head(3).tolist()',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    res = pd.DataFrame(gs.cv_results_)\n    return res.sort_values("rank_test_score")["params"].head(3).tolist()\n',
    walk: 'Rank 1 is the best setting. The params column says which setting each row is.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-19', title: 'RandomizedSearchCV: try only some',
    idea: 'RandomizedSearchCV tries only n_iter random settings from the grid. Much faster when the grid is big.',
    brief: 'Fit RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0) on X, y. Return best_params_ (dict).',
    fn: 'solution', sig: 'def solution(model, X, y, param_distributions)',
    starter: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y, param_distributions):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]})', out: "{'min_samples_leaf': 5, 'max_depth': 6}" }],
    tests: [
      { call: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]})', expect: "{'min_samples_leaf': 5, 'max_depth': 6}", name: '40 settings, 5 tried' },
      { call: 'solution(lr, X, y, {"C": [0.001, 0.01, 0.1, 1, 10, 100, 1000]})', expect: "{'C': 0.1}", name: 'one parameter' },
      { call: 'sorted(solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]}).keys())', expect: "['max_depth', 'min_samples_leaf']", name: 'both keys present' },
      { call: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10], "criterion": ["gini", "entropy"]})', expect: "{'min_samples_leaf': 5, 'max_depth': 8, 'criterion': 'gini'}", name: '80 settings, 5 tried', hidden: true }
    ],
    hint: 'Like GridSearchCV, plus n_iter=5 and random_state=0.',
    solution: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y, param_distributions):\n    rs = RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0)\n    rs.fit(X, y)\n    return rs.best_params_\n',
    walk: 'You may miss the exact best, but you can search big spaces fast. best_params_ and the rest work as before.',
    complexity: 'O(n_iter x 5 x fit)' },

  { topic: 'cv', id: 'cv-20', title: 'Tune on train, score on test',
    idea: 'For an honest score, run the search on the train part only. Then call gs.score on the test part.',
    brief: 'Split as in the starter. Fit GridSearchCV(model, param_grid, cv=5) on the train part. Return gs.score on the test part (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'from sklearn.model_selection import train_test_split, GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', out: '0.92' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', expect: '0.92' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]})', expect: '0.9', name: 'tree' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]})', expect: '0.92', name: 'KNN' },
      { call: 'solution(lr, X2, y2, {"C": [0.01, 1, 100]})', expect: '0.84', name: 'other data', hidden: true },
      { call: 'solution(lr, Xi, yi, {"C": [0.01, 1, 100]})', expect: '0.88', name: 'imbalanced', hidden: true }
    ],
    hint: 'gs.fit(X_train, y_train), then gs.score(X_test, y_test)',
    solution: 'from sklearn.model_selection import train_test_split, GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X_train, y_train)\n    return round(float(gs.score(X_test, y_test)), 2)\n',
    walk: 'Cross-validation picks the setting, and the untouched test rows judge it. This is the number to report.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-21', title: 'Capstone: pick the better model',
    idea: 'To choose between two models, tune each one on the train part. The higher best_score_ wins.',
    brief: 'Split, then run both grid searches from the starter on the train part. Return the class name of the winner (str). KNN wins ties.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: CAP_START,
    setup: S + CAP,
    examples: [{ in: 'solution(X, y)', out: '"LogisticRegression"' }, { in: 'solution(Xm, ym)', out: '"KNeighborsClassifier"' }],
    tests: [
      { call: 'solution(X, y)', expect: '"LogisticRegression"' },
      { call: 'solution(Xm, ym)', expect: '"KNeighborsClassifier"', name: 'moons: KNN wins' },
      { call: 'type(solution(X, y)) is str', expect: 'True', name: 'plain str' },
      { call: 'solution(X2, y2)', expect: '"LogisticRegression"', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: '"LogisticRegression"', name: 'four features', hidden: true },
      { call: 'solution(Xc, yc)', expect: '"KNeighborsClassifier"', name: 'circles: KNN wins', hidden: true }
    ],
    hint: 'type(best.best_estimator_).__name__',
    solution: CAP_BUILD + '    return type(best.best_estimator_).__name__\n',
    walk: 'Both models are tuned and compared on train rows only, so the test set stays clean. Curved data favours KNN.',
    complexity: 'O(6 x 5 x fit)', capstone: true },

  { topic: 'cv', id: 'cv-22', title: 'Capstone: test the winner',
    idea: 'Score only the winning search on the test part. Picking the winner never saw those rows.',
    brief: 'Split, tune both models on train (see the starter), and pick the higher best_score_ (KNN wins ties). Return its test accuracy (float, rounded to 2).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: CAP_START,
    setup: S + CAP,
    examples: [{ in: 'solution(X, y)', out: '0.9' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.9' },
      { call: 'solution(Xm, ym)', expect: '0.9', name: 'moons' },
      { call: 'isinstance(solution(X, y), float)', expect: 'True', name: 'returns a float' },
      { call: 'solution(X2, y2)', expect: '0.8', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: '0.92', name: 'four features', hidden: true },
      { call: 'solution(Xc, yc)', expect: '1.0', name: 'circles', hidden: true }
    ],
    hint: 'round(float(best.score(X_test, y_test)), 2)',
    solution: CAP_BUILD + '    return round(float(best.score(X_test, y_test)), 2)\n',
    walk: 'The test rows judge only the winner, and the choice never looked at them. That keeps the number honest.',
    complexity: 'O(6 x 5 x fit)', capstone: true }

  );
})();
