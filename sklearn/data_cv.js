/* scikit-learn Trainer — topic "cv": Validation & tuning (16 lessons). */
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
  window.LESSONS.push(

  { topic: 'cv', id: 'cv-01', title: 'cross_val_score: five scores, not one',
    idea: 'One train/test split gives one score, and that score depends on luck. cross_val_score(model, X, y, cv=5) splits the data into 5 folds, fits 5 times (each fold is the test set once) and returns an array of 5 scores.',
    brief: 'You get an unfitted classifier model, features X and labels y. Run 5-fold cross-validation with cross_val_score(model, X, y, cv=5). Return the 5 fold scores as a list of floats, each rounded to 2 decimals (call .round(2) on the array, then .tolist()).',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: '[0.98, 0.95, 0.95, 0.9, 0.88]' }],
    tests: [
      { call: 'solution(lr, X, y)', expect: '[0.98, 0.95, 0.95, 0.9, 0.88]', tol: 0.011 },
      { call: 'solution(dt, X, y)', expect: '[0.92, 0.95, 0.88, 0.98, 0.9]', name: 'decision tree', tol: 0.011 },
      { call: 'len(solution(lr, X2, y2))', expect: '5', name: 'five folds' },
      { call: 'solution(lr, Xi, yi)', expect: '[0.95, 0.92, 0.95, 0.82, 0.9]', name: 'imbalanced data', hidden: true, tol: 0.011 },
      { call: 'solution(lr, X2, y2)', expect: '[0.88, 0.92, 0.78, 0.8, 0.8]', name: 'other data', hidden: true, tol: 0.011 }
    ],
    hint: 'cross_val_score returns a NumPy array; round it and turn it into a list.',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return scores.round(2).tolist()\n',
    walk: 'cross_val_score clones the model, fits it on 4 folds and scores it on the 5th, five times. You never call fit yourself. The 5 numbers show how much the score moves from fold to fold, which one split can never show.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-02', title: 'Mean and spread of the fold scores',
    idea: 'The array of fold scores is usually summarised by two numbers: scores.mean() is the estimate of the model quality, scores.std() says how much it varies between folds.',
    brief: 'Run cross_val_score(model, X, y, cv=5) as before. Return a dict with two keys: "mean" is the mean of the scores and "std" is their standard deviation (the default numpy std), both as floats rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: "{'mean': 0.93, 'std': 0.037}" }],
    tests: [
      { call: 'solution(lr, X, y)', expect: "{'mean': 0.93, 'std': 0.037}" },
      { call: 'solution(dt, X, y)', expect: "{'mean': 0.925, 'std': 0.035}", name: 'decision tree' },
      { call: 'sorted(solution(lr, X2, y2).keys())', expect: "['mean', 'std']", name: 'two keys' },
      { call: 'solution(lr, Xi, yi)', expect: "{'mean': 0.91, 'std': 0.046}", name: 'imbalanced data', hidden: true },
      { call: 'solution(lr, X2, y2)', expect: "{'mean': 0.835, 'std': 0.056}", name: 'other data', hidden: true }
    ],
    hint: 'scores.mean() and scores.std() are numpy floats; wrap them in float() and round(..., 3).',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return {"mean": round(float(scores.mean()), 3), "std": round(float(scores.std()), 3)}\n',
    walk: 'The mean is the number you report. The std is the honesty check: a mean of 0.93 with std 0.04 means a single split could easily have shown 0.89 or 0.97. Report both.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-03', title: 'KFold: control how the folds are cut',
    idea: 'cv=5 cuts the rows into 5 blocks in their current order. KFold(n_splits=5, shuffle=True, random_state=0) is a splitter object that shuffles the rows first; pass it as cv=... to get the same folds every time.',
    brief: 'Build a KFold with n_splits=5, shuffle=True and random_state=0. Pass it to cross_val_score as the cv argument. Return the 5 fold scores as a list of floats rounded to 2 decimals (.round(2).tolist()).',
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
    hint: 'cross_val_score(model, X, y, cv=KFold(n_splits=5, shuffle=True, random_state=0))',
    solution: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    cv = KFold(n_splits=5, shuffle=True, random_state=0)\n    scores = cross_val_score(model, X, y, cv=cv)\n    return scores.round(2).tolist()\n',
    walk: 'A splitter object replaces the plain number. shuffle=True matters when the rows are in some order (by date, by class). random_state fixes the shuffle so the scores are repeatable.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-04', title: 'StratifiedKFold keeps the class balance',
    idea: 'For classification you want every fold to have the same mix of classes as the whole data. StratifiedKFold does that; plain KFold does not. A splitter\'s .split(X, y) yields (train_index, test_index) pairs.',
    brief: 'Build StratifiedKFold(n_splits=5). Take the first (train_index, test_index) pair from .split(X, y). Return the share of class 1 in that first test fold, as a float rounded to 2 decimals: y[test_index].mean().',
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
    hint: 'next(iter(skf.split(X, y))) gives the first pair; or loop and return inside the loop.',
    solution: 'from sklearn.model_selection import StratifiedKFold\n\ndef solution(X, y):\n    skf = StratifiedKFold(n_splits=5)\n    for train_index, test_index in skf.split(X, y):\n        return round(float(y[test_index].mean()), 2)\n',
    walk: 'When the rows are sorted by class, KFold puts all the zeros in the first folds and the model never sees a 1 in training. StratifiedKFold looks at y and spreads both classes over every fold. cross_val_score already uses it for classifiers when cv is a number; use it yourself when you need shuffle or a fixed random_state.',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-05', title: 'scoring: pick the metric',
    idea: 'cross_val_score uses the model\'s .score (accuracy or R2) unless you pass scoring=. Names are strings: "f1", "roc_auc", "neg_mean_squared_error". Error metrics are negated so that higher is always better.',
    brief: 'You get an unfitted regressor model and regression data X, y. Run cross_val_score with cv=5 and scoring="neg_mean_squared_error". Return the cross-validated RMSE as a positive float rounded to 2 decimals: the square root of the negated mean of the scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'import numpy as np\nfrom sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    # scores = cross_val_score(model, X, y, cv=5, scoring=...)\n    # your code here\n    pass\n',
    setup: S + 'Xr, yr = make_regression(n_samples=200, n_features=5, noise=10, random_state=0)\nXr2, yr2 = make_regression(n_samples=100, n_features=3, noise=5, random_state=1)\n',
    examples: [{ in: 'solution(LinearRegression(), Xr, yr)', out: '10.74' }],
    tests: [
      { call: 'solution(LinearRegression(), Xr, yr)', expect: '10.74' },
      { call: 'solution(Ridge(alpha=1.0), Xr, yr)', expect: '10.78', name: 'ridge' },
      { call: 'solution(LinearRegression(), Xr, yr) > 0', expect: 'True', name: 'positive' },
      { call: 'solution(LinearRegression(), Xr2, yr2)', expect: '4.6', name: 'other data', hidden: true },
      { call: 'solution(Ridge(alpha=10.0), Xr2, yr2)', expect: '16.51', name: 'ridge, other data', hidden: true }
    ],
    hint: 'np.sqrt(-scores.mean()) turns the negated MSE back into an RMSE.',
    solution: 'import numpy as np\nfrom sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")\n    return round(float(np.sqrt(-scores.mean())), 2)\n',
    walk: 'scikit-learn treats every score as "bigger is better", so a loss like MSE is stored as its negative. Flip the sign back, take the mean, then the square root. The same scoring= argument works for classification: scoring="f1" gives F1 per fold.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-06', title: 'cross_validate: several metrics at once',
    idea: 'cross_validate(model, X, y, cv=5, scoring=["accuracy", "f1"]) runs the folds once and returns a dict of arrays: test_accuracy, test_f1, fit_time, score_time.',
    brief: 'Run cross_validate with cv=5 and scoring=["accuracy", "f1"]. Return a dict {"accuracy": mean of test_accuracy, "f1": mean of test_f1}, both floats rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # res = cross_validate(model, X, y, cv=5, scoring=[...])\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y)', out: "{'accuracy': 0.93, 'f1': 0.934}" }],
    tests: [
      { call: 'solution(lr, X, y)', expect: "{'accuracy': 0.93, 'f1': 0.934}" },
      { call: 'solution(dt, X, y)', expect: "{'accuracy': 0.925, 'f1': 0.925}", name: 'decision tree' },
      { call: 'solution(lr, Xi, yi)', expect: "{'accuracy': 0.91, 'f1': 0.784}", name: 'imbalanced: accuracy and f1 disagree' },
      { call: 'sorted(solution(lr, X2, y2).keys())', expect: "['accuracy', 'f1']", name: 'two keys' },
      { call: 'solution(dt, Xi, yi)', expect: "{'accuracy': 0.895, 'f1': 0.74}", name: 'tree, imbalanced', hidden: true }
    ],
    hint: 'The result keys are "test_" plus the metric name: res["test_accuracy"], res["test_f1"].',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5, scoring=["accuracy", "f1"])\n    return {"accuracy": round(float(res["test_accuracy"].mean()), 3),\n            "f1": round(float(res["test_f1"].mean()), 3)}\n',
    walk: 'cross_val_score is cross_validate with one metric. With a list of metric names you get one test_<name> array per metric from the same folds, so the metrics are directly comparable. On the imbalanced data accuracy looks fine while F1 does not; that is why you look at more than one.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-07', title: 'return_train_score: spot overfitting',
    idea: 'cross_validate(..., return_train_score=True) also scores each fold\'s training part, in train_score. A train score far above the test score means the model memorises instead of learning.',
    brief: 'Run cross_validate with cv=5 and return_train_score=True (default scoring). Return the gap mean(train_score) - mean(test_score) as a float rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # your code here\n    pass\n',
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
    walk: 'A 1-nearest-neighbour model scores 1.0 on its own training rows (each row is its own neighbour) but much less on new rows: a big gap. Logistic regression has a small gap. The gap, not the train score alone, tells you about overfitting.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-08', title: 'cross_val_predict: out-of-fold predictions',
    idea: 'cross_val_predict(model, X, y, cv=5) returns one prediction per row, each made by a model that did not see that row in training. That gives you an honest prediction for every sample.',
    brief: 'Get out-of-fold predictions with cross_val_predict(model, X, y, cv=5). Return their accuracy against y (accuracy_score) as a float rounded to 3 decimals.',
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
    hint: 'pred = cross_val_predict(model, X, y, cv=5); then accuracy_score(y, pred).',
    solution: 'from sklearn.model_selection import cross_val_predict\nfrom sklearn.metrics import accuracy_score\n\ndef solution(model, X, y):\n    pred = cross_val_predict(model, X, y, cv=5)\n    return round(float(accuracy_score(y, pred)), 3)\n',
    walk: 'Each fold\'s model predicts only its own test fold; stitched together you get a prediction for every row. The accuracy equals the mean of the cross_val_score folds here because the folds are equal in size. The real use is the predictions themselves: confusion matrices, error analysis, stacking.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-09', title: 'Loop over KFold.split yourself',
    idea: 'When the helpers do not fit your need, loop over the splitter yourself: for train_index, test_index in KFold(n_splits=k).split(X). Each iteration gives index arrays you can use to slice X and y.',
    brief: 'Loop over KFold(n_splits=n).split(X). Count the folds and record the size of each test set. Return a dict {"n_folds": number of folds (int), "test_sizes": list of ints, in fold order}.',
    fn: 'solution', sig: 'def solution(X, n)',
    starter: 'from sklearn.model_selection import KFold\n\ndef solution(X, n):\n    # for train_index, test_index in KFold(n_splits=n).split(X): ...\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(X, 5)', out: "{'n_folds': 5, 'test_sizes': [40, 40, 40, 40, 40]}" }, { in: 'solution(X[:10], 3)', out: "{'n_folds': 3, 'test_sizes': [4, 3, 3]}" }],
    tests: [
      { call: 'solution(X, 5)', expect: "{'n_folds': 5, 'test_sizes': [40, 40, 40, 40, 40]}" },
      { call: 'solution(X[:10], 3)', expect: "{'n_folds': 3, 'test_sizes': [4, 3, 3]}", name: 'uneven folds' },
      { call: 'solution(X, 2)', expect: "{'n_folds': 2, 'test_sizes': [100, 100]}", name: 'two folds' },
      { call: 'solution(np.zeros((203, 2)), 5)', expect: "{'n_folds': 5, 'test_sizes': [41, 41, 41, 40, 40]}", name: '203 rows', hidden: true },
      { call: 'sum(solution(X2, 7)["test_sizes"])', expect: '200', name: 'test sets cover every row', hidden: true }
    ],
    hint: 'len(test_index) is the size of one test fold; append it to a list inside the loop.',
    solution: 'from sklearn.model_selection import KFold\n\ndef solution(X, n):\n    sizes = []\n    for train_index, test_index in KFold(n_splits=n).split(X):\n        sizes.append(int(len(test_index)))\n    return {"n_folds": len(sizes), "test_sizes": sizes}\n',
    walk: 'split yields n pairs of integer index arrays; every row is in exactly one test fold. The first n_samples % n folds get one extra row, which is why 10 rows in 3 folds gives 4, 3, 3. Inside such a loop you would do model.fit(X[train_index], y[train_index]) and score on X[test_index].',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-10', title: 'GridSearchCV: try every setting',
    idea: 'GridSearchCV(model, param_grid, cv=5) tries every combination in param_grid with cross-validation, then refits the best one. After .fit(X, y), .best_params_ is the winning dict.',
    brief: 'You get an unfitted model, X, y and a param_grid dict such as {"C": [0.01, 1, 100]}. Fit GridSearchCV(model, param_grid, cv=5) on X and y. Return best_params_ (a dict).',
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
    hint: 'gs = GridSearchCV(model, param_grid, cv=5); gs.fit(X, y); return gs.best_params_',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'With two parameters of 2 values each the grid has 4 combinations, and cv=5 means 20 fits. Keys of param_grid are the model\'s constructor arguments. best_params_ is the combination with the highest mean cross-validation score.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-11', title: 'best_score_ and best_estimator_',
    idea: 'After fit, a GridSearchCV has .best_score_ (the best mean CV score) and .best_estimator_ (that model, already refit on all of X and y). You can also call .predict on the GridSearchCV itself.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5). Return a dict {"score": best_score_ rounded to 3 decimals (float), "pred": predictions of best_estimator_ for X_new as a list of ints}.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid, X_new)',
    starter: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid, X_new):\n    # gs = GridSearchCV(model, param_grid, cv=5).fit(X, y)\n    # your code here\n    pass\n',
    setup: S + 'Xn = X[:5]\n',
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]}, Xn)', out: "{'score': 0.935, 'pred': [0, 0, 1, 0, 1]}" }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]}, Xn)', expect: "{'score': 0.935, 'pred': [0, 0, 1, 0, 1]}" },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]}, X[-5:])', expect: "{'score': 0.93, 'pred': [0, 1, 0, 1, 1]}", name: 'tree' },
      { call: 'len(solution(lr, X, y, {"C": [0.01, 1, 100]}, X[:7])["pred"])', expect: '7', name: 'one prediction per row' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]}, Xn)', expect: "{'score': 0.92, 'pred': [0, 0, 1, 0, 1]}", name: 'KNN', hidden: true }
    ],
    hint: 'gs.best_score_ is a float; gs.best_estimator_.predict(X_new) is an array, so use .tolist() for the list of ints.',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid, X_new):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    pred = gs.best_estimator_.predict(X_new)\n    return {"score": round(float(gs.best_score_), 3), "pred": [int(p) for p in pred]}\n',
    walk: 'best_score_ is a cross-validation mean, not a score on new data. best_estimator_ was refit on all the rows with the winning parameters, so it is the model you would ship. gs.predict(X_new) is a shortcut for the same thing.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-12', title: 'Grid over a Pipeline: step__param',
    idea: 'Inside a Pipeline a parameter is named "<step>__<param>" with two underscores. So for Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]) the grid key is "model__C".',
    brief: 'Build a Pipeline with steps ("scale", StandardScaler()) and ("model", LogisticRegression(max_iter=1000)). Grid-search the model\'s C over the list Cs with cv=5. Return best_params_ (a dict with the key "model__C").',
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
    hint: 'param_grid = {"model__C": Cs}; the pipeline is the estimator you give to GridSearchCV.',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X, y, Cs):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression(max_iter=1000))])\n    gs = GridSearchCV(pipe, {"model__C": Cs}, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'Searching over the whole pipeline is the right way: the scaler is refit inside each training fold, so no test fold leaks into the scaling. The double underscore routes the value to the named step; "scale__with_mean" would reach the scaler the same way.',
    complexity: 'O(len(Cs) x 5 x fit)' },

  { topic: 'cv', id: 'cv-13', title: 'cv_results_ as a DataFrame',
    idea: 'gs.cv_results_ is a dict of arrays with one entry per combination: params, mean_test_score, std_test_score, rank_test_score and more. pd.DataFrame(gs.cv_results_) makes it easy to sort and inspect.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5). Put cv_results_ into a DataFrame, sort it by rank_test_score (best first) and keep the 3 best rows. Return a DataFrame with the columns params and mean_test_score (rounded to 3 decimals), index reset to 0, 1, 2.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # res = pd.DataFrame(gs.cv_results_)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', out: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.01}, {"C": 1}], "mean_test_score": [0.94, 0.935, 0.93]})' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', expect: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.01}, {"C": 1}], "mean_test_score": [0.94, 0.935, 0.93]})' },
      { call: 'solution(lr, X, y, {"C": [0.001, 0.1, 10]})', expect: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.001}, {"C": 10}], "mean_test_score": [0.94, 0.93, 0.895]})', name: 'grid of exactly 3' },
      { call: 'list(solution(dt, X, y, {"max_depth": [1, 2, 3]}).columns)', expect: "['params', 'mean_test_score']", name: 'column names' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 2, 3]})', expect: 'pd.DataFrame({"params": [{"max_depth": 3}, {"max_depth": 2}, {"max_depth": 1}], "mean_test_score": [0.93, 0.925, 0.92]})', name: 'tree', hidden: true },
      { call: 'solution(dt, X, y, {"max_depth": [3, 6], "min_samples_leaf": [1, 5, 20]})', expect: 'pd.DataFrame({"params": [{"max_depth": 6, "min_samples_leaf": 5}, {"max_depth": 3, "min_samples_leaf": 1}, {"max_depth": 6, "min_samples_leaf": 1}], "mean_test_score": [0.935, 0.93, 0.925]})', name: 'two parameters, six combinations', hidden: true },
      { call: 'solution(lr, X2, y2, {"C": [0.003, 0.03, 0.3, 3, 30]})', expect: 'pd.DataFrame({"params": [{"C": 0.03}, {"C": 0.003}, {"C": 30}], "mean_test_score": [0.85, 0.84, 0.835]})', name: 'other data', hidden: true }
    ],
    hint: 'res.sort_values("rank_test_score").head(3)[["params", "mean_test_score"]].reset_index(drop=True), then round the score column.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    res = pd.DataFrame(gs.cv_results_)\n    top = res.sort_values("rank_test_score").head(3)\n    out = top[["params", "mean_test_score"]].reset_index(drop=True)\n    out["mean_test_score"] = out["mean_test_score"].round(3)\n    return out\n',
    walk: 'best_params_ hides how close the runners-up were. The results table shows it: here C=0.1 and C=0.01 are within half a point. Look at std_test_score too before trusting a tiny difference; rank_test_score is 1 for the best row.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-14', title: 'RandomizedSearchCV: sample the grid',
    idea: 'When the grid is big, RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0) tries only n_iter random combinations. Lists are sampled uniformly; random_state makes the sample repeatable.',
    brief: 'You get a model, X, y and param_distributions (a dict of lists). Fit RandomizedSearchCV with n_iter=5, cv=5 and random_state=0. Return best_params_ (a dict).',
    fn: 'solution', sig: 'def solution(model, X, y, param_distributions)',
    starter: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y, param_distributions):\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]})', out: "{'min_samples_leaf': 5, 'max_depth': 6}" }],
    tests: [
      { call: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]})', expect: "{'min_samples_leaf': 5, 'max_depth': 6}", name: '40 combinations, 5 tried' },
      { call: 'solution(lr, X, y, {"C": [0.001, 0.01, 0.1, 1, 10, 100, 1000]})', expect: "{'C': 0.1}", name: 'one parameter' },
      { call: 'sorted(solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10]}).keys())', expect: "['max_depth', 'min_samples_leaf']", name: 'both keys present' },
      { call: 'solution(dt, X, y, {"max_depth": list(range(1, 11)), "min_samples_leaf": [1, 2, 5, 10], "criterion": ["gini", "entropy"]})', expect: "{'min_samples_leaf': 5, 'max_depth': 8, 'criterion': 'gini'}", name: '80 combinations, 5 tried', hidden: true }
    ],
    hint: 'Same shape as GridSearchCV, but the second argument is called param_distributions and you add n_iter and random_state.',
    solution: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y, param_distributions):\n    rs = RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0)\n    rs.fit(X, y)\n    return rs.best_params_\n',
    walk: 'The tree grid has 40 combinations (200 fits with cv=5); the random search fits 25. You give up the guarantee of the exact best, and in return you can search wide spaces. Everything else (best_params_, best_estimator_, cv_results_) works the same.',
    complexity: 'O(n_iter x 5 x fit)' },

  { topic: 'cv', id: 'cv-15', title: 'Tune on train, score on held-out test',
    idea: 'best_score_ is optimistic: the parameters were picked to make it high. For an honest number, split first, run GridSearchCV on the training part only, then score the fitted search on the test part. The search object\'s .score uses best_estimator_.',
    brief: 'Split X and y with train_test_split(test_size=0.25, random_state=0, stratify=y). Fit GridSearchCV(model, param_grid, cv=5) on the training part. Return the accuracy on the test part (gs.score(X_test, y_test)) as a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'from sklearn.model_selection import train_test_split, GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', out: '0.92' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 1, 100]})', expect: '0.92' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 3, None]})', expect: '0.9', name: 'tree' },
      { call: 'solution(knn, X, y, {"n_neighbors": [1, 5, 15]})', expect: '0.92', name: 'KNN' },
      { call: 'solution(lr, X2, y2, {"C": [0.01, 1, 100]})', expect: '0.84', name: 'other data', hidden: true },
      { call: 'solution(lr, Xi, yi, {"C": [0.01, 1, 100]})', expect: '0.88', name: 'imbalanced', hidden: true }
    ],
    hint: 'Fit on X_train, y_train only; the 50 test rows are touched once, at the very end, by gs.score.',
    solution: 'from sklearn.model_selection import train_test_split, GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X_train, y_train)\n    return round(float(gs.score(X_test, y_test)), 2)\n',
    walk: 'The inner cross-validation (inside GridSearchCV) chooses the parameters; the outer held-out set judges the result. The test rows were never used for fitting or for choosing, so this number is the one to report. Doing the outer part with cross-validation too is called nested cross-validation.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-16', title: 'Capstone: pick the better model, honestly',
    idea: 'Model selection is tuning one level up: tune each candidate with its own grid search on the training data, pick the candidate with the higher best_score_, and report that winner\'s accuracy on the held-out test set.',
    brief: 'Split X and y with train_test_split(test_size=0.25, random_state=0, stratify=y). On the training part run two grid searches with cv=5: KNeighborsClassifier() over {"n_neighbors": [3, 5, 7]} and LogisticRegression(max_iter=1000) over {"C": [0.1, 1, 10]}. The winner is the search with the higher best_score_ (KNN wins ties). Return a dict {"winner": the class name of the winning model ("KNeighborsClassifier" or "LogisticRegression"), "test_accuracy": the winner\'s accuracy on the test part rounded to 2 decimals}.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: S + 'Xm, ym = make_moons(n_samples=200, noise=0.25, random_state=0)\nX3, y3 = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=3)\n',
    examples: [{ in: 'solution(X, y)', out: "{'winner': 'LogisticRegression', 'test_accuracy': 0.9}" }, { in: 'solution(Xm, ym)', out: "{'winner': 'KNeighborsClassifier', 'test_accuracy': 0.9}" }],
    tests: [
      { call: 'solution(X, y)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.9}" },
      { call: 'solution(Xm, ym)', expect: "{'winner': 'KNeighborsClassifier', 'test_accuracy': 0.9}", name: 'moons: KNN wins' },
      { call: 'sorted(solution(X3, y3).keys())', expect: "['test_accuracy', 'winner']", name: 'two keys' },
      { call: 'solution(X2, y2)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.8}", name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.92}", name: 'four features', hidden: true }
    ],
    hint: 'Fit both searches on X_train, y_train; compare their best_score_; type(best.best_estimator_).__name__ gives the class name; best.score(X_test, y_test) gives the test accuracy.',
    solution: 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    gs_knn = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [3, 5, 7]}, cv=5)\n    gs_knn.fit(X_train, y_train)\n    gs_lr = GridSearchCV(LogisticRegression(max_iter=1000), {"C": [0.1, 1, 10]}, cv=5)\n    gs_lr.fit(X_train, y_train)\n    best = gs_knn if gs_knn.best_score_ >= gs_lr.best_score_ else gs_lr\n    return {"winner": type(best.best_estimator_).__name__,\n            "test_accuracy": round(float(best.score(X_test, y_test)), 2)}\n',
    walk: 'Both candidates are tuned and compared using only training data, so the test set stays clean. On the linear-ish data logistic regression wins; on the moons (two curved bands) KNN wins because the boundary is not a straight line. The reported test accuracy is the winner\'s, and the choice of winner did not look at it.',
    complexity: 'O(6 x 5 x fit)', capstone: true }

  );
})();
