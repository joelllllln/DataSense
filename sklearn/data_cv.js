/* scikit-learn Trainer — topic "cv": Cross-validation & tuning (23 lessons, one library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Ready-made data: 100 rows, 4 columns, two classes. X2, y2 are other data for hidden tests.
  var S = 'from sklearn.datasets import make_classification\n' +
    'from sklearn.model_selection import cross_val_score, cross_validate, cross_val_predict, KFold, StratifiedKFold\n' +
    'from sklearn.model_selection import GridSearchCV, RandomizedSearchCV, train_test_split\n' +
    'from sklearn.linear_model import LogisticRegression\n' +
    'from sklearn.neighbors import KNeighborsClassifier\n' +
    'from sklearn.tree import DecisionTreeClassifier\n' +
    'from sklearn.pipeline import Pipeline, make_pipeline\n' +
    'from sklearn.preprocessing import StandardScaler\n' +
    'X, y = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, random_state=5)\n' +
    'X2, y2 = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, random_state=7)\n' +
    'X_new = X[:4]\n' +
    'LR = LogisticRegression()\n' +
    'KNN = KNeighborsClassifier()\n' +
    'TREE = DecisionTreeClassifier(random_state=0)\n';

  // Fitted grid searches for the lessons that read their results.
  var G = S +
    'GRID = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5]}).fit(X, y)\n' +
    'GRID2 = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5, 7]}).fit(X2, y2)\n';

  // Train/test rows for the capstones. XBIG: one column in big units, so scaling matters.
  var CAP = S +
    'X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n' +
    'X2_train, X2_test, y2_train, y2_test = train_test_split(X2, y2, random_state=0)\n' +
    'XBIG = X2 * np.array([1.0, 1000.0, 1.0, 1.0])\n' +
    'def REF_TUNE(X, y, X_test, y_test):\n' +
    '    return GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5]}).fit(X, y).best_estimator_.score(X_test, y_test)\n' +
    'def REF_CV(X, y):\n' +
    '    return cross_val_score(make_pipeline(StandardScaler(), LogisticRegression()), X, y, cv=KFold(shuffle=True, random_state=0))\n';

  var CVS = 'from sklearn.model_selection import cross_val_score\n\n';
  var GS = 'from sklearn.model_selection import GridSearchCV\n\n';

  window.LESSONS.push(

  { topic: 'cv', id: 'cv-01', title: 'cross_val_score',
    idea: 'cross_val_score(model, X, y) fits and tests the model 5 times, on 5 parts of the data.',
    brief: 'Run cross_val_score on model, X and y. Save the result as scores. Return scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: CVS + 'def solution(model, X, y):\n    # scores = ...\n    return scores\n',
    setup: S,
    examples: [{ in: 'solution(LR, X, y)', out: '[0.9, 0.95, 0.85, 1.0, 0.95]' }],
    tests: [
      { call: 'solution(LR, X, y)', expect: '[0.9, 0.95, 0.85, 1.0, 0.95]' },
      { call: 'len(solution(LR, X, y))', expect: '5', name: 'five scores' },
      { call: 'solution(TREE, X, y)', expect: '[0.95, 0.95, 0.8, 0.9, 1.0]', name: 'a decision tree' },
      { call: 'solution(LR, X, y).mean()', expect: '0.93', name: 'the mean score', hidden: true },
      { call: 'solution(KNN, X2, y2)', expect: 'cross_val_score(KNN, X2, y2)', name: 'other data', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y)',
    solution: CVS + 'def solution(model, X, y):\n    scores = cross_val_score(model, X, y)\n    return scores\n',
    walk: 'Each part (a fold) is the test set once. Five scores show how steady the model is.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-02', title: 'cv=10 for 10 folds',
    idea: 'The cv setting picks the number of folds. cv=10 gives 10 scores.',
    brief: 'Run cross_val_score with cv=10. Save the result as scores. Return scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: CVS + 'def solution(model, X, y):\n    # scores = ...\n    return scores\n',
    setup: S,
    examples: [{ in: 'len(solution(LR, X, y))', out: '10' }],
    tests: [
      { call: 'len(solution(LR, X, y))', expect: '10', name: 'ten scores' },
      { call: 'solution(LR, X, y).mean()', expect: '0.92', name: 'the mean score' },
      { call: 'solution(LR, X2, y2)', expect: 'cross_val_score(LR, X2, y2, cv=10)', name: 'other data', hidden: true },
      { call: 'solution(TREE, X, y)', expect: 'cross_val_score(TREE, X, y, cv=10)', name: 'a decision tree', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y, cv=10)',
    solution: CVS + 'def solution(model, X, y):\n    scores = cross_val_score(model, X, y, cv=10)\n    return scores\n',
    walk: 'More folds means more fits and more scores. Each test part is smaller.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-03', title: 'scoring="f1"',
    idea: 'The scoring setting picks the metric. scoring="f1" gives F1 scores, not accuracy.',
    brief: 'Run cross_val_score with scoring="f1". Save the result as scores. Return scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: CVS + 'def solution(model, X, y):\n    # scores = ...\n    return scores\n',
    setup: S,
    examples: [{ in: 'solution(LR, X, y).mean()', out: '0.934' }],
    tests: [
      { call: 'solution(LR, X, y).mean()', expect: '0.934', name: 'the mean F1' },
      { call: 'solution(LR, X, y)[0]', expect: '0.917', name: 'the first fold' },
      { call: 'solution(LR, X, y)', expect: 'cross_val_score(LR, X, y, scoring="f1")', name: 'all five', hidden: true },
      { call: 'solution(KNN, X2, y2)', expect: 'cross_val_score(KNN, X2, y2, scoring="f1")', name: 'other data', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y, scoring="f1")',
    solution: CVS + 'def solution(model, X, y):\n    scores = cross_val_score(model, X, y, scoring="f1")\n    return scores\n',
    walk: 'Any metric name works here, like "accuracy", "f1" or "roc_auc".',
    complexity: 'n/a', tol: 0.001 },

  { topic: 'cv', id: 'cv-04', title: 'KFold makes the folds',
    idea: 'KFold(n_splits=4) is a splitter: it cuts the rows into 4 folds, in order.',
    brief: 'Make a KFold with n_splits=4 and save it as kf. Return kf.',
    fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.model_selection import KFold\n\ndef solution():\n    # kf = ...\n    return kf\n',
    setup: S,
    examples: [{ in: 'solution().n_splits', out: '4' }],
    tests: [
      { call: 'solution().n_splits', expect: '4', name: '4 folds' },
      { call: 'solution().get_n_splits()', expect: '4', name: 'get_n_splits agrees' },
      { call: 'type(solution()).__name__', expect: '"KFold"', name: 'a KFold' },
      { call: 'solution().shuffle', expect: 'False', name: 'no shuffle', hidden: true },
      { call: 'cross_val_score(LR, X, y, cv=solution())', expect: '[0.92, 0.92, 0.88, 0.96]', name: 'used as cv', hidden: true }
    ],
    hint: 'kf = KFold(n_splits=4)',
    solution: 'from sklearn.model_selection import KFold\n\ndef solution():\n    kf = KFold(n_splits=4)\n    return kf\n',
    walk: 'A splitter only plans the folds. You hand it to other functions later.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-05', title: 'KFold with shuffle',
    idea: 'shuffle=True mixes the rows before cutting. random_state=0 makes the mix the same each time.',
    brief: 'Make a KFold with shuffle=True and random_state=0. Save it as kf. Return kf.',
    fn: 'solution', sig: 'def solution()',
    starter: 'from sklearn.model_selection import KFold\n\ndef solution():\n    # kf = ...\n    return kf\n',
    setup: S,
    examples: [{ in: 'solution().shuffle', out: 'True' }],
    tests: [
      { call: 'solution().shuffle', expect: 'True', name: 'shuffled' },
      { call: 'solution().random_state', expect: '0', name: 'random_state is 0' },
      { call: 'solution().n_splits', expect: '5', name: 'the default is 5 folds' },
      { call: 'cross_val_score(LR, X, y, cv=solution())', expect: '[0.95, 1.0, 0.8, 0.95, 0.95]', name: 'used as cv', hidden: true }
    ],
    hint: 'kf = KFold(shuffle=True, random_state=0)',
    solution: 'from sklearn.model_selection import KFold\n\ndef solution():\n    kf = KFold(shuffle=True, random_state=0)\n    return kf\n',
    walk: 'Shuffling helps when the rows are sorted. random_state fixes the mix.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-06', title: 'Pass a KFold as cv',
    idea: 'cv can also take a splitter: cv=kf uses exactly those folds.',
    brief: 'kf is made for you. Run cross_val_score with cv=kf. Save the result as scores. Return scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    kf = KFold(n_splits=4)\n    # scores = ...\n    return scores\n',
    setup: S,
    examples: [{ in: 'solution(LR, X, y)', out: '[0.92, 0.92, 0.88, 0.96]' }],
    tests: [
      { call: 'solution(LR, X, y)', expect: '[0.92, 0.92, 0.88, 0.96]' },
      { call: 'len(solution(LR, X, y))', expect: '4', name: 'one score per fold' },
      { call: 'solution(LR, X2, y2)', expect: 'cross_val_score(LR, X2, y2, cv=KFold(n_splits=4))', name: 'other data', hidden: true },
      { call: 'solution(TREE, X, y)', expect: 'cross_val_score(TREE, X, y, cv=KFold(n_splits=4))', name: 'a decision tree', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y, cv=kf)',
    solution: 'from sklearn.model_selection import cross_val_score, KFold\n\ndef solution(model, X, y):\n    kf = KFold(n_splits=4)\n    scores = cross_val_score(model, X, y, cv=kf)\n    return scores\n',
    walk: 'You choose the folds, cross_val_score uses them. cv=4 would split a bit differently.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-07', title: 'StratifiedKFold',
    idea: 'StratifiedKFold keeps the same share of each class in every fold.',
    brief: 'Make a StratifiedKFold with n_splits=4 and save it as skf. The scoring line is given. Return scores.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(model, X, y):\n    # skf = ...\n    scores = cross_val_score(model, X, y, cv=skf)\n    return scores\n',
    setup: S,
    examples: [{ in: 'solution(LR, X, y)', out: '[0.92, 0.96, 0.88, 0.96]' }],
    tests: [
      { call: 'solution(LR, X, y)', expect: '[0.92, 0.96, 0.88, 0.96]' },
      { call: 'len(solution(LR, X, y))', expect: '4', name: 'one score per fold' },
      { call: 'solution(LR, X2, y2)', expect: 'cross_val_score(LR, X2, y2, cv=StratifiedKFold(n_splits=4))', name: 'other data', hidden: true },
      { call: 'solution(KNN, X, y)', expect: 'cross_val_score(KNN, X, y, cv=StratifiedKFold(n_splits=4))', name: 'KNN', hidden: true }
    ],
    hint: 'skf = StratifiedKFold(n_splits=4)',
    solution: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(model, X, y):\n    skf = StratifiedKFold(n_splits=4)\n    scores = cross_val_score(model, X, y, cv=skf)\n    return scores\n',
    walk: 'Use it when one class is rare. A plain cv=4 does this for you on classifiers.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-08', title: 'cross_validate gives a dict',
    idea: 'cross_validate is like cross_val_score, but it returns a dict with scores and times.',
    brief: 'Run cross_validate on model, X and y. Save the result as results. Return results.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # results = ...\n    return results\n',
    setup: S,
    examples: [{ in: 'sorted(solution(LR, X, y))', out: '["fit_time", "score_time", "test_score"]' }],
    tests: [
      { call: 'sorted(solution(LR, X, y))', expect: '["fit_time", "score_time", "test_score"]', name: 'the keys' },
      { call: 'solution(LR, X, y)["test_score"]', expect: '[0.9, 0.95, 0.85, 1.0, 0.95]', name: 'the test scores' },
      { call: 'solution(LR, X2, y2)["test_score"]', expect: 'cross_val_score(LR, X2, y2)', name: 'other data', hidden: true },
      { call: 'len(solution(LR, X, y)["fit_time"])', expect: '5', name: 'one time per fold', hidden: true }
    ],
    hint: 'results = cross_validate(model, X, y)',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    results = cross_validate(model, X, y)\n    return results\n',
    walk: 'test_score holds the same 5 scores as cross_val_score. The times are in seconds.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-09', title: 'return_train_score=True',
    idea: 'return_train_score=True adds train_score to the dict, so you can compare train and test.',
    brief: 'Run cross_validate with return_train_score=True. Save the result as results. Return results.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    # results = ...\n    return results\n',
    setup: S,
    examples: [{ in: '"train_score" in solution(LR, X, y)', out: 'True' }],
    tests: [
      { call: '"train_score" in solution(LR, X, y)', expect: 'True', name: 'has train_score' },
      { call: 'solution(LR, X, y)["train_score"].mean()', expect: '0.9575', name: 'mean train score' },
      { call: 'solution(LR, X2, y2)["train_score"]', expect: 'cross_validate(LR, X2, y2, return_train_score=True)["train_score"]', name: 'other data', hidden: true },
      { call: 'len(solution(LR, X, y))', expect: '4', name: 'four keys now', hidden: true }
    ],
    hint: 'results = cross_validate(model, X, y, return_train_score=True)',
    solution: 'from sklearn.model_selection import cross_validate\n\ndef solution(model, X, y):\n    results = cross_validate(model, X, y, return_train_score=True)\n    return results\n',
    walk: 'If train is much higher than test, the model overfits.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-10', title: 'cross_val_predict',
    idea: 'cross_val_predict gives one guess per row, made by a model that did not see that row.',
    brief: 'Run cross_val_predict on model, X and y. Save the result as preds. Return preds.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import cross_val_predict\n\ndef solution(model, X, y):\n    # preds = ...\n    return preds\n',
    setup: S,
    examples: [{ in: 'solution(LR, X, y)[:5]', out: '[1, 1, 0, 0, 1]' }],
    tests: [
      { call: 'solution(LR, X, y)[:5]', expect: '[1, 1, 0, 0, 1]', name: 'the first 5 guesses' },
      { call: 'len(solution(LR, X, y))', expect: '100', name: 'one guess per row' },
      { call: '(solution(LR, X, y) == y).mean()', expect: '0.93', name: '93 of 100 right', hidden: true },
      { call: 'solution(LR, X2, y2)', expect: 'cross_val_predict(LR, X2, y2)', name: 'other data', hidden: true }
    ],
    hint: 'preds = cross_val_predict(model, X, y)',
    solution: 'from sklearn.model_selection import cross_val_predict\n\ndef solution(model, X, y):\n    preds = cross_val_predict(model, X, y)\n    return preds\n',
    walk: 'Every row is in a test fold once, so every row gets a fair guess.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-11', title: 'GridSearchCV',
    idea: 'GridSearchCV(model, grid) will try each value in grid, with cross-validation.',
    brief: 'Make a GridSearchCV on model with the grid {"n_neighbors": [1, 3, 5]}. Save it as grid. Return grid.',
    fn: 'solution', sig: 'def solution(model)',
    starter: GS + 'def solution(model):\n    # grid = ...\n    return grid\n',
    setup: S,
    examples: [{ in: 'solution(KNN).param_grid', out: '{"n_neighbors": [1, 3, 5]}' }],
    tests: [
      { call: 'solution(KNN).param_grid', expect: '{"n_neighbors": [1, 3, 5]}', name: 'the grid' },
      { call: 'solution(KNN).estimator', expect: 'KNeighborsClassifier()', name: 'the model' },
      { call: 'hasattr(solution(KNN), "best_params_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'solution(KNN)', expect: 'GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5]})', name: 'the whole search', hidden: true }
    ],
    hint: 'grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]})',
    solution: GS + 'def solution(model):\n    grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]})\n    return grid\n',
    walk: 'The grid is a dict: a setting name and a list of values. Nothing runs until fit.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-12', title: 'Fit the grid search',
    idea: 'grid.fit(X, y) cross-validates every value, then refits the best one on all rows.',
    brief: 'grid is made for you. Fit it on X and y. Return grid.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: GS + 'def solution(model, X, y):\n    grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]})\n    # fit grid on X and y\n    return grid\n',
    setup: S,
    examples: [{ in: 'solution(KNN, X, y).best_params_', out: '{"n_neighbors": 3}' }],
    tests: [
      { call: 'solution(KNN, X, y).best_params_', expect: '{"n_neighbors": 3}', name: 'best value' },
      { call: 'hasattr(solution(KNN, X, y), "best_score_")', expect: 'True', name: 'it is fitted' },
      { call: 'solution(KNN, X2, y2).best_params_', expect: 'GridSearchCV(KNN, {"n_neighbors": [1, 3, 5]}).fit(X2, y2).best_params_', name: 'other data', hidden: true },
      { call: 'solution(KNN, X, y).n_splits_', expect: '5', name: '5 folds each', hidden: true }
    ],
    hint: 'grid.fit(X, y)',
    solution: GS + 'def solution(model, X, y):\n    grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]})\n    grid.fit(X, y)\n    return grid\n',
    walk: '3 values x 5 folds = 15 fits, then one last fit of the best value on all rows.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-13', title: 'best_params_',
    idea: 'After fit, grid.best_params_ is a dict with the value that scored best.',
    brief: 'grid is already fitted. Save its best settings in a variable called best. Return best.',
    fn: 'solution', sig: 'def solution(grid)',
    starter: 'def solution(grid):\n    # best = ...\n    return best\n',
    setup: G,
    examples: [{ in: 'solution(GRID)', out: '{"n_neighbors": 3}' }],
    tests: [
      { call: 'solution(GRID)', expect: '{"n_neighbors": 3}' },
      { call: 'type(solution(GRID)).__name__', expect: '"dict"', name: 'a dict' },
      { call: 'solution(GRID2)', expect: 'GRID2.best_params_', name: 'other grid', hidden: true },
      { call: 'list(solution(GRID2))', expect: '["n_neighbors"]', name: 'one setting', hidden: true }
    ],
    hint: 'best = grid.best_params_',
    solution: 'def solution(grid):\n    best = grid.best_params_\n    return best\n',
    walk: 'n_neighbors=3 had the best mean score over the 5 folds.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-14', title: 'best_score_',
    idea: 'grid.best_score_ is the mean cross-validation score of the best value.',
    brief: 'grid is already fitted. Save its best score in a variable called score. Return score.',
    fn: 'solution', sig: 'def solution(grid)',
    starter: 'def solution(grid):\n    # score = ...\n    return score\n',
    setup: G,
    examples: [{ in: 'solution(GRID)', out: '0.94' }],
    tests: [
      { call: 'solution(GRID)', expect: '0.94' },
      { call: 'solution(GRID) <= 1.0', expect: 'True', name: 'a score from 0 to 1' },
      { call: 'solution(GRID2)', expect: 'GRID2.best_score_', name: 'other grid', hidden: true },
      { call: 'solution(GRID) == GRID.cv_results_["mean_test_score"].max()', expect: 'True', name: 'the top mean score', hidden: true }
    ],
    hint: 'score = grid.best_score_',
    solution: 'def solution(grid):\n    score = grid.best_score_\n    return score\n',
    walk: 'It is a cross-validation score, so it is fairer than a score on the training rows.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-15', title: 'best_estimator_',
    idea: 'grid.best_estimator_ is the best model, already refitted on all the rows.',
    brief: 'grid is already fitted. Save its best model in a variable called best. Return best.',
    fn: 'solution', sig: 'def solution(grid)',
    starter: 'def solution(grid):\n    # best = ...\n    return best\n',
    setup: G,
    examples: [{ in: 'solution(GRID)', out: 'KNeighborsClassifier(n_neighbors=3)' }],
    tests: [
      { call: 'solution(GRID)', expect: 'KNeighborsClassifier(n_neighbors=3)' },
      { call: 'solution(GRID).predict(X_new)', expect: '[1, 0, 0, 0]', name: 'it can predict' },
      { call: 'solution(GRID2)', expect: 'GRID2.best_estimator_', name: 'other grid', hidden: true },
      { call: 'solution(GRID) is GRID.best_estimator_', expect: 'True', name: 'the model itself', hidden: true }
    ],
    hint: 'best = grid.best_estimator_',
    solution: 'def solution(grid):\n    best = grid.best_estimator_\n    return best\n',
    walk: 'It is a normal fitted model: you can predict or score with it.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-16', title: 'cv_results_',
    idea: 'grid.cv_results_ is a dict with the scores of every value it tried.',
    brief: 'grid is already fitted. Save its cv_results_ in a variable called results. Return results.',
    fn: 'solution', sig: 'def solution(grid)',
    starter: 'def solution(grid):\n    # results = ...\n    return results\n',
    setup: G,
    examples: [{ in: 'solution(GRID)["mean_test_score"]', out: '[0.88, 0.94, 0.93]' }],
    tests: [
      { call: 'solution(GRID)["mean_test_score"]', expect: '[0.88, 0.94, 0.93]', name: 'mean score per value' },
      { call: '"params" in solution(GRID)', expect: 'True', name: 'has params' },
      { call: 'solution(GRID)["rank_test_score"]', expect: '[3, 1, 2]', name: 'the ranks', hidden: true },
      { call: 'solution(GRID2)["mean_test_score"]', expect: 'GRID2.cv_results_["mean_test_score"]', name: 'other grid', hidden: true }
    ],
    hint: 'results = grid.cv_results_',
    solution: 'def solution(grid):\n    results = grid.cv_results_\n    return results\n',
    walk: 'mean_test_score lines up with the grid 1, 3, 5. The best is n_neighbors=3.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-17', title: 'grid.predict',
    idea: 'A fitted grid can predict straight away. It uses the best model.',
    brief: 'grid is already fitted. Predict X_new and save it as preds. Return preds.',
    fn: 'solution', sig: 'def solution(grid, X_new)',
    starter: 'def solution(grid, X_new):\n    # preds = ...\n    return preds\n',
    setup: G,
    examples: [{ in: 'solution(GRID, X_new)', out: '[1, 0, 0, 0]' }],
    tests: [
      { call: 'solution(GRID, X_new)', expect: '[1, 0, 0, 0]' },
      { call: 'solution(GRID, X).shape', expect: '(100,)', name: 'one guess per row' },
      { call: 'solution(GRID2, X2)', expect: 'GRID2.predict(X2)', name: 'other grid', hidden: true },
      { call: 'solution(GRID, X2)', expect: 'GRID.best_estimator_.predict(X2)', name: 'same as the best model', hidden: true }
    ],
    hint: 'preds = grid.predict(X_new)',
    solution: 'def solution(grid, X_new):\n    preds = grid.predict(X_new)\n    return preds\n',
    walk: 'grid.predict is the same as grid.best_estimator_.predict.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-18', title: 'cv=3 in the grid',
    idea: 'GridSearchCV takes cv too. cv=3 uses 3 folds for each value.',
    brief: 'Make the grid with cv=3 and save it as grid. The fit line is given. Return grid.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: GS + 'def solution(model, X, y):\n    # grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, ...)\n    grid.fit(X, y)\n    return grid\n',
    setup: S,
    examples: [{ in: 'solution(KNN, X, y).n_splits_', out: '3' }],
    tests: [
      { call: 'solution(KNN, X, y).n_splits_', expect: '3', name: '3 folds' },
      { call: 'solution(KNN, X, y).best_params_', expect: '{"n_neighbors": 5}', name: 'best value' },
      { call: 'solution(KNN, X, y).best_score_', expect: 'GridSearchCV(KNN, {"n_neighbors": [1, 3, 5]}, cv=3).fit(X, y).best_score_', name: 'best score', hidden: true },
      { call: 'solution(KNN, X2, y2).best_params_', expect: 'GridSearchCV(KNN, {"n_neighbors": [1, 3, 5]}, cv=3).fit(X2, y2).best_params_', name: 'other data', hidden: true }
    ],
    hint: 'grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, cv=3)',
    solution: GS + 'def solution(model, X, y):\n    grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, cv=3)\n    grid.fit(X, y)\n    return grid\n',
    walk: 'Fewer folds is faster. Here the best value moved from 3 to 5.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-19', title: 'scoring in the grid',
    idea: 'scoring="f1" makes the grid pick the value with the best F1, not accuracy.',
    brief: 'Make the grid with scoring="f1" and save it as grid. The fit line is given. Return grid.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: GS + 'def solution(model, X, y):\n    # grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, ...)\n    grid.fit(X, y)\n    return grid\n',
    setup: S,
    examples: [{ in: 'solution(KNN, X, y).best_score_', out: '0.938' }],
    tests: [
      { call: 'solution(KNN, X, y).best_score_', expect: '0.938', name: 'best F1' },
      { call: 'solution(KNN, X, y).scoring', expect: '"f1"', name: 'scoring is f1' },
      { call: 'solution(KNN, X, y).best_params_', expect: '{"n_neighbors": 3}', name: 'best value', hidden: true },
      { call: 'solution(KNN, X2, y2).best_score_', expect: 'GridSearchCV(KNN, {"n_neighbors": [1, 3, 5]}, scoring="f1").fit(X2, y2).best_score_', name: 'other data', hidden: true }
    ],
    hint: 'grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, scoring="f1")',
    solution: GS + 'def solution(model, X, y):\n    grid = GridSearchCV(model, {"n_neighbors": [1, 3, 5]}, scoring="f1")\n    grid.fit(X, y)\n    return grid\n',
    walk: 'best_score_ is now an F1 score. Pick the metric that fits your problem.',
    complexity: 'n/a', tol: 0.001 },

  { topic: 'cv', id: 'cv-20', title: 'RandomizedSearchCV',
    idea: 'RandomizedSearchCV tries only n_iter random values from the grid. Faster on big grids.',
    brief: 'Make a RandomizedSearchCV on model and params with n_iter=4 and random_state=0. Save it as search.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y):\n    params = {"n_neighbors": [1, 3, 5, 7, 9, 11]}\n    # search = ...\n    search.fit(X, y)\n    return search\n',
    setup: S,
    examples: [{ in: 'solution(KNN, X, y).best_params_', out: '{"n_neighbors": 11}' }],
    tests: [
      { call: 'solution(KNN, X, y).best_params_', expect: '{"n_neighbors": 11}', name: 'best value' },
      { call: 'solution(KNN, X, y).n_iter', expect: '4', name: 'n_iter is 4' },
      { call: 'len(solution(KNN, X, y).cv_results_["params"])', expect: '4', name: 'only 4 values tried', hidden: true },
      { call: 'solution(KNN, X2, y2).best_params_', expect: 'RandomizedSearchCV(KNN, {"n_neighbors": [1, 3, 5, 7, 9, 11]}, n_iter=4, random_state=0).fit(X2, y2).best_params_', name: 'other data', hidden: true }
    ],
    hint: 'search = RandomizedSearchCV(model, params, n_iter=4, random_state=0)',
    solution: 'from sklearn.model_selection import RandomizedSearchCV\n\ndef solution(model, X, y):\n    params = {"n_neighbors": [1, 3, 5, 7, 9, 11]}\n    search = RandomizedSearchCV(model, params, n_iter=4, random_state=0)\n    search.fit(X, y)\n    return search\n',
    walk: '4 of the 6 values were tried. random_state=0 picks the same 4 each time.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-21', title: 'Tune a pipeline step: model__C',
    idea: 'To tune a step in a pipeline, join the step name and the setting with two underscores: "model__C".',
    brief: 'Make a GridSearchCV on pipe with the grid {"model__C": [0.01, 0.1, 1]}. Save it as grid. Return grid.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    # grid = ...\n    grid.fit(X, y)\n    return grid\n',
    setup: S,
    examples: [{ in: 'solution(X, y).best_params_', out: '{"model__C": 0.1}' }],
    tests: [
      { call: 'solution(X, y).best_params_', expect: '{"model__C": 0.1}', name: 'best C' },
      { call: 'solution(X, y).best_score_', expect: '0.94', name: 'best score' },
      { call: 'solution(X, y).best_estimator_[1]', expect: 'LogisticRegression(C=0.1)', name: 'the best model step', hidden: true },
      { call: 'solution(X2, y2).best_params_', expect: 'GridSearchCV(Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]), {"model__C": [0.01, 0.1, 1]}).fit(X2, y2).best_params_', name: 'other data', hidden: true }
    ],
    hint: 'grid = GridSearchCV(pipe, {"model__C": [0.01, 0.1, 1]})',
    solution: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    grid = GridSearchCV(pipe, {"model__C": [0.01, 0.1, 1]})\n    grid.fit(X, y)\n    return grid\n',
    walk: '"model" is the step name and C is its setting. The scaler is refitted in every fold.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-22', title: 'Capstone: tune, then test', capstone: true,
    idea: 'Tune on the training rows only, then score the best model once on the test rows.',
    brief: 'Grid search KNeighborsClassifier() over n_neighbors 1, 3, 5 on X and y. Score best_estimator_ on X_test, y_test. Return acc.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_test, y_test):\n    # grid = GridSearchCV(...)\n    # fit grid on X and y\n    # acc = score best_estimator_ on X_test and y_test\n    return acc\n',
    setup: CAP,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.92' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.92' },
      { call: 'solution(X_train, y_train, X_train, y_train)', expect: 'REF_TUNE(X_train, y_train, X_train, y_train)', name: 'the training rows', hidden: true },
      { call: 'solution(X2_train, y2_train, X2_test, y2_test)', expect: 'REF_TUNE(X2_train, y2_train, X2_test, y2_test)', name: 'other data', hidden: true },
      { call: 'solution(X_test, y_test, X_train, y_train)', expect: 'REF_TUNE(X_test, y_test, X_train, y_train)', name: 'swapped rows', hidden: true }
    ],
    hint: 'grid = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5]})',
    solution: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_test, y_test):\n    grid = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5]})\n    grid.fit(X, y)\n    acc = grid.best_estimator_.score(X_test, y_test)\n    return acc\n',
    walk: 'The test rows play no part in the tuning, so the final score is honest.',
    complexity: 'n/a' },

  { topic: 'cv', id: 'cv-23', title: 'Capstone: cross-validate a pipeline', capstone: true,
    idea: 'Cross-validate a whole pipeline with your own shuffled folds.',
    brief: 'Cross-validate a StandardScaler + LogisticRegression pipeline on X, y with KFold(shuffle=True, random_state=0). Return scores.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.model_selection import cross_val_score, KFold\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    # kf = KFold(...)\n    # pipe = make_pipeline(...)\n    # scores = cross_val_score(...)\n    return scores\n',
    setup: CAP,
    examples: [{ in: 'solution(X, y)', out: '[0.95, 1.0, 0.8, 0.95, 0.95]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[0.95, 1.0, 0.8, 0.95, 0.95]' },
      { call: 'len(solution(X, y))', expect: '5', name: 'five scores' },
      { call: 'solution(X2, y2)', expect: 'REF_CV(X2, y2)', name: 'other data', hidden: true },
      { call: 'solution(XBIG, y2)', expect: 'REF_CV(XBIG, y2)', name: 'a column in big units', hidden: true }
    ],
    hint: 'kf = KFold(shuffle=True, random_state=0)',
    solution: 'from sklearn.model_selection import cross_val_score, KFold\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(X, y):\n    kf = KFold(shuffle=True, random_state=0)\n    pipe = make_pipeline(StandardScaler(), LogisticRegression())\n    scores = cross_val_score(pipe, X, y, cv=kf)\n    return scores\n',
    walk: 'The scaler is fitted inside each fold, so no test row leaks into training.',
    complexity: 'n/a' }

  );
})();
