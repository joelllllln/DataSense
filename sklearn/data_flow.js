/* scikit-learn Trainer - topic "flow": train and test (17 lessons, one small library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];
  // Ready-made data, built once per lesson before the learner's code runs (np, pd and sklearn are pre-imported).
  // The learner only sees the short names: X, y, X_new. The rest is for hidden tests.
  // SPLIT: 10 rows, X is 0..9 and y is ten times X. With random_state=0 the test rows are 2, 8 and 4.
  var SPLIT = 'from sklearn.model_selection import train_test_split\n' +
    'from sklearn.linear_model import LinearRegression\n' +
    'from sklearn.dummy import DummyRegressor\n' +
    'from sklearn.datasets import make_regression\n' +
    'X = np.arange(10).reshape(-1, 1)\n' +
    'y = np.arange(10) * 10\n' +
    'X_new = np.array([[0], [100]])\n' +
    'XR, yR = make_regression(n_samples=40, n_features=2, noise=20.0, random_state=0)\n' +
    'XR_TRAIN, XR_TEST, YR_TRAIN, YR_TEST = train_test_split(XR, yR, random_state=0)\n' +
    'LR_R = LinearRegression().fit(XR_TRAIN, YR_TRAIN)\n';
  // STRAT: 20 rows, 4 of them "yes" (20%). XB/yB: 200 rows, 40 of them 1.
  var STRAT = 'from sklearn.model_selection import train_test_split\n' +
    'X = np.arange(20).reshape(-1, 1)\n' +
    'y = np.array(["no"] * 16 + ["yes"] * 4)\n' +
    'XB = np.arange(200).reshape(-1, 1)\n' +
    'yB = np.array([0] * 160 + [1] * 40)\n';
  // CLF: 20 rows, "yes" from 12 up, plus one odd "yes" at 1. With random_state=0 the test rows are 18, 1, 19, 8, 10:
  // LogisticRegression scores 1.0 on train and 0.8 on test (it misses the odd row); the most_frequent dummy scores 0.4.
  var CLF = 'from sklearn.model_selection import train_test_split\n' +
    'from sklearn.linear_model import LogisticRegression\n' +
    'from sklearn.metrics import accuracy_score\n' +
    'from sklearn.dummy import DummyClassifier\n' +
    'from sklearn.datasets import make_classification\n' +
    'X = np.arange(20).reshape(-1, 1)\n' +
    'y = np.array(["no", "yes"] + ["no"] * 10 + ["yes"] * 8)\n' +
    'X_new = np.array([[0], [19]])\n' +
    'XC, yC = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, class_sep=0.8, random_state=1)\n' +
    'XD, yD = make_classification(n_samples=100, n_features=4, n_informative=2, n_redundant=0, class_sep=0.8, random_state=4)\n' +
    '_c = train_test_split(XC, yC, random_state=0)\n' +
    '_d = train_test_split(XD, yD, random_state=0)\n' +
    'LR_C = LogisticRegression().fit(_c[0], _c[2])\n' +
    'LR_D = LogisticRegression().fit(_d[0], _d[2])\n' +
    'TEST_C, TRAIN_C = LR_C.score(_c[1], _c[3]), LR_C.score(_c[0], _c[2])\n' +
    'TEST_D, TRAIN_D = LR_D.score(_d[1], _d[3]), LR_D.score(_d[0], _d[2])\n' +
    'BASE_C = DummyClassifier(strategy="most_frequent").fit(_c[0], _c[2]).score(_c[1], _c[3])\n' +
    'BASE_D = DummyClassifier(strategy="most_frequent").fit(_d[0], _d[2]).score(_d[1], _d[3])\n' +
    '_c2 = train_test_split(XC, yC, test_size=0.2, random_state=0)\n' +
    '_d2 = train_test_split(XD, yD, test_size=0.2, random_state=0)\n' +
    'TEST_C2 = LogisticRegression().fit(_c2[0], _c2[2]).score(_c2[1], _c2[3])\n' +
    'TEST_D2 = LogisticRegression().fit(_d2[0], _d2[2]).score(_d2[1], _d2[3])\n';
  var IMP_SPLIT = 'from sklearn.model_selection import train_test_split\n\n';
  var SPLIT_LINE = '    X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n';
  var IMP_LR = 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\n\n';
  var IMP_LOG = 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\n';
  var IMP_ACC = 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\n';
  var IMP_DUM = 'from sklearn.model_selection import train_test_split\nfrom sklearn.dummy import DummyClassifier\n\n';
  window.LESSONS.push(

  { topic: 'flow', id: 'flow-01', title: 'train_test_split',
    idea: 'train_test_split(X, y) cuts the rows into four parts: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with train_test_split. Return X_test, the test rows of X.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return X_test\n',
    setup: SPLIT,
    examples: [{ in: 'len(solution(X, y))', out: '3' }],
    tests: [
      { call: 'len(solution(X, y))', expect: '3', name: 'a quarter of 10 rows, rounded up' },
      { call: 'solution(X, y).shape', expect: '(3, 1)', name: 'still a table' },
      { call: 'len(solution(XR, yR))', expect: '10', name: 'a quarter of 40 rows', hidden: true },
      { call: 'solution(XR, yR).shape', expect: '(10, 2)', name: 'two columns kept', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y)\n    return X_test\n',
    walk: 'By default a quarter of the rows go to the test part. The model will learn from the rest.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-02', title: 'test_size=0.2',
    idea: 'test_size=0.2 puts 20% of the rows in the test part.',
    brief: 'Split X and y with test_size=0.2. Return X_test.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return X_test\n',
    setup: SPLIT,
    examples: [{ in: 'len(solution(X, y))', out: '2' }],
    tests: [
      { call: 'len(solution(X, y))', expect: '2', name: '20% of 10 rows' },
      { call: 'solution(X, y).shape', expect: '(2, 1)', name: 'still a table' },
      { call: 'len(solution(XR, yR))', expect: '8', name: '20% of 40 rows', hidden: true },
      { call: 'solution(XR, yR).shape', expect: '(8, 2)', name: 'two columns kept', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\n    return X_test\n',
    walk: 'test_size is the share of rows kept back for testing. 0.2 of 10 rows is 2 rows.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-03', title: 'test_size=4 counts rows',
    idea: 'A whole number for test_size counts rows: test_size=4 gives 4 test rows.',
    brief: 'Split X and y with test_size=4. Return X_test.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return X_test\n',
    setup: SPLIT,
    examples: [{ in: 'len(solution(X, y))', out: '4' }],
    tests: [
      { call: 'len(solution(X, y))', expect: '4', name: '4 rows' },
      { call: 'solution(X, y).shape', expect: '(4, 1)', name: 'still a table' },
      { call: 'len(solution(XR, yR))', expect: '4', name: 'still 4 rows out of 40', hidden: true },
      { call: 'solution(XR, yR).shape', expect: '(4, 2)', name: 'two columns kept', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=4)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=4)\n    return X_test\n',
    walk: 'A float like 0.2 is a share of the rows. A whole number like 4 is a count of rows.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-04', title: 'random_state=0',
    idea: 'The split is random. random_state=0 gives the same split every time.',
    brief: 'Split X and y with random_state=0. Return X_test.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return X_test\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X, y)', out: '[[2], [8], [4]]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[[2], [8], [4]]' },
      { call: 'len(solution(X, y))', expect: '3', name: 'a quarter of the rows' },
      { call: 'solution(XR, yR)', expect: 'XR_TEST', name: 'other data', hidden: true },
      { call: 'all((solution(XR, yR) == XR_TEST).all() for _ in range(5))', expect: 'True', name: 'the same rows every time', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n    return X_test\n',
    walk: 'Any number works. The same number always gives the same rows, so your results repeat.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-05', title: 'The order of the four parts',
    idea: 'The parts always come back in this order: X_train, X_test, y_train, y_test.',
    brief: 'Split X and y with random_state=0. Return y_train, the third part.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # split X and y into four parts, with random_state=0\n    return y_train\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X, y)', out: '[90, 10, 60, 70, 30, 0, 50]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[90, 10, 60, 70, 30, 0, 50]' },
      { call: 'len(solution(X, y))', expect: '7', name: 'the 7 training answers' },
      { call: 'solution(XR, yR)', expect: 'YR_TRAIN', name: 'other data', hidden: true },
      { call: 'solution(XR, yR).shape', expect: '(30,)', name: 'answers, not a table', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n    return y_train\n',
    walk: 'The X parts come first, then the y parts. In each pair, train comes before test.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-06', title: 'stratify=y',
    idea: 'stratify=y keeps the same mix of labels in the train part and the test part.',
    brief: 'y is 20% "yes". Split X and y with stratify=y. Return y_test.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return y_test\n',
    setup: STRAT,
    examples: [{ in: 'list(solution(X, y)).count("yes")', out: '1' }],
    tests: [
      { call: 'list(solution(X, y)).count("yes")', expect: '1', name: '1 of the 5 test labels is "yes"' },
      { call: 'len(solution(X, y))', expect: '5', name: '5 test labels' },
      { call: 'all(list(solution(X, y)).count("yes") == 1 for _ in range(20))', expect: 'True', name: 'the mix holds every time', hidden: true },
      { call: 'all(list(solution(XB, yB)).count(1) == 10 for _ in range(20))', expect: 'True', name: 'bigger data', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y)\n    return y_test\n',
    walk: 'With stratify=y the test part is 20% "yes" too. Use it when one label is rare.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-07', title: 'shuffle=False',
    idea: 'shuffle=False keeps the rows in order, so the test part is the last rows.',
    brief: 'Split X and y with shuffle=False. Return X_test.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_SPLIT + 'def solution(X, y):\n    # X_train, X_test, y_train, y_test = ...\n    return X_test\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X, y)', out: '[[7], [8], [9]]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[[7], [8], [9]]' },
      { call: 'len(solution(X, y))', expect: '3', name: 'a quarter of the rows' },
      { call: 'solution(XR, yR)', expect: 'XR[30:]', name: 'the last 10 of 40 rows', hidden: true },
      { call: 'solution(XR, yR).shape', expect: '(10, 2)', name: 'two columns kept', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(X, y, shuffle=False)',
    solution: IMP_SPLIT + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, shuffle=False)\n    return X_test\n',
    walk: 'Useful when order matters, like dates: learn from the past, test on the newest rows.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-08', title: 'Fit on the training part',
    idea: 'Fit only on X_train and y_train. The test part stays unseen until you score.',
    brief: 'The split and the model are done. Fit model on the training part. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_LR + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LinearRegression()\n    # fit model on X_train and y_train\n    return model\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X, y).coef_', out: '[10.0]' }],
    tests: [
      { call: 'solution(X, y).coef_', expect: '[10.0]' },
      { call: 'solution(X, y).predict([[20]])', expect: '[200.0]', name: 'it is fitted' },
      { call: 'solution(XR, yR).coef_', expect: 'LR_R.coef_', name: 'learned from the training rows only', hidden: true },
      { call: 'solution(XR, yR).intercept_', expect: 'LR_R.intercept_', name: 'training rows only, start', hidden: true }
    ],
    hint: 'model.fit(X_train, y_train)',
    solution: IMP_LR + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LinearRegression()\n    model.fit(X_train, y_train)\n    return model\n',
    walk: 'If the model sees the test rows in fit, its test score looks better than it really is.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-09', title: 'Predict the test part',
    idea: 'model.predict(X_test) gives guesses for the rows the model has not seen.',
    brief: 'The model is fitted on the training part. Predict X_test. Save it as preds. Return preds.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_LR + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LinearRegression().fit(X_train, y_train)\n    # preds = ...\n    return preds\n',
    setup: SPLIT,
    examples: [{ in: 'solution(X, y)', out: '[20.0, 80.0, 40.0]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[20.0, 80.0, 40.0]' },
      { call: 'len(solution(X, y))', expect: '3', name: 'one guess per test row' },
      { call: 'solution(XR, yR)', expect: 'LR_R.predict(XR_TEST)', name: 'other data', hidden: true },
      { call: 'len(solution(XR, yR))', expect: '10', name: '10 test rows', hidden: true }
    ],
    hint: 'preds = model.predict(X_test)',
    solution: IMP_LR + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LinearRegression().fit(X_train, y_train)\n    preds = model.predict(X_test)\n    return preds\n',
    walk: 'One guess per test row. Next you can check them against y_test.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-10', title: 'Score on the test part',
    idea: 'model.score(X_test, y_test) is the score that counts: rows the model never saw.',
    brief: 'The model is fitted on the training part. Score it on the test part. Save it as score. Return score.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_LOG + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    # score = ...\n    return score\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '0.8' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.8', name: '4 of the 5 test rows right' },
      { call: 'solution(XC, yC)', expect: 'TEST_C', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'TEST_D', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) == TRAIN_C', expect: 'False', name: 'not the training score', hidden: true }
    ],
    hint: 'score = model.score(X_test, y_test)',
    solution: IMP_LOG + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    walk: 'The test rows were kept out of fit, so this score shows how the model does on new data.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-11', title: 'Score on the training part',
    idea: 'model.score(X_train, y_train) shows how well the model fits the rows it learned from.',
    brief: 'The model is fitted on the training part. Score it on the training part. Save it as score. Return score.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_LOG + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    # score = ...\n    return score\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '1.0' }],
    tests: [
      { call: 'solution(X, y)', expect: '1.0', name: 'all 15 training rows right' },
      { call: 'solution(XC, yC)', expect: 'TRAIN_C', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'TRAIN_D', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) == TEST_C', expect: 'False', name: 'not the test score', hidden: true }
    ],
    hint: 'score = model.score(X_train, y_train)',
    solution: IMP_LOG + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    score = model.score(X_train, y_train)\n    return score\n',
    walk: 'Here it is 1.0 on train but 0.8 on test. The training score is often too kind.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-12', title: 'accuracy_score',
    idea: 'accuracy_score(y_test, preds) compares the true labels with the guesses.',
    brief: 'preds holds the guesses for X_test. Get accuracy_score of y_test and preds. Save it as acc. Return acc.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_ACC + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    preds = model.predict(X_test)\n    # acc = ...\n    return acc\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '0.8' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.8', name: '4 of the 5 guesses right' },
      { call: 'solution(XC, yC)', expect: 'TEST_C', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'TEST_D', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) == TRAIN_C', expect: 'False', name: 'the test part, not the training part', hidden: true }
    ],
    hint: 'acc = accuracy_score(y_test, preds)',
    solution: IMP_ACC + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    preds = model.predict(X_test)\n    acc = accuracy_score(y_test, preds)\n    return acc\n',
    walk: 'It gives the same number as model.score, but it only needs the true labels and the guesses.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-13', title: 'DummyClassifier: a baseline',
    idea: 'DummyClassifier(strategy="most_frequent") ignores X and always guesses the most common label.',
    brief: 'Make a DummyClassifier with strategy="most_frequent" and fit it on X and y. Save it as dummy. Return dummy.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.dummy import DummyClassifier\n\ndef solution(X, y):\n    # dummy = ...\n    return dummy\n',
    setup: CLF + 'MOST_C = DummyClassifier(strategy="most_frequent").fit(XC, yC).predict(XC)\n',
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '["no", "no"]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '["no", "no"]' },
      { call: 'solution(X, y)', expect: 'DummyClassifier(strategy="most_frequent")', name: 'the setting' },
      { call: 'solution(X, y).score(X, y)', expect: '0.55', name: '11 of the 20 labels are "no"' },
      { call: 'solution(XC, yC).predict(XC)', expect: 'MOST_C', name: 'other data', hidden: true }
    ],
    hint: 'dummy = DummyClassifier(strategy="most_frequent").fit(X, y)',
    solution: 'from sklearn.dummy import DummyClassifier\n\ndef solution(X, y):\n    dummy = DummyClassifier(strategy="most_frequent").fit(X, y)\n    return dummy\n',
    walk: 'A dummy learns nothing from X. A real model must beat it, or it has not learned anything.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-14', title: 'The baseline score',
    idea: 'Score the dummy on the test part. That is the score a real model must beat.',
    brief: 'The dummy is fitted on the training part. Score it on the test part. Save it as base. Return base.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_DUM + 'def solution(X, y):\n' + SPLIT_LINE + '    dummy = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)\n    # base = ...\n    return base\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '0.4' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.4', name: 'only the 2 "no" test rows right' },
      { call: 'solution(XC, yC)', expect: 'BASE_C', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'BASE_D', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) < TEST_C', expect: 'True', name: 'a real model does better', hidden: true }
    ],
    hint: 'base = dummy.score(X_test, y_test)',
    solution: IMP_DUM + 'def solution(X, y):\n' + SPLIT_LINE + '    dummy = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)\n    base = dummy.score(X_test, y_test)\n    return base\n',
    walk: 'The dummy gets 0.4 here. LogisticRegression got 0.8, so it really learned something.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-15', title: 'DummyRegressor: guess the mean',
    idea: 'DummyRegressor(strategy="mean") always guesses the mean of y. It is a baseline for numbers.',
    brief: 'Make a DummyRegressor with strategy="mean" and fit it on X and y. Save it as dummy. Return dummy.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.dummy import DummyRegressor\n\ndef solution(X, y):\n    # dummy = ...\n    return dummy\n',
    setup: SPLIT + 'MEAN_R = DummyRegressor(strategy="mean").fit(XR, yR).predict(XR[:2])\n',
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[45.0, 45.0]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[45.0, 45.0]' },
      { call: 'solution(X, y).score(X, y)', expect: '0.0', name: 'the mean scores 0 R squared' },
      { call: 'solution(X, y)', expect: 'DummyRegressor()', name: '"mean" is the default, so it prints like this' },
      { call: 'solution(XR, yR).predict(XR[:2])', expect: 'MEAN_R', name: 'other data', hidden: true }
    ],
    hint: 'dummy = DummyRegressor(strategy="mean").fit(X, y)',
    solution: 'from sklearn.dummy import DummyRegressor\n\ndef solution(X, y):\n    dummy = DummyRegressor(strategy="mean").fit(X, y)\n    return dummy\n',
    walk: 'Guessing the mean gives R squared 0. A real regressor should score above 0.',
    complexity: 'n/a' },

  { topic: 'flow', id: 'flow-16', title: 'Capstone: split, fit, score',
    idea: 'Put the workflow together: split, fit on the training part, score on the test part.',
    brief: 'Split X and y with random_state=0. Fit a LogisticRegression on the training part. Return its test score as score.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_LOG + 'def solution(X, y):\n    # split X and y (random_state=0)\n    # make and fit a LogisticRegression on the training part\n    # score = ... on the test part\n    return score\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '0.8' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.8' },
      { call: 'solution(XC, yC)', expect: 'TEST_C', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'TEST_D', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) == TRAIN_C', expect: 'False', name: 'scored on the test part', hidden: true }
    ],
    hint: 'model = LogisticRegression().fit(X_train, y_train), then score on X_test, y_test',
    solution: IMP_LOG + 'def solution(X, y):\n' + SPLIT_LINE + '    model = LogisticRegression().fit(X_train, y_train)\n    score = model.score(X_test, y_test)\n    return score\n',
    walk: 'This is the everyday workflow: split, fit on train, score on test.',
    complexity: 'n/a', capstone: true },

  { topic: 'flow', id: 'flow-17', title: 'Capstone: split, predict, accuracy',
    idea: 'Once more, with test_size=0.2 and accuracy_score at the end.',
    brief: 'Split with test_size=0.2 and random_state=0. Fit a LogisticRegression, predict X_test, return accuracy_score as acc.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: IMP_ACC + 'def solution(X, y):\n    # split X and y (test_size=0.2, random_state=0)\n    # make and fit a LogisticRegression on the training part\n    # preds = ... for X_test\n    # acc = ...\n    return acc\n',
    setup: CLF,
    examples: [{ in: 'solution(X, y)', out: '0.75' }],
    tests: [
      { call: 'solution(X, y)', expect: '0.75', name: '3 of the 4 test rows right' },
      { call: 'solution(XC, yC)', expect: 'TEST_C2', name: 'other data', hidden: true },
      { call: 'solution(XD, yD)', expect: 'TEST_D2', name: 'more data', hidden: true },
      { call: 'solution(XC, yC) == TEST_C', expect: 'False', name: 'test_size=0.2, not the default', hidden: true }
    ],
    hint: 'preds = model.predict(X_test), then acc = accuracy_score(y_test, preds)',
    solution: IMP_ACC + 'def solution(X, y):\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\n    model = LogisticRegression().fit(X_train, y_train)\n    preds = model.predict(X_test)\n    acc = accuracy_score(y_test, preds)\n    return acc\n',
    walk: 'Four lines: split, fit, predict, measure. You will write them again and again.',
    complexity: 'n/a', capstone: true }

  );
})();
