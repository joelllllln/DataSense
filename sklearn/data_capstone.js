/* scikit-learn Trainer — topic "capstone": Put it together (16 lessons). Short end-to-end flows; each lesson adds one new combination of known library lines. */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Data is built here and hidden from the learner. */
  var BASE = [
    'from sklearn.datasets import make_classification, make_regression, make_blobs',
    'from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV',
    'from sklearn.linear_model import LogisticRegression, LinearRegression',
    'from sklearn.neighbors import KNeighborsClassifier',
    'from sklearn.tree import DecisionTreeClassifier',
    'from sklearn.pipeline import make_pipeline',
    'from sklearn.preprocessing import StandardScaler',
    'from sklearn.decomposition import PCA',
    'from sklearn.cluster import KMeans',
    'from sklearn.metrics import accuracy_score, f1_score, root_mean_squared_error',
    'def _cls(seed, sizes=(1, 100, 0.01, 10)):',
    '    X, y = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=seed)',
    '    return X * np.array(sizes), y',
    'def _split(X, y):',
    '    return train_test_split(X, y, random_state=0)',
    'def _pipe(model=None):',
    '    return make_pipeline(StandardScaler(), model if model is not None else LogisticRegression())'
  ].join('\n') + '\n';
  /* Columns of very different sizes, so scaling matters. */
  var CLS = BASE + 'X, y = _cls(3)\nX2, y2 = _cls(2)\nX3, y3 = _cls(4)\n';
  /* Same rows without the size change: a plain model does well. */
  var PLAIN = BASE + 'X, y = _cls(3, (1, 1, 1, 1))\nX2, y2 = _cls(2, (1, 1, 1, 1))\nX3, y3 = _cls(4, (1, 1, 1, 1))\n';
  var SPLITS = [
    'X_train, X_test, y_train, y_test = _split(X, y)',
    'A_train, A_test, b_train, b_test = _split(X2, y2)',
    'C_train, C_test, d_train, d_test = _split(X3, y3)'
  ].join('\n') + '\n';
  /* Class 1 is rare (about 15% of rows). */
  var IMB = BASE + [
    'def _imb(seed):',
    '    X, y = make_classification(n_samples=300, n_features=4, n_informative=2, n_redundant=0, weights=[0.85], random_state=seed)',
    '    return X * np.array([1, 100, 0.01, 10]), y',
    'X, y = _imb(1)\nX2, y2 = _imb(2)\nX3, y3 = _imb(4)'
  ].join('\n') + '\n';
  var REG = BASE + [
    'def _reg(seed):',
    '    return make_regression(n_samples=200, n_features=3, noise=10, random_state=seed)',
    'X, y = _reg(0)\nX2, y2 = _reg(1)\nX3, y3 = _reg(2)'
  ].join('\n') + '\n';
  /* 6 columns, 2 informative and 3 copies mixed from them: PCA can squeeze them. */
  var RED = BASE + [
    'def _red(seed):',
    '    X, y = make_classification(n_samples=200, n_features=6, n_informative=2, n_redundant=3, random_state=seed)',
    '    return X * np.array([1, 10, 100, 1, 0.1, 1]), y',
    'X, y = _red(0)\nX2, y2 = _red(1)\nX3, y3 = _red(2)'
  ].join('\n') + '\n';
  var CLU = BASE + [
    'S = np.array([[1, 1], [2, 1], [1, 5], [2, 5], [9, 9], [10, 9]])',
    'X, _ = make_blobs(n_samples=150, centers=3, n_features=4, random_state=0)',
    'X = X * np.array([1, 1, 10, 100])',
    'X2, _ = make_blobs(n_samples=120, centers=4, n_features=3, random_state=1)',
    'X2 = X2 * np.array([1, 10, 100])',
    'def _clu(X):',
    '    return make_pipeline(StandardScaler(), PCA(n_components=2), KMeans(n_clusters=3, n_init=10, random_state=0)).fit_predict(X)',
    'LC = _clu(X)\nLC2 = _clu(X2)'
  ].join('\n') + '\n';

  var I_SPLIT = 'from sklearn.model_selection import train_test_split\n';
  var I_LR = 'from sklearn.linear_model import LogisticRegression\n';
  var I_PIPE = 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n';
  var I_CV = 'from sklearn.model_selection import cross_val_score\n';
  var I_GRID = 'from sklearn.model_selection import GridSearchCV\n';
  var SIG4 = 'def solution(X_train, X_test, y_train, y_test)';
  var CALL4 = 'solution(X_train, X_test, y_train, y_test)';
  var CALL4A = 'solution(A_train, A_test, b_train, b_test)';
  var CALL4C = 'solution(C_train, C_test, d_train, d_test)';
  var SPLIT_LINE = '    X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n';
  var PIPE_LINE = '    model = make_pipeline(StandardScaler(), LogisticRegression())\n';
  var GRID_LINE = '    grid = GridSearchCV(model, {"logisticregression__C": [0.1, 1, 10]}, cv=5)\n';

  window.LESSONS.push(

  { topic: 'capstone', id: 'capstone-01', title: 'Split, fit, score',
    idea: 'A whole flow: split the data, make a model, fit it on train, score it on test.',
    brief: 'The split is done. Make a LogisticRegression, fit it on the train part, score it on the test part. Return score.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_SPLIT + I_LR + '\ndef solution(X, y):\n' + SPLIT_LINE + '    # model = ...\n    # fit model on the train part\n    # score = ... (on the test part)\n    return score\n',
    setup: PLAIN + 'def _flow(X, y):\n    a, b, c, d = _split(X, y)\n    return LogisticRegression().fit(a, c).score(b, d)\nE2 = _flow(X2, y2)\nE3 = _flow(X3, y3)\n',
    examples: [{ in: 'solution(X, y)', out: '0.96' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.96' },
      { call: 'solution(X, y) > 0.5', expect: 'True', name: 'better than guessing' },
      { call: 'solution(X2, y2)', expect: 'E2', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'E3', name: 'more data', hidden: true }
    ],
    hint: 'score = model.score(X_test, y_test)',
    solution: I_SPLIT + I_LR + '\ndef solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression()\n    model.fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    walk: 'Fit only on the train part. The test rows are new to the model, so their score is fair.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-02', title: 'predict, then accuracy_score',
    idea: 'accuracy_score(y_test, preds) compares the true answers with the guesses.',
    brief: 'The model is fitted. Predict X_test into preds. Then save accuracy_score(y_test, preds) in acc. Return acc.',
    fn: 'solution', sig: SIG4,
    starter: I_LR + 'from sklearn.metrics import accuracy_score\n\n' + SIG4 + ':\n    model = LogisticRegression()\n    model.fit(X_train, y_train)\n    # preds = ...\n    # acc = ...\n    return acc\n',
    setup: PLAIN + SPLITS + 'def _acc(a, b, c, d):\n    return accuracy_score(d, LogisticRegression().fit(a, c).predict(b))\nE2 = _acc(A_train, A_test, b_train, b_test)\nE3 = _acc(C_train, C_test, d_train, d_test)\n',
    examples: [{ in: CALL4, out: '0.96' }],
    tests: [
      { call: CALL4, expect: '0.96' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: CALL4 + ' == LogisticRegression().fit(X_train, y_train).score(X_test, y_test)', expect: 'True', name: 'same as model.score', hidden: true }
    ],
    hint: 'acc = accuracy_score(y_test, preds)',
    solution: I_LR + 'from sklearn.metrics import accuracy_score\n\n' + SIG4 + ':\n    model = LogisticRegression()\n    model.fit(X_train, y_train)\n    preds = model.predict(X_test)\n    acc = accuracy_score(y_test, preds)\n    return acc\n',
    walk: 'Accuracy is the share of guesses that are right. It is the same number model.score gives.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-03', title: 'Scale and model in one pipeline',
    idea: 'make_pipeline(StandardScaler(), model) scales X, then runs the model. It acts like one model.',
    brief: 'Make a pipeline of StandardScaler() and LogisticRegression(). Save it in model. The rest is done. Return score.',
    fn: 'solution', sig: SIG4,
    starter: I_PIPE + I_LR + '\n' + SIG4 + ':\n    # model = ...\n    model.fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    setup: CLS + SPLITS + 'E2 = _pipe().fit(A_train, b_train).score(A_test, b_test)\nE3 = _pipe().fit(C_train, d_train).score(C_test, d_test)\n',
    examples: [{ in: CALL4, out: '0.96' }],
    tests: [
      { call: CALL4, expect: '0.96' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: CALL4 + ' > LogisticRegression().fit(X_train, y_train).score(X_test, y_test)', expect: 'True', name: 'beats no scaling', hidden: true }
    ],
    hint: 'model = make_pipeline(StandardScaler(), LogisticRegression())',
    solution: I_PIPE + I_LR + '\n' + SIG4 + ':\n' + PIPE_LINE + '    model.fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    walk: 'The columns of X have very different sizes. Without scaling the score is 0.58; with it, 0.96.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-04', title: 'cross_val_score on a pipeline',
    idea: 'cross_val_score(model, X, y, cv=5) fits and scores the pipeline on 5 different splits.',
    brief: 'The pipeline is made. Run cross_val_score on X and y with cv=5. Save it in scores. Return scores.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_PIPE + I_LR + I_CV + '\ndef solution(X, y):\n' + PIPE_LINE + '    # scores = ...\n    return scores\n',
    setup: CLS + 'CV2 = cross_val_score(_pipe(), X2, y2, cv=5)\n',
    examples: [{ in: 'solution(X, y)', out: '[0.95, 0.95, 0.9, 0.925, 0.95]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[0.95, 0.95, 0.9, 0.925, 0.95]' },
      { call: 'solution(X, y).mean()', expect: '0.935', name: 'the mean score' },
      { call: 'len(solution(X2, y2))', expect: '5', name: 'five scores', hidden: true },
      { call: 'solution(X2, y2)', expect: 'CV2', name: 'other data', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y, cv=5)',
    solution: I_PIPE + I_LR + I_CV + '\ndef solution(X, y):\n' + PIPE_LINE + '    scores = cross_val_score(model, X, y, cv=5)\n    return scores\n',
    walk: 'Each split trains on 4/5 of the rows and tests on the rest. The mean is a steadier score.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-05', title: 'scoring="f1" in cross_val_score',
    idea: 'cross_val_score uses accuracy by default. scoring="f1" asks for the F1 score instead.',
    brief: 'Run cross_val_score on X and y with cv=5 and scoring="f1". Save it in scores. Return scores.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_PIPE + I_LR + I_CV + '\ndef solution(X, y):\n' + PIPE_LINE + '    # scores = ...\n    return scores\n',
    setup: IMB + 'F1A = cross_val_score(_pipe(), X, y, cv=5, scoring="f1")\nF2 = cross_val_score(_pipe(), X2, y2, cv=5, scoring="f1")\n', tol: 0.001,
    examples: [{ in: 'solution(X, y).mean()', out: '0.772' }],
    tests: [
      { call: 'solution(X, y).mean()', expect: '0.772' },
      { call: 'len(solution(X, y))', expect: '5', name: 'five scores' },
      { call: 'solution(X, y)', expect: 'F1A', name: 'each F1 score', hidden: true },
      { call: 'solution(X2, y2)', expect: 'F2', name: 'other data', hidden: true }
    ],
    hint: 'scores = cross_val_score(model, X, y, cv=5, scoring="f1")',
    solution: I_PIPE + I_LR + I_CV + '\ndef solution(X, y):\n' + PIPE_LINE + '    scores = cross_val_score(model, X, y, cv=5, scoring="f1")\n    return scores\n',
    walk: 'Class 1 is rare here. Accuracy is about 0.94, but F1 (0.77) shows how well class 1 is found.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-06', title: 'GridSearchCV on a pipeline step',
    idea: 'To tune a step inside a pipeline, name it step__param, like "logisticregression__C".',
    brief: 'Make GridSearchCV(model, {"logisticregression__C": [0.1, 1, 10]}, cv=5). Save it in grid. Return grid.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n' + PIPE_LINE + '    # grid = ...\n    grid.fit(X, y)\n    return grid\n',
    setup: CLS + 'G2 = GridSearchCV(_pipe(), {"logisticregression__C": [0.1, 1, 10]}, cv=5).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).best_score_', out: '0.94' }],
    tests: [
      { call: 'solution(X, y).best_score_', expect: '0.94' },
      { call: 'solution(X, y).n_splits_', expect: '5', name: 'five folds' },
      { call: 'solution(X, y).best_params_', expect: '{"logisticregression__C": 10}', name: 'best C', hidden: true },
      { call: 'solution(X2, y2).best_params_', expect: 'G2.best_params_', name: 'other data', hidden: true }
    ],
    hint: 'grid = GridSearchCV(model, {"logisticregression__C": [0.1, 1, 10]}, cv=5)',
    solution: I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n' + PIPE_LINE + GRID_LINE + '    grid.fit(X, y)\n    return grid\n',
    walk: 'make_pipeline names each step after its class, in lower case. Two underscores join step and parameter.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-07', title: 'best_params_',
    idea: 'After fit, grid.best_params_ holds the setting that scored best.',
    brief: 'grid is made and fitted. Read its best settings into a variable called best. Return best.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n' + PIPE_LINE + GRID_LINE + '    grid.fit(X, y)\n    # best = ...\n    return best\n',
    setup: CLS + 'G2 = GridSearchCV(_pipe(), {"logisticregression__C": [0.1, 1, 10]}, cv=5).fit(X2, y2)\nG3 = GridSearchCV(_pipe(), {"logisticregression__C": [0.1, 1, 10]}, cv=5).fit(X3, y3)\n',
    examples: [{ in: 'solution(X, y)', out: '{"logisticregression__C": 10}' }],
    tests: [
      { call: 'solution(X, y)', expect: '{"logisticregression__C": 10}' },
      { call: 'solution(X2, y2)', expect: 'G2.best_params_', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'G3.best_params_', name: 'more data', hidden: true },
      { call: 'list(solution(X, y))', expect: '["logisticregression__C"]', name: 'a dict with one key', hidden: true }
    ],
    hint: 'best = grid.best_params_',
    solution: I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n' + PIPE_LINE + GRID_LINE + '    grid.fit(X, y)\n    best = grid.best_params_\n    return best\n',
    walk: 'best_params_ is a dict. Its key is the step__param name you put in the grid.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-08', title: 'best_estimator_ on the test set',
    idea: 'grid.best_estimator_ is the best pipeline, refit on all the train rows. Test it once at the end.',
    brief: 'grid is fitted on the train part. Score grid.best_estimator_ on X_test and y_test. Save it in score. Return score.',
    fn: 'solution', sig: SIG4,
    starter: I_PIPE + I_LR + I_GRID + '\n' + SIG4 + ':\n' + PIPE_LINE + GRID_LINE + '    grid.fit(X_train, y_train)\n    # score = ...\n    return score\n',
    setup: CLS + SPLITS + 'def _best(a, b, c, d):\n    g = GridSearchCV(_pipe(), {"logisticregression__C": [0.1, 1, 10]}, cv=5).fit(a, c)\n    return g.best_estimator_.score(b, d)\nE2 = _best(A_train, A_test, b_train, b_test)\nE3 = _best(C_train, C_test, d_train, d_test)\n',
    examples: [{ in: CALL4, out: '0.96' }],
    tests: [
      { call: CALL4, expect: '0.96' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: '0 <= ' + CALL4C + ' <= 1', expect: 'True', name: 'a score from 0 to 1', hidden: true }
    ],
    hint: 'score = grid.best_estimator_.score(X_test, y_test)',
    solution: I_PIPE + I_LR + I_GRID + '\n' + SIG4 + ':\n' + PIPE_LINE + GRID_LINE + '    grid.fit(X_train, y_train)\n    score = grid.best_estimator_.score(X_test, y_test)\n    return score\n',
    walk: 'The grid picks C with the train part only. The test part stays unseen until this last line.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-09', title: 'f1_score on the test set',
    idea: 'f1_score(y_test, preds) mixes precision and recall. It is useful when one class is rare.',
    brief: 'The pipeline is fitted. Predict X_test into preds. Then save f1_score(y_test, preds) in f1. Return f1.',
    fn: 'solution', sig: SIG4,
    starter: I_PIPE + I_LR + 'from sklearn.metrics import f1_score\n\n' + SIG4 + ':\n' + PIPE_LINE + '    model.fit(X_train, y_train)\n    # preds = ...\n    # f1 = ...\n    return f1\n',
    setup: IMB + SPLITS + 'def _f1(a, b, c, d):\n    return f1_score(d, _pipe().fit(a, c).predict(b))\nE2 = _f1(A_train, A_test, b_train, b_test)\nE3 = _f1(C_train, C_test, d_train, d_test)\n', tol: 0.001,
    examples: [{ in: CALL4, out: '0.786' }],
    tests: [
      { call: CALL4, expect: '0.786' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: CALL4 + ' < 0.9', expect: 'True', name: 'lower than accuracy (0.92)', hidden: true }
    ],
    hint: 'f1 = f1_score(y_test, preds)',
    solution: I_PIPE + I_LR + 'from sklearn.metrics import f1_score\n\n' + SIG4 + ':\n' + PIPE_LINE + '    model.fit(X_train, y_train)\n    preds = model.predict(X_test)\n    f1 = f1_score(y_test, preds)\n    return f1\n',
    walk: 'Only 14 of the 75 test rows are class 1. Accuracy is 0.92, but F1 shows how well those 14 are found.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-10', title: 'A regression flow: RMSE',
    idea: 'For numbers the flow is the same: fit, predict, then root_mean_squared_error.',
    brief: 'The model is fitted. Predict X_test into preds. Save root_mean_squared_error(y_test, preds) in rmse. Return rmse.',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import root_mean_squared_error\n\n' + SIG4 + ':\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    # preds = ...\n    # rmse = ...\n    return rmse\n',
    setup: REG + SPLITS + 'def _rmse(a, b, c, d):\n    return root_mean_squared_error(d, LinearRegression().fit(a, c).predict(b))\nE2 = _rmse(A_train, A_test, b_train, b_test)\nE3 = _rmse(C_train, C_test, d_train, d_test)\n', tol: 0.001,
    examples: [{ in: CALL4, out: '10.14' }],
    tests: [
      { call: CALL4, expect: '10.14' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: CALL4 + ' > 0', expect: 'True', name: 'an error is never negative', hidden: true }
    ],
    hint: 'rmse = root_mean_squared_error(y_test, preds)',
    solution: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import root_mean_squared_error\n\n' + SIG4 + ':\n    model = LinearRegression()\n    model.fit(X_train, y_train)\n    preds = model.predict(X_test)\n    rmse = root_mean_squared_error(y_test, preds)\n    return rmse\n',
    walk: 'RMSE is in the units of y. The data has noise of about 10, so 10.14 is close to the best.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-11', title: 'PCA inside a pipeline',
    idea: 'A pipeline can hold more steps: scale, then PCA, then the model.',
    brief: 'Make a pipeline of StandardScaler(), PCA(n_components=2) and LogisticRegression(). Save it in model. Return score.',
    fn: 'solution', sig: SIG4,
    starter: I_PIPE + 'from sklearn.decomposition import PCA\n' + I_LR + '\n' + SIG4 + ':\n    # model = ...\n    model.fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    setup: RED + SPLITS + 'def _pca(a, b, c, d):\n    return make_pipeline(StandardScaler(), PCA(n_components=2), LogisticRegression()).fit(a, c).score(b, d)\nE2 = _pca(A_train, A_test, b_train, b_test)\nE3 = _pca(C_train, C_test, d_train, d_test)\n',
    examples: [{ in: CALL4, out: '0.96' }],
    tests: [
      { call: CALL4, expect: '0.96' },
      { call: CALL4A, expect: 'E2', name: 'other data', hidden: true },
      { call: CALL4C, expect: 'E3', name: 'more data', hidden: true },
      { call: '0 <= ' + CALL4A + ' <= 1', expect: 'True', name: 'a score from 0 to 1', hidden: true }
    ],
    hint: 'model = make_pipeline(StandardScaler(), PCA(n_components=2), LogisticRegression())',
    solution: I_PIPE + 'from sklearn.decomposition import PCA\n' + I_LR + '\n' + SIG4 + ':\n    model = make_pipeline(StandardScaler(), PCA(n_components=2), LogisticRegression())\n    model.fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    walk: 'PCA squeezes 6 columns into 2 before the model. Scale first, so no column wins by its size.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-12', title: 'A clustering flow',
    idea: 'Clustering has no y and no split. End the pipeline in KMeans and use fit_predict.',
    brief: 'km is made. Make a pipeline of StandardScaler(), PCA(n_components=2) and km. Save fit_predict(X) in labels. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: I_PIPE + 'from sklearn.decomposition import PCA\nfrom sklearn.cluster import KMeans\n\ndef solution(X):\n    km = KMeans(n_clusters=3, n_init=10, random_state=0)\n    # model = ...\n    # labels = ...\n    return labels\n',
    setup: CLU,
    examples: [{ in: 'solution(S)', out: '[2, 2, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(S)', expect: '[2, 2, 0, 0, 1, 1]' },
      { call: 'len(set(solution(X)))', expect: '3', name: 'three groups' },
      { call: 'solution(X)', expect: 'LC', name: 'other data', hidden: true },
      { call: 'solution(X2)', expect: 'LC2', name: 'more data', hidden: true }
    ],
    hint: 'model = make_pipeline(StandardScaler(), PCA(n_components=2), km)',
    solution: I_PIPE + 'from sklearn.decomposition import PCA\nfrom sklearn.cluster import KMeans\n\ndef solution(X):\n    km = KMeans(n_clusters=3, n_init=10, random_state=0)\n    model = make_pipeline(StandardScaler(), PCA(n_components=2), km)\n    labels = model.fit_predict(X)\n    return labels\n',
    walk: 'No split and no score: the labels are the answer. KMeans groups the 2 PCA columns.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-13', title: 'Compare two models with one function',
    idea: 'Write the flow once, with the model as an argument. Call it once per model to compare.',
    brief: 'Put StandardScaler() and the given model in a pipeline called pipe. Fit on train, score on test. Return score.',
    fn: 'solution', sig: 'def solution(model, X, y)',
    starter: I_SPLIT + I_PIPE + '\ndef solution(model, X, y):\n' + SPLIT_LINE + '    # pipe = ...\n    # fit pipe on the train part\n    # score = ... (on the test part)\n    return score\n',
    setup: CLS + 'def _cmp(m, X, y):\n    a, b, c, d = _split(X, y)\n    return _pipe(m).fit(a, c).score(b, d)\nT1 = _cmp(DecisionTreeClassifier(random_state=0), X, y)\nK2 = _cmp(KNeighborsClassifier(), X2, y2)\n',
    examples: [{ in: 'solution(LogisticRegression(), X, y)', out: '0.96' }, { in: 'solution(KNeighborsClassifier(), X, y)', out: '0.92' }],
    tests: [
      { call: 'solution(LogisticRegression(), X, y)', expect: '0.96' },
      { call: 'solution(KNeighborsClassifier(), X, y)', expect: '0.92', name: 'a second model' },
      { call: 'solution(DecisionTreeClassifier(random_state=0), X, y)', expect: 'T1', name: 'a tree', hidden: true },
      { call: 'solution(KNeighborsClassifier(), X2, y2)', expect: 'K2', name: 'other data', hidden: true }
    ],
    hint: 'pipe = make_pipeline(StandardScaler(), model)',
    solution: I_SPLIT + I_PIPE + '\ndef solution(model, X, y):\n' + SPLIT_LINE + '    pipe = make_pipeline(StandardScaler(), model)\n    pipe.fit(X_train, y_train)\n    score = pipe.score(X_test, y_test)\n    return score\n',
    walk: 'The same lines run for every model, so the scores are fair to compare. Here 0.96 beats 0.92.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-14', title: 'Tune KNN: n_neighbors in a grid',
    idea: 'The step name follows the class: KNeighborsClassifier becomes "kneighborsclassifier".',
    brief: 'Grid search "kneighborsclassifier__n_neighbors" over [1, 3, 5, 7, 9] with cv=5. Save it in grid. Return best.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_PIPE + 'from sklearn.neighbors import KNeighborsClassifier\n' + I_GRID + '\ndef solution(X, y):\n    model = make_pipeline(StandardScaler(), KNeighborsClassifier())\n    # grid = ...\n    grid.fit(X, y)\n    best = grid.best_params_\n    return best\n',
    setup: CLS + 'def _knn(X, y):\n    g = GridSearchCV(_pipe(KNeighborsClassifier()), {"kneighborsclassifier__n_neighbors": [1, 3, 5, 7, 9]}, cv=5)\n    return g.fit(X, y).best_params_\nB2 = _knn(X2, y2)\nB3 = _knn(X3, y3)\n',
    examples: [{ in: 'solution(X, y)', out: '{"kneighborsclassifier__n_neighbors": 9}' }],
    tests: [
      { call: 'solution(X, y)', expect: '{"kneighborsclassifier__n_neighbors": 9}' },
      { call: 'solution(X2, y2)', expect: 'B2', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'B3', name: 'more data', hidden: true },
      { call: 'list(solution(X, y))', expect: '["kneighborsclassifier__n_neighbors"]', name: 'a dict with one key', hidden: true }
    ],
    hint: 'grid = GridSearchCV(model, {"kneighborsclassifier__n_neighbors": [1, 3, 5, 7, 9]}, cv=5)',
    solution: I_PIPE + 'from sklearn.neighbors import KNeighborsClassifier\n' + I_GRID + '\ndef solution(X, y):\n    model = make_pipeline(StandardScaler(), KNeighborsClassifier())\n    grid = GridSearchCV(model, {"kneighborsclassifier__n_neighbors": [1, 3, 5, 7, 9]}, cv=5)\n    grid.fit(X, y)\n    best = grid.best_params_\n    return best\n',
    walk: 'Each k is tried with 5-fold cross-validation. best_params_ holds the k that scored best.',
    complexity: 'n/a' },

  { topic: 'capstone', id: 'capstone-15', title: 'Project: split, scale, fit, F1',
    idea: 'A whole small project: split, a scaled pipeline, fit on train, then F1 on test.',
    brief: 'Split X and y (random_state=0). Fit a StandardScaler + LogisticRegression pipeline on train. Return the test F1 as f1.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_SPLIT + I_PIPE + I_LR + 'from sklearn.metrics import f1_score\n\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    # model = ...\n    # fit model on the train part\n    # f1 = ... (F1 of the test predictions)\n    return f1\n',
    setup: IMB + 'def _proj(X, y):\n    a, b, c, d = _split(X, y)\n    return f1_score(d, _pipe().fit(a, c).predict(b))\nE2 = _proj(X2, y2)\nE3 = _proj(X3, y3)\n', tol: 0.001,
    examples: [{ in: 'solution(X, y)', out: '0.786' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.786' },
      { call: '0 <= solution(X2, y2) <= 1', expect: 'True', name: 'F1 is from 0 to 1' },
      { call: 'solution(X2, y2)', expect: 'E2', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'E3', name: 'more data', hidden: true }
    ],
    hint: 'f1 = f1_score(y_test, model.predict(X_test))',
    solution: I_SPLIT + I_PIPE + I_LR + 'from sklearn.metrics import f1_score\n\ndef solution(X, y):\n' + SPLIT_LINE + PIPE_LINE + '    model.fit(X_train, y_train)\n    f1 = f1_score(y_test, model.predict(X_test))\n    return f1\n',
    walk: 'Four lines you know: split, pipeline, fit, metric. Fit on train only; judge on test.',
    complexity: 'n/a', capstone: true },

  { topic: 'capstone', id: 'capstone-16', title: 'Project: tune, then test',
    idea: 'The full project: grid search a scaled pipeline on train, then test the best model once.',
    brief: 'Split (random_state=0). Grid search "logisticregression__C" over [0.1, 1, 10], cv=5, on train. Return the test score as score.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: I_SPLIT + I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    # grid = GridSearchCV(make_pipeline(...), {...}, cv=5)\n    # fit grid on the train part\n    # score = ... (best_estimator_ on the test part)\n    return score\n',
    setup: CLS + 'def _tune(X, y):\n    a, b, c, d = _split(X, y)\n    g = GridSearchCV(_pipe(), {"logisticregression__C": [0.1, 1, 10]}, cv=5).fit(a, c)\n    return g.best_estimator_.score(b, d)\nE2 = _tune(X2, y2)\nE3 = _tune(X3, y3)\n',
    examples: [{ in: 'solution(X, y)', out: '0.96' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.96' },
      { call: '0 <= solution(X2, y2) <= 1', expect: 'True', name: 'a score from 0 to 1' },
      { call: 'solution(X2, y2)', expect: 'E2', name: 'other data', hidden: true },
      { call: 'solution(X3, y3)', expect: 'E3', name: 'more data', hidden: true }
    ],
    hint: 'grid = GridSearchCV(pipeline, {"logisticregression__C": [0.1, 1, 10]}, cv=5)',
    solution: I_SPLIT + I_PIPE + I_LR + I_GRID + '\ndef solution(X, y):\n' + SPLIT_LINE + '    grid = GridSearchCV(make_pipeline(StandardScaler(), LogisticRegression()), {"logisticregression__C": [0.1, 1, 10]}, cv=5)\n    grid.fit(X_train, y_train)\n    score = grid.best_estimator_.score(X_test, y_test)\n    return score\n',
    walk: 'Split first, tune on train only, test once at the end. That keeps the test score honest.',
    complexity: 'n/a', capstone: true }

  );
})();
