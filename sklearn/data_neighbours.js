/* scikit-learn Trainer — topic "neighbours": KNN, SVM & Naive Bayes (23 lessons, one small library step each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Ready-made data (hidden from the learner). np, pd and sklearn are pre-imported.
     X, y, X_new : 8 tiny rows in two groups, (1-2, 1-2) is class 0 and (8-9, 8-9) is class 1.
     Xm, ym / X_test, y_test : 100 + 50 rows of two-moons data (curved classes).
     X2, y2 / X2_test, y2_test : a second classification set, used by hidden tests.
     Xs, ys, Xs_new : 10 tiny rows with number answers (1.0 or 5.0).
     Xr, yr / Xr_test, yr_test : regression data. words, labels, new_words : word counts.  */
  var BASE = [
    'from sklearn.datasets import make_classification, make_moons, make_regression',
    'from sklearn.model_selection import train_test_split',
    'from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor',
    'from sklearn.svm import SVC, SVR',
    'from sklearn.naive_bayes import GaussianNB, MultinomialNB',
    'X = np.array([[1, 1], [1, 2], [2, 1], [2, 2], [8, 8], [8, 9], [9, 8], [9, 9]])',
    'y = np.array([0, 0, 0, 0, 1, 1, 1, 1])',
    'X_new = np.array([[0, 0], [9, 10], [7, 7]])',
    'XA, yA = make_moons(n_samples=150, noise=0.3, random_state=0)',
    'Xm, X_test, ym, y_test = train_test_split(XA, yA, test_size=50, random_state=0)',
    'XB, yB = make_classification(n_samples=120, n_features=4, n_informative=2, n_redundant=0, random_state=1)',
    'X2, X2_test, y2, y2_test = train_test_split(XB, yB, test_size=40, random_state=0)',
    'Xs = np.array([[1], [2], [3], [4], [5], [11], [12], [13], [14], [15]])',
    'ys = np.array([1.0, 1.0, 1.0, 1.0, 1.0, 5.0, 5.0, 5.0, 5.0, 5.0])',
    'Xs_new = np.array([[3], [13]])',
    'XR, yR = make_regression(n_samples=150, n_features=3, noise=10, random_state=0)',
    'Xr, Xr_test, yr, yr_test = train_test_split(XR, yR, test_size=50, random_state=0)',
    'words = np.array([[3, 2, 0, 0], [2, 3, 0, 1], [4, 1, 1, 0], [0, 0, 2, 3], [0, 1, 3, 2], [1, 0, 2, 4]])',
    'labels = np.array(["spam", "spam", "spam", "ham", "ham", "ham"])',
    'new_words = np.array([[4, 1, 0, 0], [0, 0, 1, 4]])',
    'rng = np.random.default_rng(0)',
    'words2 = rng.integers(0, 6, size=(40, 5))',
    'labels2 = np.where(words2[:, 0] > words2[:, 1], "a", "b")',
    ''
  ].join('\n');

  // Fitted models some lessons pass in as arguments.
  var KNNS = 'KNN = KNeighborsClassifier().fit(X, y)\nKNN_M = KNeighborsClassifier().fit(Xm, ym)\nKNN2 = KNeighborsClassifier().fit(X2, y2)\n';
  var SVMS = 'SVM = SVC().fit(X, y)\nSVM_M = SVC().fit(Xm, ym)\nSVM2 = SVC().fit(X2, y2)\nLIN = SVC(kernel="linear").fit(X, y)\n';
  var MAKE = 'model.fit(X, y)\n    return model\n';

  function L(o) {
    o.topic = 'neighbours';
    o.fn = 'solution';
    o.complexity = o.complexity || 'n/a';
    o.setup = BASE + (o.setup || '');
    return o;
  }

  window.LESSONS.push(

  /* ------------------------------------------------------------------ 01 */
  L({ id: 'neighbours-01', title: 'Make a KNeighborsClassifier',
    idea: 'KNeighborsClassifier guesses a class from the closest training rows, its neighbours.',
    brief: 'Make a KNeighborsClassifier. Save it in a variable called model. Return model.',
    sig: 'def solution()',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution():\n    # model = ...\n    return model\n',
    examples: [{ in: 'solution()', out: 'KNeighborsClassifier()' }],
    tests: [
      { call: 'solution()', expect: 'KNeighborsClassifier()' },
      { call: 'type(solution()).__name__', expect: '"KNeighborsClassifier"', name: 'the right class' },
      { call: 'solution().n_neighbors', expect: '5', name: '5 neighbours by default' },
      { call: 'hasattr(solution(), "classes_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'solution() is not solution()', expect: 'True', name: 'a new model each time', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier()',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution():\n    model = KNeighborsClassifier()\n    return model\n',
    walk: 'KNN learns no formula. It answers by looking at the training rows closest to a new row.' }),

  /* ------------------------------------------------------------------ 02 */
  L({ id: 'neighbours-02', title: 'Store the rows with fit',
    idea: 'model.fit(X, y) gives the model the training rows X and their answers y.',
    brief: 'The model is made for you. Fit it on X and y. Return model.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    model = KNeighborsClassifier()\n    # fit the model on X and y\n    return model\n',
    setup: KNNS,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(X, y).classes_', expect: '[0, 1]', name: 'it learned the classes' },
      { call: 'solution(X, y).n_samples_fit_', expect: '8', name: 'it stored all 8 rows' },
      { call: 'solution(Xm, ym).predict(X_test)', expect: 'KNN_M.predict(X_test)', name: 'other data', hidden: true },
      { call: 'solution(X2, y2).score(X2_test, y2_test)', expect: 'KNN2.score(X2_test, y2_test)', name: 'more data', hidden: true }
    ],
    hint: 'model.fit(X, y)',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    model = KNeighborsClassifier()\n    model.fit(X, y)\n    return model\n',
    walk: 'For KNN, fit just keeps X and y. The real work happens later, in predict.' }),

  /* ------------------------------------------------------------------ 03 */
  L({ id: 'neighbours-03', title: 'Guess with predict',
    idea: 'model.predict(X_new) gives one guessed class for each row of X_new.',
    brief: 'model is already fitted. Predict X_new and save it in a variable called preds. Return preds.',
    sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # preds = ...\n    return preds\n',
    setup: KNNS,
    examples: [{ in: 'solution(KNN, X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(KNN, X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(KNN, X)', expect: 'y', name: 'the training rows' },
      { call: 'solution(KNN, [[10, 10]])', expect: '[1]', name: 'one new row' },
      { call: 'len(solution(KNN_M, X_test))', expect: '50', name: 'one guess per row', hidden: true },
      { call: 'solution(KNN_M, X_test)', expect: 'KNN_M.predict(X_test)', name: 'other model', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: 'def solution(model, X_new):\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'predict finds the 5 closest training rows to each new row. The most common class wins.' }),

  /* ------------------------------------------------------------------ 04 */
  L({ id: 'neighbours-04', title: 'Check it with score',
    idea: 'model.score(X_test, y_test) gives accuracy: the share of rows it gets right.',
    brief: 'model is already fitted. Score it on X_test and y_test. Save it in acc and return acc.',
    sig: 'def solution(model, X_test, y_test)',
    starter: 'def solution(model, X_test, y_test):\n    # acc = ...\n    return acc\n',
    setup: KNNS,
    examples: [{ in: 'solution(KNN_M, X_test, y_test)', out: '0.9' }],
    tests: [
      { call: 'solution(KNN_M, X_test, y_test)', expect: '0.9' },
      { call: 'solution(KNN, X, y)', expect: '1.0', name: 'tiny data, all right' },
      { call: 'solution(KNN2, X2_test, y2_test)', expect: 'KNN2.score(X2_test, y2_test)', name: 'other model', hidden: true },
      { call: '0 <= solution(KNN2, X2_test, y2_test) <= 1', expect: 'True', name: 'between 0 and 1', hidden: true }
    ],
    hint: 'acc = model.score(X_test, y_test)',
    solution: 'def solution(model, X_test, y_test):\n    acc = model.score(X_test, y_test)\n    return acc\n',
    walk: 'score predicts X_test and compares with y_test. 0.9 means 9 rows in 10 are right.' }),

  /* ------------------------------------------------------------------ 05 */
  L({ id: 'neighbours-05', title: 'How many voters: n_neighbors',
    idea: 'n_neighbors=3 makes the model vote with the 3 closest rows instead of 5.',
    brief: 'Make a KNeighborsClassifier with n_neighbors=3. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'K3_2 = KNeighborsClassifier(n_neighbors=3).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y)', out: 'KNeighborsClassifier(n_neighbors=3)' }],
    tests: [
      { call: 'solution(X, y)', expect: 'KNeighborsClassifier(n_neighbors=3)' },
      { call: 'solution(X, y).n_neighbors', expect: '3', name: 'n_neighbors is 3' },
      { call: 'solution(Xm, ym).score(X_test, y_test)', expect: '0.9', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'K3_2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(n_neighbors=3)',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    model = KNeighborsClassifier(n_neighbors=3)\n    ' + MAKE,
    walk: 'Few neighbours follow the data closely. More neighbours give smoother, calmer guesses.' }),

  /* ------------------------------------------------------------------ 06 */
  L({ id: 'neighbours-06', title: 'Closer counts more: weights',
    idea: 'weights="distance" gives close neighbours a bigger vote than far ones.',
    brief: 'Make a KNeighborsClassifier with weights="distance". Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'KD_M = KNeighborsClassifier(weights="distance").fit(Xm, ym)\n',
    examples: [{ in: 'solution(X, y).weights', out: '"distance"' }],
    tests: [
      { call: 'solution(X, y).weights', expect: '"distance"' },
      { call: 'solution(X, y)', expect: 'KNeighborsClassifier(weights="distance")', name: 'the settings' },
      { call: 'solution(Xm, ym).score(Xm, ym)', expect: '1.0', name: 'training rows are all right' },
      { call: 'solution(Xm, ym).predict(X_test)', expect: 'KD_M.predict(X_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(weights="distance")',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    model = KNeighborsClassifier(weights="distance")\n    ' + MAKE,
    walk: 'Each vote counts 1 / distance. A training row is at distance 0 from itself, so it always wins.' }),

  /* ------------------------------------------------------------------ 07 */
  L({ id: 'neighbours-07', title: 'Who are the neighbours? kneighbors',
    idea: 'model.kneighbors(X_new) gives two arrays: distances, and row numbers of the neighbours.',
    brief: 'model is fitted with n_neighbors=3. Get dist, idx from kneighbors on X_new. Return idx.',
    sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # dist, idx = ...\n    return idx\n',
    setup: KNNS + 'KNN3 = KNeighborsClassifier(n_neighbors=3).fit(X, y)\n',
    examples: [{ in: 'solution(KNN3, [[1, 0]])', out: '[[0, 2, 1]]' }],
    tests: [
      { call: 'solution(KNN3, [[1, 0]])', expect: '[[0, 2, 1]]' },
      { call: 'solution(KNN3, [[9, 10]])', expect: '[[7, 5, 6]]', name: 'near the other group' },
      { call: 'solution(KNN3, X_new).shape', expect: '(3, 3)', name: '3 neighbours per row' },
      { call: 'solution(KNN_M, X_test)', expect: 'KNN_M.kneighbors(X_test)[1]', name: 'other model', hidden: true }
    ],
    hint: 'dist, idx = model.kneighbors(X_new)',
    solution: 'def solution(model, X_new):\n    dist, idx = model.kneighbors(X_new)\n    return idx\n',
    walk: 'idx holds row numbers in X, nearest first. dist holds how far away each of them is.' }),

  /* ------------------------------------------------------------------ 08 */
  L({ id: 'neighbours-08', title: 'Another distance: metric',
    idea: 'metric="manhattan" adds up the steps along each column, like walking city blocks.',
    brief: 'Make a KNeighborsClassifier with metric="manhattan". Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'KMAN = KNeighborsClassifier(metric="manhattan").fit(Xm, ym)\n',
    examples: [{ in: 'solution(X, y).metric', out: '"manhattan"' }],
    tests: [
      { call: 'solution(X, y).metric', expect: '"manhattan"' },
      { call: 'solution(X, y)', expect: 'KNeighborsClassifier(metric="manhattan")', name: 'the settings' },
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]', name: 'it still predicts' },
      { call: 'solution(Xm, ym).predict(X_test)', expect: 'KMAN.predict(X_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(metric="manhattan")',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y):\n    model = KNeighborsClassifier(metric="manhattan")\n    ' + MAKE,
    walk: 'The default is a straight line. From (0, 0) to (3, 4) is 5 that way, but 7 in Manhattan steps.' }),

  /* ------------------------------------------------------------------ 09 */
  L({ id: 'neighbours-09', title: 'Guess numbers: KNeighborsRegressor',
    idea: 'KNeighborsRegressor guesses a number: the mean answer of the nearest rows.',
    brief: 'Make a KNeighborsRegressor. Save it in a variable called model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.neighbors import KNeighborsRegressor\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'KNR = KNeighborsRegressor().fit(Xr, yr)\n',
    examples: [{ in: 'solution(Xs, ys).predict(Xs_new)', out: '[1.0, 5.0]' }],
    tests: [
      { call: 'solution(Xs, ys).predict(Xs_new)', expect: '[1.0, 5.0]' },
      { call: 'solution(Xs, ys)', expect: 'KNeighborsRegressor()', name: 'the right model' },
      { call: 'solution(Xs, ys).predict([[1], [15]])', expect: '[1.0, 5.0]', name: 'the end rows' },
      { call: 'solution(Xr, yr).predict(Xr_test)', expect: 'KNR.predict(Xr_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = KNeighborsRegressor()',
    solution: 'from sklearn.neighbors import KNeighborsRegressor\n\ndef solution(X, y):\n    model = KNeighborsRegressor()\n    ' + MAKE,
    walk: 'The guess is the mean answer of the 5 nearest rows. Near x=3 all five answers are 1.0.' }),

  /* ------------------------------------------------------------------ 10 */
  L({ id: 'neighbours-10', title: 'Make an SVC',
    idea: 'SVC is a support vector classifier. It finds the widest gap it can between the classes.',
    brief: 'Make an SVC. Save it in a variable called model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: SVMS,
    examples: [{ in: 'solution(X, y)', out: 'SVC()' }],
    tests: [
      { call: 'solution(X, y)', expect: 'SVC()' },
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]', name: 'it predicts' },
      { call: 'solution(Xm, ym).predict(X_test)', expect: 'SVM_M.predict(X_test)', name: 'other data', hidden: true },
      { call: 'solution(X2, y2).score(X2_test, y2_test)', expect: 'SVM2.score(X2_test, y2_test)', name: 'more data', hidden: true }
    ],
    hint: 'model = SVC()',
    solution: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    model = SVC()\n    ' + MAKE,
    walk: 'A new model, but the same steps: make it, fit it, then predict or score.' }),

  /* ------------------------------------------------------------------ 11 */
  L({ id: 'neighbours-11', title: 'Guess with an SVC',
    idea: 'An SVC uses predict like every other model: one class for each new row.',
    brief: 'model is a fitted SVC. Predict X_new and save it in a variable called preds. Return preds.',
    sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # preds = ...\n    return preds\n',
    setup: SVMS,
    examples: [{ in: 'solution(SVM, X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(SVM, X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(SVM, X)', expect: 'y', name: 'the training rows' },
      { call: 'len(solution(SVM_M, X_test))', expect: '50', name: 'one guess per row', hidden: true },
      { call: 'solution(SVM_M, X_test)', expect: 'SVM_M.predict(X_test)', name: 'other model', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: 'def solution(model, X_new):\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'predict checks which side of the border each new row falls on.' }),

  /* ------------------------------------------------------------------ 12 */
  L({ id: 'neighbours-12', title: 'A straight border: kernel',
    idea: 'kernel="linear" makes the SVC split classes with a straight line. The default is "rbf".',
    brief: 'Make an SVC with kernel="linear". Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'LIN2 = SVC(kernel="linear").fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).kernel', out: '"linear"' }],
    tests: [
      { call: 'solution(X, y).kernel', expect: '"linear"' },
      { call: 'solution(X, y)', expect: 'SVC(kernel="linear")', name: 'the settings' },
      { call: 'solution(Xm, ym).score(X_test, y_test)', expect: '0.8', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'LIN2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = SVC(kernel="linear")',
    solution: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    model = SVC(kernel="linear")\n    ' + MAKE,
    walk: 'The moons are curved, so a straight line scores 0.8. The default rbf kernel can bend: 0.88.' }),

  /* ------------------------------------------------------------------ 13 */
  L({ id: 'neighbours-13', title: 'How strict: C',
    idea: 'C sets how hard the SVC tries to get every training row right. The default is 1.0.',
    brief: 'Make an SVC with C=10. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'C10_2 = SVC(C=10).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).C', out: '10' }],
    tests: [
      { call: 'solution(X, y).C', expect: '10' },
      { call: 'solution(X, y)', expect: 'SVC(C=10)', name: 'the settings' },
      { call: 'solution(Xm, ym).score(X_test, y_test)', expect: '0.88', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'C10_2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = SVC(C=10)',
    solution: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    model = SVC(C=10)\n    ' + MAKE,
    walk: 'A big C is strict: it bends the border to fit more rows. A small C keeps the border calm.' }),

  /* ------------------------------------------------------------------ 14 */
  L({ id: 'neighbours-14', title: 'How far a row reaches: gamma',
    idea: 'gamma sets how far one training row reaches. A small gamma gives a smoother border.',
    brief: 'Make an SVC with gamma=0.1. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'G2 = SVC(gamma=0.1).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).gamma', out: '0.1' }],
    tests: [
      { call: 'solution(X, y).gamma', expect: '0.1' },
      { call: 'solution(X, y)', expect: 'SVC(gamma=0.1)', name: 'the settings' },
      { call: 'solution(Xm, ym).score(X_test, y_test)', expect: '0.82', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'G2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = SVC(gamma=0.1)',
    solution: 'from sklearn.svm import SVC\n\ndef solution(X, y):\n    model = SVC(gamma=0.1)\n    ' + MAKE,
    walk: 'With gamma=0.1 each row reaches far, so the border is almost straight and scores 0.82.' }),

  /* ------------------------------------------------------------------ 15 */
  L({ id: 'neighbours-15', title: 'The edge rows: support_vectors_',
    idea: 'model.support_vectors_ holds the training rows that sit on the edge of the gap.',
    brief: 'model is a fitted SVC. Save its support_vectors_ in a variable called sv. Return sv.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # sv = ...\n    return sv\n',
    setup: SVMS,
    examples: [{ in: 'solution(LIN)', out: '[[2, 2], [8, 8]]' }],
    tests: [
      { call: 'solution(LIN)', expect: '[[2, 2], [8, 8]]' },
      { call: 'len(solution(LIN))', expect: '2', name: 'two edge rows' },
      { call: 'solution(SVM_M).shape', expect: '(46, 2)', name: 'other model', hidden: true },
      { call: 'solution(SVM2)', expect: 'SVM2.support_vectors_', name: 'more data', hidden: true }
    ],
    hint: 'sv = model.support_vectors_',
    solution: 'def solution(model):\n    sv = model.support_vectors_\n    return sv\n',
    walk: 'Only the rows on the edge decide where the border goes. Here they are (2, 2) and (8, 8).' }),

  /* ------------------------------------------------------------------ 16 */
  L({ id: 'neighbours-16', title: 'Count them: n_support_',
    idea: 'model.n_support_ counts the support vectors in each class.',
    brief: 'model is a fitted SVC. Save its n_support_ in a variable called counts. Return counts.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # counts = ...\n    return counts\n',
    setup: SVMS,
    examples: [{ in: 'solution(LIN)', out: '[1, 1]' }],
    tests: [
      { call: 'solution(LIN)', expect: '[1, 1]' },
      { call: 'len(solution(SVM_M))', expect: '2', name: 'one count per class' },
      { call: 'solution(SVM_M).sum()', expect: '46', name: 'all the support vectors' },
      { call: 'solution(SVM2)', expect: 'SVM2.n_support_', name: 'other model', hidden: true }
    ],
    hint: 'counts = model.n_support_',
    solution: 'def solution(model):\n    counts = model.n_support_\n    return counts\n',
    walk: 'One number per class. Added up, they give the number of rows in support_vectors_.' }),

  /* ------------------------------------------------------------------ 17 */
  L({ id: 'neighbours-17', title: 'Guess numbers: SVR', tol: 0.01,
    idea: 'SVR is the SVM for numbers. It fits a tube around the data and ignores small errors.',
    brief: 'Make an SVR. Save it in a variable called model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.svm import SVR\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'SVR_R = SVR().fit(Xr, yr)\n',
    examples: [{ in: 'solution(Xs, ys).predict(Xs_new)', out: '[0.98, 5.02]' }],
    tests: [
      { call: 'solution(Xs, ys).predict(Xs_new)', expect: '[0.98, 5.02]' },
      { call: 'solution(Xs, ys)', expect: 'SVR()', name: 'the right model' },
      { call: 'hasattr(solution(Xs, ys), "support_vectors_")', expect: 'True', name: 'it has support vectors too' },
      { call: 'solution(Xr, yr).predict(Xr_test)', expect: 'SVR_R.predict(Xr_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = SVR()',
    solution: 'from sklearn.svm import SVR\n\ndef solution(X, y):\n    model = SVR()\n    ' + MAKE,
    walk: 'Errors inside the tube cost nothing, so guesses can be a little off: 0.98, not 1.0.' }),

  /* ------------------------------------------------------------------ 18 */
  L({ id: 'neighbours-18', title: 'Naive Bayes: GaussianNB',
    idea: 'GaussianNB is Naive Bayes for numbers. It learns a bell curve per column for each class.',
    brief: 'Make a GaussianNB. Save it in a variable called model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.naive_bayes import GaussianNB\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'NB2 = GaussianNB().fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(X, y)', expect: 'GaussianNB()', name: 'the right model' },
      { call: 'solution(Xm, ym).score(X_test, y_test)', expect: '0.8', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'NB2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = GaussianNB()',
    solution: 'from sklearn.naive_bayes import GaussianNB\n\ndef solution(X, y):\n    model = GaussianNB()\n    ' + MAKE,
    walk: 'Naive Bayes is fast and simple. It asks: which class makes this row most likely?' }),

  /* ------------------------------------------------------------------ 19 */
  L({ id: 'neighbours-19', title: 'Class chances: predict_proba',
    idea: 'model.predict_proba(X_new) gives the chance of each class, one row per sample.',
    brief: 'model is a fitted GaussianNB. Get the class chances for X_new. Save them in proba and return proba.',
    sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # proba = ...\n    return proba\n',
    setup: 'NB = GaussianNB().fit(X, y)\nNB_M = GaussianNB().fit(Xm, ym)\n',
    examples: [{ in: 'solution(NB, [[0, 0]])', out: '[[1.0, 0.0]]' }],
    tests: [
      { call: 'solution(NB, [[0, 0]])', expect: '[[1.0, 0.0]]' },
      { call: 'solution(NB, [[9, 9]])', expect: '[[0.0, 1.0]]', name: 'near class 1' },
      { call: 'solution(NB, X_new).shape', expect: '(3, 2)', name: 'one column per class' },
      { call: 'solution(NB_M, X_test)', expect: 'NB_M.predict_proba(X_test)', name: 'other model', hidden: true },
      { call: 'solution(NB_M, X_test).sum(axis=1)', expect: 'np.ones(50)', name: 'each row adds up to 1', hidden: true }
    ],
    hint: 'proba = model.predict_proba(X_new)',
    solution: 'def solution(model, X_new):\n    proba = model.predict_proba(X_new)\n    return proba\n',
    walk: 'Column 0 is the chance of class 0, column 1 of class 1. Each row adds up to 1.' }),

  /* ------------------------------------------------------------------ 20 */
  L({ id: 'neighbours-20', title: 'Word counts: MultinomialNB',
    idea: 'MultinomialNB works on counts, like how many times each word is in a message.',
    brief: 'Make a MultinomialNB. Save it in a variable called model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.naive_bayes import MultinomialNB\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'MNB2 = MultinomialNB().fit(words2, labels2)\n',
    examples: [{ in: 'solution(words, labels).predict(new_words)', out: '["spam", "ham"]' }],
    tests: [
      { call: 'solution(words, labels).predict(new_words)', expect: '["spam", "ham"]' },
      { call: 'solution(words, labels)', expect: 'MultinomialNB()', name: 'the right model' },
      { call: 'solution(words, labels).classes_', expect: '["ham", "spam"]', name: 'it learned the labels' },
      { call: 'solution(words2, labels2).predict(words2)', expect: 'MNB2.predict(words2)', name: 'other data', hidden: true }
    ],
    hint: 'model = MultinomialNB()',
    solution: 'from sklearn.naive_bayes import MultinomialNB\n\ndef solution(X, y):\n    model = MultinomialNB()\n    ' + MAKE,
    walk: 'Spam rows use the first two words a lot. A new row full of those words looks like spam.' }),

  /* ------------------------------------------------------------------ 21 */
  L({ id: 'neighbours-21', title: 'Smoothing: alpha',
    idea: 'alpha adds a small extra count to every word, so a new word never gives a zero chance.',
    brief: 'Make a MultinomialNB with alpha=0.5. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.naive_bayes import MultinomialNB\n\ndef solution(X, y):\n    # model = ...\n    ' + MAKE,
    setup: 'MNB05 = MultinomialNB(alpha=0.5).fit(words2, labels2)\n',
    examples: [{ in: 'solution(words, labels).alpha', out: '0.5' }],
    tests: [
      { call: 'solution(words, labels).alpha', expect: '0.5' },
      { call: 'solution(words, labels)', expect: 'MultinomialNB(alpha=0.5)', name: 'the settings' },
      { call: 'solution(words, labels).predict(new_words)', expect: '["spam", "ham"]', name: 'it still predicts' },
      { call: 'solution(words2, labels2).predict_proba(words2)', expect: 'MNB05.predict_proba(words2)', name: 'other data', hidden: true }
    ],
    hint: 'model = MultinomialNB(alpha=0.5)',
    solution: 'from sklearn.naive_bayes import MultinomialNB\n\ndef solution(X, y):\n    model = MultinomialNB(alpha=0.5)\n    ' + MAKE,
    walk: 'The default alpha is 1.0. A smaller alpha trusts the real counts more.' }),

  /* ------------------------------------------------------------------ 22 */
  L({ id: 'neighbours-22', title: 'Capstone: SVC test accuracy', capstone: true,
    idea: 'Put it together: make an SVC, fit it, then score it on test rows.',
    brief: 'Make an SVC. Fit it on X and y. Save its score on X_test, y_test in acc. Return acc.',
    sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.svm import SVC\n\ndef solution(X, y, X_test, y_test):\n    # make the model\n    # fit it on X and y\n    # acc = ...\n    return acc\n',
    setup: 'ACC2 = SVC().fit(X2, y2).score(X2_test, y2_test)\n',
    examples: [{ in: 'solution(Xm, ym, X_test, y_test)', out: '0.88' }],
    tests: [
      { call: 'solution(Xm, ym, X_test, y_test)', expect: '0.88' },
      { call: 'solution(X, y, X, y)', expect: '1.0', name: 'tiny data' },
      { call: 'solution(X2, y2, X2_test, y2_test)', expect: 'ACC2', name: 'other data', hidden: true },
      { call: '0 <= solution(X2, y2, X2_test, y2_test) <= 1', expect: 'True', name: 'between 0 and 1', hidden: true }
    ],
    hint: 'model = SVC()',
    solution: 'from sklearn.svm import SVC\n\ndef solution(X, y, X_test, y_test):\n    model = SVC()\n    model.fit(X, y)\n    acc = model.score(X_test, y_test)\n    return acc\n',
    walk: 'Make, fit, score: the same three steps work for every model in scikit-learn.' }),

  /* ------------------------------------------------------------------ 23 */
  L({ id: 'neighbours-23', title: 'Capstone: KNN guesses', capstone: true,
    idea: 'Put it together: make a KNN with 3 neighbours, fit it, then predict new rows.',
    brief: 'Make a KNeighborsClassifier with n_neighbors=3. Fit it on X, y. Save its guesses for X_new in preds.',
    sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_new):\n    # make the model\n    # fit it on X and y\n    # preds = ...\n    return preds\n',
    setup: 'P_M = KNeighborsClassifier(n_neighbors=3).fit(Xm, ym).predict(X_test)\nP_2 = KNeighborsClassifier(n_neighbors=3).fit(X2, y2).predict(X2_test)\n',
    examples: [{ in: 'solution(X, y, X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '[0, 1, 1]' },
      { call: 'len(solution(Xm, ym, X_test))', expect: '50', name: 'one guess per row' },
      { call: 'solution(Xm, ym, X_test)', expect: 'P_M', name: 'other data', hidden: true },
      { call: 'solution(X2, y2, X2_test)', expect: 'P_2', name: 'more data', hidden: true }
    ],
    hint: 'model = KNeighborsClassifier(n_neighbors=3)',
    solution: 'from sklearn.neighbors import KNeighborsClassifier\n\ndef solution(X, y, X_new):\n    model = KNeighborsClassifier(n_neighbors=3)\n    model.fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'Make, fit, predict. Return the guesses, one class for each row of X_new.' })

  );
})();
