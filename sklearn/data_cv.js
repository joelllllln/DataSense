/* scikit-learn Trainer — topic "cv": Validation & tuning (20 lessons, one small step each). */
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
  window.LESSONS.push(

  { topic: 'cv', id: 'cv-01', title: 'cross_val_score: five scores, not one',
    idea: 'One train/test split gives one score, and that score depends on luck. cross_val_score(model, X, y, cv=5) tests the model 5 times and returns 5 scores.',
    brief: 'You get an unfitted model, X and y. Call cross_val_score(model, X, y, cv=5). Return the 5 scores as a list of floats rounded to 2 decimals.',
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
    hint: 'The result is a NumPy array, so use .round(2).tolist() on it.',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return scores.round(2).tolist()\n',
    walk: 'cross_val_score cuts the rows into 5 parts called folds. Each fold is the test set once, and the model is fit on the other 4 parts. You never call fit yourself.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-02', title: 'Mean and spread of the fold scores',
    idea: 'Five scores are hard to compare, so you sum them up with two numbers. scores.mean() is the average and scores.std() is how much the scores spread out.',
    brief: 'Run cross_val_score(model, X, y, cv=5) as before. Return a dict with "mean" and "std" of the scores. Both are floats rounded to 3 decimals.',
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
    hint: 'Wrap each value in float() and then round(..., 3).',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5)\n    return {"mean": round(float(scores.mean()), 3), "std": round(float(scores.std()), 3)}\n',
    walk: 'The mean is the number you report as the model quality. The std is the honesty check: a mean of 0.93 with std 0.04 means one split could easily show 0.89 or 0.97. Report both.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-03', title: 'KFold: shuffle the rows first',
    idea: 'cv=5 cuts the rows into 5 blocks in their current order. KFold(n_splits=5, shuffle=True, random_state=0) is a splitter object that shuffles the rows first.',
    brief: 'Build KFold(n_splits=5, shuffle=True, random_state=0) and pass it as cv= to cross_val_score. Return the 5 scores as a list of floats rounded to 2 decimals.',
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
    hint: 'Write cross_val_score(model, X, y, cv=cv) where cv is your KFold object.',
    solution: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    cv = KFold(n_splits=5, shuffle=True, random_state=0)\n    scores = cross_val_score(model, X, y, cv=cv)\n    return scores.round(2).tolist()\n',
    walk: 'A splitter object takes the place of the plain number 5. shuffle=True matters when the rows are in some order, such as by date. random_state fixes the shuffle so you get the same folds every time.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-04', title: 'KFold.split: see the folds yourself',
    idea: 'A splitter has a .split(X) method. It gives one (train_index, test_index) pair of index arrays per fold, so you can loop over the folds yourself.',
    brief: 'Loop over KFold(n_splits=n).split(X). Record the length of each test_index. Return a dict {"n_folds": the number of folds (int), "test_sizes": the lengths as a list of ints}.',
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
    hint: 'Inside the loop, append len(test_index) to a list.',
    solution: 'from sklearn.model_selection import KFold\n\ndef solution(X, n):\n    sizes = []\n    for train_index, test_index in KFold(n_splits=n).split(X):\n        sizes.append(int(len(test_index)))\n    return {"n_folds": len(sizes), "test_sizes": sizes}\n',
    walk: 'split gives n pairs of index arrays, and every row lands in exactly one test fold. When the rows do not divide evenly, the first folds get one extra row, so 10 rows in 3 folds gives 4, 3, 3. In a real loop you would fit on X[train_index] and score on X[test_index].',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-05', title: 'StratifiedKFold keeps the class balance',
    idea: 'Plain KFold can put all of one class in a fold. StratifiedKFold(n_splits=5) gives every fold the same mix of classes as the whole y.',
    brief: 'Build StratifiedKFold(n_splits=5) and take the first (train_index, test_index) pair from .split(X, y). Return the share of class 1 in that test fold: y[test_index].mean() as a float rounded to 2 decimals.',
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
    hint: 'Loop over skf.split(X, y) and return inside the loop, so only the first pair is used.',
    solution: 'from sklearn.model_selection import StratifiedKFold\n\ndef solution(X, y):\n    skf = StratifiedKFold(n_splits=5)\n    for train_index, test_index in skf.split(X, y):\n        return round(float(y[test_index].mean()), 2)\n',
    walk: 'When the rows are sorted by class, KFold puts all the zeros in the first folds, so the model never sees a 1 in training. StratifiedKFold looks at y and spreads both classes over every fold. Note that .split needs y here, because it must look at the classes.',
    complexity: 'O(n)' },

  { topic: 'cv', id: 'cv-06', title: 'scoring: pick the metric',
    idea: 'By default cross_val_score uses accuracy for a classifier. The scoring= argument picks another metric by name, for example scoring="f1".',
    brief: 'Run cross_val_score with cv=5 and scoring="f1". Return the mean of the 5 F1 scores as a float rounded to 3 decimals.',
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
    hint: 'Add scoring="f1" to the call and take .mean() of the result.',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5, scoring="f1")\n    return round(float(scores.mean()), 3)\n',
    walk: 'The metric name is a plain string, such as "f1", "roc_auc" or "accuracy". On the imbalanced data accuracy looks fine at 0.91 while F1 is only 0.78. That is why you choose the metric on purpose.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-07', title: 'Error metrics come out negative',
    idea: 'scikit-learn treats every score as "bigger is better". So an error such as MSE is given as scoring="neg_mean_squared_error" and comes out negative.',
    brief: 'You get an unfitted regressor model and regression data X, y. Run cross_val_score with cv=5 and scoring="neg_mean_squared_error". Return the mean squared error as a positive float rounded to 2 decimals.',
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
    hint: 'Take the mean of the scores and flip the sign with a minus.',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")\n    return round(float(-scores.mean()), 2)\n',
    walk: 'The "neg_" prefix means the error is stored as its negative, so a higher score is still a better model. Flip the sign back before you report it. The same rule holds for "neg_mean_absolute_error" and the other error names.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-08', title: 'cross_validate returns a dict',
    idea: 'cross_validate(model, X, y, cv=5) does the same folds as cross_val_score. It returns a dict of arrays with keys test_score, fit_time and score_time.',
    brief: 'Run cross_validate(model, X, y, cv=5). Return the mean of res["test_score"] as a float rounded to 3 decimals.',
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
    hint: 'Index the result like a dict: res["test_score"] is the array of 5 scores.',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5)\n    return round(float(res["test_score"].mean()), 3)\n',
    walk: 'The mean here is the same 0.93 as in lesson 2, because the folds are the same. The difference is the shape of the result: a dict instead of one array. That dict can hold more things, as the next lessons show.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-09', title: 'Several metrics at once',
    idea: 'cross_validate accepts a list of metric names: scoring=["accuracy", "f1"]. The result then has one key per metric, named test_accuracy and test_f1.',
    brief: 'Run cross_validate with cv=5 and scoring=["accuracy", "f1"]. Return a dict {"accuracy": mean of test_accuracy, "f1": mean of test_f1}. Both are floats rounded to 3 decimals.',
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
    hint: 'The keys are "test_" plus the metric name: res["test_accuracy"] and res["test_f1"].',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5, scoring=["accuracy", "f1"])\n    return {"accuracy": round(float(res["test_accuracy"].mean()), 3),\n            "f1": round(float(res["test_f1"].mean()), 3)}\n',
    walk: 'With a list of names you get one test_<name> array per metric, all from the same folds. That makes the metrics fair to compare. On the imbalanced data accuracy looks fine while F1 does not.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-10', title: 'return_train_score: spot overfitting',
    idea: 'cross_validate(..., return_train_score=True) also scores each fold on its own training rows. Those scores land in res["train_score"].',
    brief: 'Run cross_validate with cv=5 and return_train_score=True. Return the gap mean(train_score) - mean(test_score) as a float rounded to 3 decimals.',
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
    hint: 'Subtract res["test_score"].mean() from res["train_score"].mean().',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    res = cross_validate(model, X, y, cv=5, return_train_score=True)\n    return round(float(res["train_score"].mean() - res["test_score"].mean()), 3)\n',
    walk: 'A 1-nearest-neighbour model scores 1.0 on its own training rows but much less on new rows: a big gap. Logistic regression has a small gap. A big gap means the model memorises instead of learning.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-11', title: 'cross_val_predict: a fair prediction for every row',
    idea: 'cross_val_predict(model, X, y, cv=5) returns one prediction per row. Each prediction comes from a model that did not see that row in training.',
    brief: 'Call cross_val_predict(model, X, y, cv=5). Return the accuracy of those predictions against y, using accuracy_score, as a float rounded to 3 decimals.',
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
    hint: 'First pred = cross_val_predict(model, X, y, cv=5), then accuracy_score(y, pred).',
    solution: 'from sklearn.model_selection import cross_val_predict\nfrom sklearn.metrics import accuracy_score\n\ndef solution(model, X, y):\n    pred = cross_val_predict(model, X, y, cv=5)\n    return round(float(accuracy_score(y, pred)), 3)\n',
    walk: 'Each fold model predicts only its own test fold, and the pieces are joined into one array of 200 predictions. The accuracy matches the cross_val_score mean because the folds are equal in size. The real use is the predictions themselves, for a confusion matrix or for looking at the errors.',
    complexity: 'O(5 x fit)' },

  { topic: 'cv', id: 'cv-12', title: 'GridSearchCV: try every setting',
    idea: 'GridSearchCV(model, param_grid, cv=5) tries every value in param_grid with cross-validation. After .fit(X, y), .best_params_ is the winning dict.',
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
    hint: 'Make gs = GridSearchCV(model, param_grid, cv=5), call gs.fit(X, y), then return gs.best_params_.',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'The keys of param_grid are the model arguments, and the values are lists to try. With 3 values and cv=5 the search fits the model 15 times. best_params_ is the setting with the highest mean fold score.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-13', title: 'best_score_: how good was the winner',
    idea: 'After .fit, a GridSearchCV also has .best_score_. It is the mean cross-validation score of the winning setting.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X and y. Return best_score_ as a float rounded to 3 decimals.',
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
    hint: 'gs.best_score_ is a NumPy float, so wrap it in float() and round it.',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return round(float(gs.best_score_), 3)\n',
    walk: 'best_score_ is a cross-validation mean, not a score on new data. It is a little optimistic, because the setting was picked to make it high. Lesson 19 shows how to get an honest number.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-14', title: 'best_estimator_: the model to use',
    idea: 'After .fit, .best_estimator_ is the winning model, already refit on all of X and y. You can call .predict on it like any fitted model.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X and y. Predict X_new with best_estimator_. Return the predictions as a list of ints.',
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
    hint: 'gs.best_estimator_.predict(X_new) gives an array, so convert each value with int().',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid, X_new):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    pred = gs.best_estimator_.predict(X_new)\n    return [int(p) for p in pred]\n',
    walk: 'best_estimator_ was refit on all the rows with the winning setting, so it is the model you would ship. gs.predict(X_new) is a shortcut that does the same thing.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-15', title: 'Grid over a Pipeline: step__param',
    idea: 'Inside a Pipeline a parameter is named "step__param" with two underscores. For a step called "model", the grid key for C is "model__C".',
    brief: 'Build a Pipeline with steps ("scale", StandardScaler()) and ("model", LogisticRegression(max_iter=1000)). Grid-search C over the list Cs with cv=5. Return best_params_ (a dict with the key "model__C").',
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
    hint: 'Use param_grid = {"model__C": Cs} and give the pipeline to GridSearchCV as the model.',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X, y, Cs):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression(max_iter=1000))])\n    gs = GridSearchCV(pipe, {"model__C": Cs}, cv=5)\n    gs.fit(X, y)\n    return gs.best_params_\n',
    walk: 'Searching over the whole pipeline is the right way: the scaler is refit inside each training fold, so no test fold leaks into the scaling. The double underscore sends the value to the named step. "scale__with_mean" would reach the scaler the same way.',
    complexity: 'O(len(Cs) x 5 x fit)' },

  { topic: 'cv', id: 'cv-16', title: 'cv_results_: the score of every setting',
    idea: 'best_params_ hides the losers. gs.cv_results_ is a dict of arrays with one entry per setting, and cv_results_["mean_test_score"] holds their mean scores.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5) on X and y. Return cv_results_["mean_test_score"] as a list of floats rounded to 3 decimals, in grid order.',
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
    hint: 'gs.cv_results_["mean_test_score"] is an array, so use .round(3).tolist().',
    solution: 'from sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    return gs.cv_results_["mean_test_score"].round(3).tolist()\n',
    walk: 'The list has one number per setting, in the order of the grid. Here C=0.1 wins with 0.94, but C=0.01 is only half a point behind. cv_results_ also has std_test_score, rank_test_score and params for each setting.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-17', title: 'cv_results_ as a DataFrame',
    idea: 'pd.DataFrame(gs.cv_results_) turns the results dict into a table with one row per setting. Then you can sort it by the column rank_test_score.',
    brief: 'Fit GridSearchCV(model, param_grid, cv=5), then put gs.cv_results_ into a DataFrame and sort it by rank_test_score. Keep the first 3 rows and only the columns params and mean_test_score (rounded to 3 decimals). Return that DataFrame with the index reset to 0, 1, 2.',
    fn: 'solution', sig: 'def solution(model, X, y, param_grid)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    # res = pd.DataFrame(gs.cv_results_)\n    # your code here\n    pass\n',
    setup: S,
    examples: [{ in: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', out: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.01}, {"C": 1}], "mean_test_score": [0.94, 0.935, 0.93]})' }],
    tests: [
      { call: 'solution(lr, X, y, {"C": [0.01, 0.1, 1, 10, 100]})', expect: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.01}, {"C": 1}], "mean_test_score": [0.94, 0.935, 0.93]})' },
      { call: 'solution(lr, X, y, {"C": [0.001, 0.1, 10]})', expect: 'pd.DataFrame({"params": [{"C": 0.1}, {"C": 0.001}, {"C": 10}], "mean_test_score": [0.94, 0.93, 0.895]})', name: 'grid of exactly 3' },
      { call: 'list(solution(dt, X, y, {"max_depth": [1, 2, 3]}).columns)', expect: "['params', 'mean_test_score']", name: 'column names' },
      { call: 'solution(dt, X, y, {"max_depth": [1, 2, 3]})', expect: 'pd.DataFrame({"params": [{"max_depth": 3}, {"max_depth": 2}, {"max_depth": 1}], "mean_test_score": [0.93, 0.925, 0.92]})', name: 'tree', hidden: true },
      { call: 'solution(lr, X2, y2, {"C": [0.003, 0.03, 0.3, 3, 30]})', expect: 'pd.DataFrame({"params": [{"C": 0.03}, {"C": 0.003}, {"C": 30}], "mean_test_score": [0.85, 0.84, 0.835]})', name: 'other data', hidden: true }
    ],
    hint: 'Chain res.sort_values("rank_test_score").head(3)[["params", "mean_test_score"]].reset_index(drop=True), then round the score column.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X, y)\n    res = pd.DataFrame(gs.cv_results_)\n    top = res.sort_values("rank_test_score").head(3)\n    out = top[["params", "mean_test_score"]].reset_index(drop=True)\n    out["mean_test_score"] = out["mean_test_score"].round(3)\n    return out\n',
    walk: 'rank_test_score is 1 for the best setting, 2 for the next, and so on. Sorting by it puts the winner on top, and the params column shows which setting each row is. Look at std_test_score too before trusting a tiny difference.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-18', title: 'RandomizedSearchCV: try only some settings',
    idea: 'A big grid takes too long. RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0) picks only n_iter random settings to try.',
    brief: 'You get a model, X, y and param_distributions (a dict of lists). Fit RandomizedSearchCV with n_iter=5, cv=5 and random_state=0. Return best_params_ (a dict).',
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
    hint: 'It works like GridSearchCV, but you also pass n_iter=5 and random_state=0.',
    solution: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y, param_distributions):\n    rs = RandomizedSearchCV(model, param_distributions, n_iter=5, cv=5, random_state=0)\n    rs.fit(X, y)\n    return rs.best_params_\n',
    walk: 'The tree grid has 40 settings, which would be 200 fits with cv=5; the random search does only 25 fits. You give up the guarantee of the exact best, and in return you can search big spaces. best_params_, best_estimator_ and cv_results_ work the same as before.',
    complexity: 'O(n_iter x 5 x fit)' },

  { topic: 'cv', id: 'cv-19', title: 'Tune on train, score on held-out test',
    idea: 'best_score_ is optimistic because the setting was picked to make it high. For an honest number, search on the training part only, then call gs.score on the test part.',
    brief: 'Split X and y with train_test_split(test_size=0.25, random_state=0, stratify=y). Fit GridSearchCV(model, param_grid, cv=5) on the training part only. Return gs.score(X_test, y_test) as a float rounded to 2 decimals.',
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
    hint: 'Fit on X_train and y_train only, and touch the test rows once, at the very end, with gs.score.',
    solution: 'from sklearn.model_selection import train_test_split, GridSearchCV\n\ndef solution(model, X, y, param_grid):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    gs = GridSearchCV(model, param_grid, cv=5)\n    gs.fit(X_train, y_train)\n    return round(float(gs.score(X_test, y_test)), 2)\n',
    walk: 'The cross-validation inside GridSearchCV picks the setting; the held-out test set judges the result. The test rows were never used for fitting or choosing, so this is the number to report. gs.score uses best_estimator_ under the hood.',
    complexity: 'O(combinations x 5 x fit)' },

  { topic: 'cv', id: 'cv-20', title: 'Capstone: pick the better model, honestly',
    idea: 'Choosing between two models is tuning one level up. Tune each with its own grid search on the training part, pick the higher best_score_, and test only that winner.',
    brief: 'Split X and y with train_test_split(test_size=0.25, random_state=0, stratify=y), then on the training part run two grid searches with cv=5: KNeighborsClassifier() over {"n_neighbors": [3, 5, 7]} and LogisticRegression(max_iter=1000) over {"C": [0.1, 1, 10]}. The winner is the search with the higher best_score_ (KNN wins ties). Return a dict {"winner": the class name of the winning model, "test_accuracy": its accuracy on the test part rounded to 2 decimals}.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # your code here\n    pass\n',
    setup: S + 'Xm, ym = make_moons(n_samples=200, noise=0.25, random_state=0)\nX3, y3 = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=3)\n',
    examples: [{ in: 'solution(X, y)', out: "{'winner': 'LogisticRegression', 'test_accuracy': 0.9}" }, { in: 'solution(Xm, ym)', out: "{'winner': 'KNeighborsClassifier', 'test_accuracy': 0.9}" }],
    tests: [
      { call: 'solution(X, y)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.9}" },
      { call: 'solution(Xm, ym)', expect: "{'winner': 'KNeighborsClassifier', 'test_accuracy': 0.9}", name: 'moons: KNN wins' },
      { call: 'solution(X2, y2)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.8}", name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: "{'winner': 'LogisticRegression', 'test_accuracy': 0.92}", name: 'four features', hidden: true }
    ],
    hint: 'Compare the two best_score_ values, then use type(best.best_estimator_).__name__ for the name and best.score(X_test, y_test) for the accuracy.',
    solution: 'from sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    gs_knn = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [3, 5, 7]}, cv=5)\n    gs_knn.fit(X_train, y_train)\n    gs_lr = GridSearchCV(LogisticRegression(max_iter=1000), {"C": [0.1, 1, 10]}, cv=5)\n    gs_lr.fit(X_train, y_train)\n    best = gs_knn if gs_knn.best_score_ >= gs_lr.best_score_ else gs_lr\n    return {"winner": type(best.best_estimator_).__name__,\n            "test_accuracy": round(float(best.score(X_test, y_test)), 2)}\n',
    walk: 'Both models are tuned and compared using only training data, so the test set stays clean. On the straight-line data logistic regression wins; on the moons (two curved bands) KNN wins. The reported accuracy belongs to the winner, and the choice of winner never looked at it.',
    complexity: 'O(6 x 5 x fit)', capstone: true }

  );
})();
