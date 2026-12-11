/* scikit-learn Trainer — topic "logreg": Logistic regression & metrics (22 lessons).
   Assumes the "zero" topic: import, model object, X/y shapes, fit, predict, score, train_test_split. */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Shared setup. Every lesson gets a tiny 1-D toy set (X, y, Xn), a balanced
  // make_classification set split into train/test, and a reference model REF
  // fitted on the train part (its predictions yp and probabilities pr).
  var BASE = 'from sklearn.datasets import make_classification\n' +
    'from sklearn.model_selection import train_test_split\n' +
    'from sklearn.linear_model import LogisticRegression\n' +
    'from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, roc_auc_score, roc_curve, classification_report\n' +
    'X = np.array([[0], [1], [2], [3], [4], [5], [6], [7]])\n' +
    'y = np.array([0, 0, 0, 1, 0, 1, 1, 1])\n' +
    'Xn = np.array([[1], [3], [6]])\n' +
    'Xb, yb = make_classification(n_samples=300, n_features=4, n_informative=2, n_redundant=0, random_state=0)\n' +
    'Xtr, Xte, ytr, yte = train_test_split(Xb, yb, test_size=0.3, random_state=0, stratify=yb)\n' +
    'REF = LogisticRegression(max_iter=1000).fit(Xtr, ytr)\n' +
    'yp = REF.predict(Xte)\n' +
    'pr = REF.predict_proba(Xte)[:, 1]\n' +
    'pt = LogisticRegression(max_iter=1000).fit(X, y).predict_proba(X)[:, 1]\n';
  // Imbalanced set: about 90% class 0, 10% class 1.
  var IMB = 'Xi, yi = make_classification(n_samples=600, n_features=4, n_informative=2, n_redundant=0, weights=[0.9, 0.1], random_state=0)\n' +
    'Xitr, Xite, yitr, yite = train_test_split(Xi, yi, test_size=0.3, random_state=0, stratify=yi)\n' +
    'pi = LogisticRegression(max_iter=1000).fit(Xitr, yitr).predict_proba(Xite)[:, 1]\n' +
    'Xj, yj = make_classification(n_samples=500, n_features=5, n_informative=3, n_redundant=0, weights=[0.9, 0.1], random_state=1)\n' +
    'Xjtr, Xjte, yjtr, yjte = train_test_split(Xj, yj, test_size=0.3, random_state=0, stratify=yj)\n';
  // Three-class set.
  var MULTI = 'Xm, ym = make_classification(n_samples=300, n_features=6, n_informative=4, n_redundant=0, n_classes=3, random_state=0)\n' +
    'Xmtr, Xmte, ymtr, ymte = train_test_split(Xm, ym, test_size=0.2, random_state=0, stratify=ym)\n';
  // ROC toy: 10 negatives, 5 positives, hand-made scores.
  var ROC = 'yl = [0] * 10 + [1] * 5\npl = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7, 0.5, 0.65, 0.8, 0.9, 0.95]\n';

  window.LESSONS.push(

  { topic: 'logreg', id: 'logreg-01', title: 'LogisticRegression: fit, predict',
    idea: 'LogisticRegression predicts a class, 0 or 1. You fit and predict it like any other model.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y. Return the predicted labels for X_new (array of shape (n,)).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn)', out: 'np.array([0, 0, 1])' }],
    tests: [
      { call: 'solution(X, y, Xn)', expect: 'np.array([0, 0, 1])' },
      { call: 'solution(X, y, X).tolist()', expect: '[0, 0, 0, 0, 1, 1, 1, 1]', name: 'predict the training rows' },
      { call: 'solution(Xtr, ytr, Xte).shape', expect: '(90,)', name: 'one label per row' },
      { call: 'solution(Xtr, ytr, Xte).tolist()', expect: 'yp.tolist()', name: 'make_classification set', hidden: true },
      { call: 'bool((solution(Xtr, ytr, Xte) == yte).mean() > 0.9)', expect: 'True', name: 'mostly right', hidden: true }
    ],
    hint: 'model.fit(X, y), then model.predict(X_new)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'predict gives one label per row of X_new. max_iter=1000 lets the solver take more steps, so it never warns.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-02', title: 'Probabilities with predict_proba',
    idea: '.predict_proba(X_new) gives probabilities, not labels: one row per sample, one column per class.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y. Return predict_proba(X_new) rounded to 3 (array of shape (n, 2)).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # fit as before, then use predict_proba\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn)', out: 'np.array([[0.897, 0.103], [0.607, 0.393], [0.103, 0.897]])' }],
    tests: [
      { call: 'solution(X, y, Xn)', expect: 'np.array([[0.897, 0.103], [0.607, 0.393], [0.103, 0.897]])', tol: 0.0015 },
      { call: 'solution(X, y, X).shape', expect: '(8, 2)', name: 'two columns, one per class' },
      { call: 'solution(X, y, X).sum(axis=1).round(2).tolist()', expect: '[1.0] * 8', name: 'each row sums to 1' },
      { call: 'solution(Xtr, ytr, Xte).shape', expect: '(90, 2)', name: 'make_classification set', hidden: true },
      { call: 'solution(Xtr, ytr, Xte)[:3, 1]', expect: 'np.array([0.344, 0.83, 0.004])', name: 'second column values', tol: 0.0015, hidden: true }
    ],
    hint: 'model.predict_proba(X_new).round(3)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new).round(3)\n',
    walk: 'Column 0 is the chance of class 0, column 1 the chance of class 1. Each row adds up to 1. predict picks the bigger one.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-03', title: 'Keep only the class-1 column',
    idea: 'The slice [:, 1] keeps column 1 of the probabilities: the chance of class 1.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y. Return the class-1 probability for each row of X_new, rounded to 3 (shape (n,)).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # proba = model.predict_proba(X_new)\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn)', out: 'np.array([0.103, 0.393, 0.897])' }],
    tests: [
      { call: 'solution(X, y, Xn)', expect: 'np.array([0.103, 0.393, 0.897])', tol: 0.0015 },
      { call: 'solution(X, y, X).shape', expect: '(8,)', name: 'one number per row, not two' },
      { call: 'bool(np.all(np.diff(solution(X, y, X)) > 0))', expect: 'True', name: 'probability rises with x' },
      { call: 'solution(Xtr, ytr, Xte)[:5]', expect: 'np.array([0.344, 0.83, 0.004, 0.038, 0.974])', name: 'make_classification set', tol: 0.0015, hidden: true },
      { call: 'bool(((solution(Xtr, ytr, Xte) >= 0) & (solution(Xtr, ytr, Xte) <= 1)).all())', expect: 'True', name: 'all between 0 and 1', hidden: true }
    ],
    hint: 'model.predict_proba(X_new)[:, 1].round(3)',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new)[:, 1].round(3)\n',
    walk: '[:, 1] means all rows, column 1. The columns follow model.classes_, which is sorted, so column 1 is class 1.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-04', title: 'Compare with a threshold',
    idea: 'proba >= t compares every probability with one number t. You get an array of True and False.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y. Get the class-1 probabilities for X_new. Return the boolean array proba >= t.',
    fn: 'solution', sig: 'def solution(X, y, X_new, t)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    # proba = model.predict_proba(X_new)[:, 1]\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn, 0.3)', out: 'np.array([False, True, True])' }],
    tests: [
      { call: 'solution(X, y, Xn, 0.3).tolist()', expect: '[False, True, True]' },
      { call: 'solution(X, y, Xn, 0.5).tolist()', expect: '[False, False, True]', name: 'threshold 0.5' },
      { call: 'solution(X, y, Xn, 0.0).tolist()', expect: '[True, True, True]', name: 'everything passes at 0' },
      { call: 'solution(X, y, Xn, 0.3).dtype.kind', expect: '"b"', name: 'booleans, not numbers' },
      { call: 'int(solution(Xtr, ytr, Xte, 0.5).sum())', expect: '49', name: 'count of True at 0.5', hidden: true },
      { call: 'int(solution(Xtr, ytr, Xte, 0.3).sum())', expect: '52', name: 'lower t: more True', hidden: true }
    ],
    hint: 'return proba >= t',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    proba = model.predict_proba(X_new)[:, 1]\n    return proba >= t\n',
    walk: 'NumPy compares each value with t. True marks rows with a probability of at least t. A smaller t gives more True.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-05', title: 'Your own decision threshold',
    idea: '.astype(int) turns True/False into 1/0. So (proba >= t).astype(int) predicts with your own threshold.',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y. For X_new return 1 where the class-1 probability is at least t, else 0 (int array).',
    fn: 'solution', sig: 'def solution(X, y, X_new, t)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    # proba = model.predict_proba(X_new)[:, 1]\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn, 0.3)', out: 'np.array([0, 1, 1])' }, { in: 'solution(X, y, Xn, 0.5)', out: 'np.array([0, 0, 1])' }],
    tests: [
      { call: 'solution(X, y, Xn, 0.3).tolist()', expect: '[0, 1, 1]' },
      { call: 'solution(X, y, Xn, 0.5).tolist()', expect: '[0, 0, 1]', name: 'same as predict at 0.5' },
      { call: 'solution(X, y, Xn, 0.95).tolist()', expect: '[0, 0, 0]', name: 'very strict threshold' },
      { call: 'solution(X, y, Xn, 0.3).dtype.kind', expect: '"i"', name: 'integer labels, not booleans' },
      { call: 'bool(solution(Xtr, ytr, Xte, 0.3).sum() >= solution(Xtr, ytr, Xte, 0.5).sum())', expect: 'True', name: 'lower t flags more rows', hidden: true },
      { call: 'solution(Xtr, ytr, Xte, 0.5).tolist()', expect: 'yp.tolist()', name: 'make_classification set', hidden: true }
    ],
    hint: 'Add .astype(int) to the boolean array from the last lesson.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    proba = model.predict_proba(X_new)[:, 1]\n    return (proba >= t).astype(int)\n',
    walk: 'predict always uses t = 0.5. A lower t catches more positives, but also more false alarms. You choose t.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-06', title: 'Accuracy',
    idea: 'accuracy_score(y_true, y_pred) is the share of rows where the prediction is right.',
    brief: 'Return the accuracy of y_pred against y_true, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 1, 1, 0], [0, 1, 0, 0])', out: '0.75' }],
    tests: [
      { call: 'solution([0, 1, 1, 0], [0, 1, 0, 0])', expect: '0.75' },
      { call: 'solution([1, 1, 1], [1, 1, 1])', expect: '1.0', name: 'all right' },
      { call: 'solution([0, 0, 1], [1, 1, 0])', expect: '0.0', name: 'all wrong' },
      { call: 'solution(np.array([0, 1]), np.array([1, 1]))', expect: '0.5', name: 'arrays work too' },
      { call: 'solution(yte, yp)', expect: '0.933', name: 'model predictions', hidden: true }
    ],
    hint: 'accuracy_score(y_true, y_pred), true labels first',
    solution: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_true, y_pred):\n    return round(float(accuracy_score(y_true, y_pred)), 3)\n',
    walk: 'It counts the matches and divides by the number of rows. On unbalanced data it can look good even for a useless model.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-07', title: 'The confusion matrix',
    idea: 'confusion_matrix(y_true, y_pred) is a table of counts. Rows are the true class, columns the predicted class.',
    brief: 'Return confusion_matrix(y_true, y_pred) as a list of lists.',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '[[1, 1], [0, 2]]' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '[[1, 1], [0, 2]]' },
      { call: 'solution([0, 1], [1, 0])', expect: '[[0, 1], [1, 0]]', name: 'both wrong' },
      { call: 'type(solution([0, 1], [0, 1]))', expect: 'list', name: 'a plain list, not an array' },
      { call: 'solution([0, 0, 0], [0, 0, 0])', expect: '[[3]]', name: 'only one class present', hidden: true },
      { call: 'solution(yte, yp)', expect: '[[40, 5], [1, 44]]', name: 'model predictions', hidden: true }
    ],
    hint: 'confusion_matrix(y_true, y_pred).tolist()',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    return confusion_matrix(y_true, y_pred).tolist()\n',
    walk: 'Row i, column j counts rows that are really i and were predicted j. The diagonal holds the right answers.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-08', title: 'True positives',
    idea: 'A true positive is predicted 1 and really 1. It sits at row 1, column 1 of the confusion matrix.',
    brief: 'Return the number of true positives (int).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    # cm = confusion_matrix(y_true, y_pred)\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '2' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '2' },
      { call: 'solution([1, 1, 0, 0], [0, 0, 1, 1])', expect: '0', name: 'everything wrong' },
      { call: 'solution([0, 1, 0, 1], [0, 1, 0, 1])', expect: '2', name: 'everything right' },
      { call: 'type(solution([0, 1], [0, 1]))', expect: 'int', name: 'a plain Python int' },
      { call: 'solution(yte, yp)', expect: '44', name: 'model predictions', hidden: true }
    ],
    hint: 'int(cm[1, 1])',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    cm = confusion_matrix(y_true, y_pred)\n    return int(cm[1, 1])\n',
    walk: 'Row 1 is "really 1" and column 1 is "predicted 1", so cm[1, 1] counts the true positives.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-09', title: 'False positives with ravel',
    idea: '.ravel() flattens the 2 x 2 matrix to tn, fp, fn, tp. A false positive is predicted 1 but really 0.',
    brief: 'Return the number of false positives (int).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    # tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '1' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '1' },
      { call: 'solution([1, 1, 0, 0], [0, 0, 1, 1])', expect: '2', name: 'everything wrong' },
      { call: 'solution([0, 1, 0, 1], [0, 1, 0, 1])', expect: '0', name: 'everything right' },
      { call: 'type(solution([0, 1], [0, 1]))', expect: 'int', name: 'a plain Python int' },
      { call: 'solution([0, 0, 0, 1], [1, 1, 1, 1])', expect: '3', name: 'call everything positive', hidden: true },
      { call: 'solution(yte, yp)', expect: '5', name: 'model predictions', hidden: true }
    ],
    hint: 'tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    return int(fp)\n',
    walk: 'ravel reads the matrix row by row, so the order is tn, fp, fn, tp. A false positive is a false alarm.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-10', title: 'False negatives: the misses',
    idea: 'A false negative is predicted 0 but really 1: a positive you missed. It is the third value from .ravel().',
    brief: 'Return the number of false negatives (int).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    # unpack the four counts with .ravel(), as in the last lesson\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', out: '3' }],
    tests: [
      { call: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', expect: '3' },
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '0', name: 'caught every positive' },
      { call: 'solution([1, 1, 0, 0], [0, 0, 1, 1])', expect: '2', name: 'everything wrong' },
      { call: 'type(solution([0, 1], [0, 1]))', expect: 'int', name: 'a plain Python int' },
      { call: 'solution([0, 1, 1, 0], [0, 0, 0, 0])', expect: '2', name: 'predict all zeros', hidden: true },
      { call: 'solution(yte, yp)', expect: '1', name: 'model predictions', hidden: true }
    ],
    hint: 'Unpack tn, fp, fn, tp from .ravel(), then return int(fn).',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    return int(fn)\n',
    walk: 'First letter: was the guess right? Second letter: what was guessed? So a false negative is a wrong 0.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-11', title: 'Precision',
    idea: 'precision_score(y_true, y_pred) = TP / (TP + FP). Of the rows you called 1, how many really were 1?',
    brief: 'Return the precision of y_pred against y_true, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import precision_score\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '0.667' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '0.667' },
      { call: 'solution([0, 1, 1, 1], [0, 1, 1, 1])', expect: '1.0', name: 'no false alarms' },
      { call: 'solution([0, 0, 1, 1], [1, 1, 0, 0])', expect: '0.0', name: 'only false alarms' },
      { call: 'solution([0, 0, 0, 1], [1, 1, 1, 1])', expect: '0.25', name: 'call everything positive' },
      { call: 'solution(yte, yp)', expect: '0.898', name: 'model predictions', hidden: true }
    ],
    hint: 'precision_score(y_true, y_pred), true labels first',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(y_true, y_pred):\n    return round(float(precision_score(y_true, y_pred)), 3)\n',
    walk: 'High precision means few false alarms. It says nothing about the positives you missed.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-12', title: 'Recall',
    idea: 'recall_score(y_true, y_pred) = TP / (TP + FN). Of the rows that really are 1, how many did you catch?',
    brief: 'Return the recall of y_pred against y_true, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import recall_score\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', out: '0.25' }],
    tests: [
      { call: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', expect: '0.25' },
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '1.0', name: 'caught every positive' },
      { call: 'solution([0, 1, 1, 0], [0, 0, 0, 0])', expect: '0.0', name: 'predict all zeros' },
      { call: 'solution([0, 0, 0, 1], [1, 1, 1, 1])', expect: '1.0', name: 'predict all ones' },
      { call: 'solution(yte, yp)', expect: '0.978', name: 'model predictions', hidden: true }
    ],
    hint: 'recall_score(y_true, y_pred)',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(y_true, y_pred):\n    return round(float(recall_score(y_true, y_pred)), 3)\n',
    walk: 'High recall means few misses. Predicting all ones gives recall 1.0, but bad precision.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-13', title: 'F1 score',
    idea: 'f1_score(y_true, y_pred) mixes precision and recall into one number. It is high only when both are high.',
    brief: 'Return the F1 score of y_pred against y_true, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import f1_score\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '0.8' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '0.8' },
      { call: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', expect: '0.4', name: 'precision 1, recall 0.25' },
      { call: 'solution([0, 1, 0, 1], [0, 1, 0, 1])', expect: '1.0', name: 'perfect' },
      { call: 'solution([0, 0, 1, 1], [1, 1, 0, 0])', expect: '0.0', name: 'all wrong' },
      { call: 'solution(yte, yp)', expect: '0.936', name: 'model predictions', hidden: true }
    ],
    hint: 'f1_score(y_true, y_pred)',
    solution: 'from sklearn.metrics import f1_score\n\ndef solution(y_true, y_pred):\n    return round(float(f1_score(y_true, y_pred)), 3)\n',
    walk: 'F1 is 2 * P * R / (P + R). A low precision P or a low recall R pulls it down hard.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-14', title: 'classification_report as a dict',
    idea: 'classification_report(..., output_dict=True) gives precision, recall and F1 for every class in one dict.',
    brief: 'Build the report as a dict. Return report["macro avg"]["f1-score"], rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import classification_report\n\ndef solution(y_true, y_pred):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '0.733' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '0.733' },
      { call: 'solution([0, 1, 0, 1], [0, 1, 0, 1])', expect: '1.0', name: 'perfect' },
      { call: 'solution([0, 0, 1, 1], [1, 1, 0, 0])', expect: '0.0', name: 'all wrong' },
      { call: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', expect: '0.2', name: 'class 0 never present', hidden: true },
      { call: 'solution(yte, yp)', expect: '0.933', name: 'model predictions', hidden: true }
    ],
    hint: 'classification_report(y_true, y_pred, output_dict=True)',
    solution: 'from sklearn.metrics import classification_report\n\ndef solution(y_true, y_pred):\n    report = classification_report(y_true, y_pred, output_dict=True)\n    return round(float(report["macro avg"]["f1-score"]), 3)\n',
    walk: 'Without output_dict you get a printed string. "macro avg" is the plain mean over the classes.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-15', title: 'ROC AUC from probabilities',
    idea: 'roc_auc_score(y_true, proba) scores how well probabilities rank 1s above 0s. 1.0 is perfect, 0.5 is random.',
    brief: 'Return roc_auc_score(y_true, proba), rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(y_true, proba)',
    starter: 'from sklearn.metrics import roc_auc_score\n\ndef solution(y_true, proba):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(yte, pr)', out: '0.976' }],
    tests: [
      { call: 'solution(yte, pr)', expect: '0.976', tol: 0.0015 },
      { call: 'solution(y, pt)', expect: '0.938', name: 'toy set, one pair out of order' },
      { call: 'solution([0, 0, 1, 1], [0.1, 0.2, 0.8, 0.9])', expect: '1.0', name: 'perfect ranking' },
      { call: 'solution([0, 1, 0, 1], [0.9, 0.1, 0.8, 0.2])', expect: '0.0', name: 'ranking exactly backwards', hidden: true },
      { call: 'solution(1 - yte, pr)', expect: '0.024', name: 'flipped labels give 1 - AUC', tol: 0.0015, hidden: true }
    ],
    hint: 'Pass probabilities, not 0/1 labels, as the second argument.',
    solution: 'from sklearn.metrics import roc_auc_score\n\ndef solution(y_true, proba):\n    return round(float(roc_auc_score(y_true, proba)), 3)\n',
    walk: 'AUC is the chance that a random positive gets a higher probability than a random negative. It uses no threshold.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-16', title: 'The ROC curve arrays',
    idea: 'roc_curve(y_true, proba) returns three arrays: fpr, tpr and thresholds. One entry per threshold.',
    brief: 'Call roc_curve(y_true, proba). Return the number of thresholds (int).',
    fn: 'solution', sig: 'def solution(y_true, proba)',
    starter: 'from sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    # your code here\n    pass\n',
    setup: BASE + ROC,
    examples: [{ in: 'solution(yl, pl)', out: '8' }],
    tests: [
      { call: 'solution(yl, pl)', expect: '8' },
      { call: 'solution(yte, pr)', expect: '14', name: 'model probabilities' },
      { call: 'type(solution(yl, pl))', expect: 'int', name: 'a plain int' },
      { call: 'solution([0, 0, 0, 1, 1, 1], [0.9, 0.1, 0.2, 0.3, 0.8, 0.7])', expect: '4', name: 'small hand-made set', hidden: true },
      { call: 'solution([0, 0, 1, 1], [0.1, 0.2, 0.8, 0.9])', expect: '4', name: 'perfect ranking', hidden: true }
    ],
    hint: 'fpr, tpr, thresholds = roc_curve(y_true, proba)',
    solution: 'from sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    fpr, tpr, thresholds = roc_curve(y_true, proba)\n    return len(thresholds)\n',
    walk: 'Each threshold gives one point (fpr, tpr) on the curve. roc_curve drops points that do not change its shape.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-17', title: 'Pick a point on the ROC curve',
    idea: 'np.argmin(np.abs(fpr - 0.1)) finds the index where fpr is closest to 0.1. Use it to read tpr.',
    brief: 'Find the ROC point whose fpr is closest to 0.1. Return its tpr, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(y_true, proba)',
    starter: 'import numpy as np\nfrom sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    # fpr, tpr, thresholds = roc_curve(y_true, proba)\n    pass\n',
    setup: BASE + ROC,
    examples: [{ in: 'solution(yl, pl)', out: '0.6' }],
    tests: [
      { call: 'solution(yl, pl)', expect: '0.6' },
      { call: 'solution(yte, pr)', expect: '0.98', name: 'model probabilities' },
      { call: 'type(solution(yl, pl))', expect: 'float', name: 'a plain float' },
      { call: 'solution([0, 0, 0, 1, 1, 1], [0.9, 0.1, 0.2, 0.3, 0.8, 0.7])', expect: '0.0', name: 'closest point is the origin', hidden: true },
      { call: 'bool(0 <= solution(yte, pr) <= 1)', expect: 'True', name: 'a rate between 0 and 1', hidden: true }
    ],
    hint: 'i = np.argmin(np.abs(fpr - 0.1)), then tpr[i]',
    solution: 'import numpy as np\nfrom sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    fpr, tpr, thresholds = roc_curve(y_true, proba)\n    i = int(np.argmin(np.abs(fpr - 0.1)))\n    return round(float(tpr[i]), 2)\n',
    walk: 'argmin gives the index of the smallest distance. tpr[i] is the recall you get at that false-alarm rate.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-18', title: 'Threshold for a recall target',
    idea: 'Loop over thresholds and compute recall at each one. Keep the largest t whose recall is still at least 0.9.',
    brief: 'For each t in thresholds, predict (proba >= t).astype(int). Return the largest t (float) with recall at least 0.9.',
    fn: 'solution', sig: 'def solution(y_true, proba, thresholds)',
    starter: 'import numpy as np\nfrom sklearn.metrics import recall_score\n\ndef solution(y_true, proba, thresholds):\n    # for t in sorted(thresholds): pred = (proba >= t).astype(int) ...\n    pass\n',
    setup: BASE + IMB + 'yk = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1]\npk = np.array([0.2, 0.4, 0.6, 0.7, 0.3, 0.5, 0.65, 0.8, 0.9, 0.95])\n',
    examples: [{ in: 'solution(yk, pk, [0.1, 0.25, 0.45])', out: '0.25' }],
    tests: [
      { call: 'solution(yk, pk, [0.1, 0.25, 0.45])', expect: '0.25' },
      { call: 'solution(yte, pr, [0.2, 0.3, 0.4, 0.5, 0.6])', expect: '0.6', name: 'balanced set' },
      { call: 'solution(yk, pk, [0.25])', expect: '0.25', name: 'one candidate' },
      { call: 'solution(yk, pk, [0.26, 0.1, 0.25])', expect: '0.26', name: 'unsorted candidates', hidden: true },
      { call: 'solution(yite, pi, [0.1, 0.2, 0.3, 0.4, 0.5])', expect: '0.3', name: 'imbalanced set', hidden: true }
    ],
    hint: 'Loop over sorted(thresholds); set best = t when recall is at least 0.9.',
    solution: 'import numpy as np\nfrom sklearn.metrics import recall_score\n\ndef solution(y_true, proba, thresholds):\n    proba = np.asarray(proba)\n    best = None\n    for t in sorted(thresholds):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_true, pred) >= 0.9:\n            best = float(t)\n    return best\n',
    walk: 'A higher t can only lower recall. So the largest t that still reaches 0.9 has the fewest false alarms.',
    complexity: 'O(k * n)' },

  { topic: 'logreg', id: 'logreg-19', title: 'class_weight="balanced"',
    idea: 'LogisticRegression(class_weight="balanced") gives the rare class more weight, so the model stops ignoring it.',
    brief: 'Fit LogisticRegression(max_iter=1000, class_weight="balanced") on train. Return the test recall, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    # model = LogisticRegression(max_iter=1000, class_weight="balanced")\n    pass\n',
    setup: BASE + IMB + 'plain_i = recall_score(yite, LogisticRegression(max_iter=1000).fit(Xitr, yitr).predict(Xite))\n',
    examples: [{ in: 'solution(Xitr, yitr, Xite, yite)', out: '1.0' }],
    tests: [
      { call: 'solution(Xitr, yitr, Xite, yite)', expect: '1.0', tol: 0.015 },
      { call: 'type(solution(Xitr, yitr, Xite, yite))', expect: 'float', name: 'a plain float' },
      { call: 'bool(solution(Xitr, yitr, Xite, yite) > plain_i)', expect: 'True', name: 'higher than the plain model (0.79)' },
      { call: 'solution(Xjtr, yjtr, Xjte, yjte)', expect: '0.94', name: 'second imbalanced set', tol: 0.015, hidden: true },
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.98', name: 'balanced data: same as plain', tol: 0.015, hidden: true }
    ],
    hint: 'recall_score(y_test, model.predict(X_test))',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000, class_weight="balanced")\n    model.fit(X_train, y_train)\n    return round(float(recall_score(y_test, model.predict(X_test))), 2)\n',
    walk: 'With 90% zeros a plain model leans toward 0 and misses positives. Balanced weights raise recall, but add false alarms.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-20', title: 'Three classes',
    idea: 'The code does not change for three classes. predict_proba just has one column per class: shape (n, 3).',
    brief: 'Fit LogisticRegression(max_iter=1000) on X, y (classes 0, 1, 2). Return predict_proba(X_test).shape (tuple).',
    fn: 'solution', sig: 'def solution(X, y, X_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_test):\n    # your code here\n    pass\n',
    setup: BASE + MULTI,
    examples: [{ in: 'solution(Xmtr, ymtr, Xmte)', out: '(60, 3)' }],
    tests: [
      { call: 'solution(Xmtr, ymtr, Xmte)', expect: '(60, 3)' },
      { call: 'solution(Xmtr, ymtr, Xmtr[:10])', expect: '(10, 3)', name: 'rows follow X_test' },
      { call: 'type(solution(Xmtr, ymtr, Xmte))', expect: 'tuple', name: 'a tuple' },
      { call: 'solution(Xtr, ytr, Xte)', expect: '(90, 2)', name: 'two classes give two columns', hidden: true },
      { call: 'solution(Xmtr, ymtr, Xmte[:1])', expect: '(1, 3)', name: 'one row', hidden: true }
    ],
    hint: 'model.predict_proba(X_test).shape',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_test):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_test).shape\n',
    walk: 'Each row still sums to 1, and predict picks the class with the highest probability.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-21', title: 'Capstone: threshold for 80% recall',
    idea: 'Put it together on a fraud-like set: fit, get probabilities, then scan thresholds for a recall target.',
    brief: 'Fit LogisticRegression(max_iter=1000) on train. Scan the thresholds in the starter. Return the largest t (float) with test recall at least 0.8.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    # thresholds = np.round(np.arange(1, 20) * 0.05, 2)   # 0.05, 0.10, ..., 0.95\n    pass\n',
    setup: BASE + IMB,
    examples: [{ in: 'solution(Xitr, yitr, Xite, yite)', out: '0.45' }],
    tests: [
      { call: 'solution(Xitr, yitr, Xite, yite)', expect: '0.45' },
      { call: 'type(solution(Xitr, yitr, Xite, yite))', expect: 'float', name: 'a plain float' },
      { call: 'solution(Xitr, yitr, Xite, yite) in [round(0.05 * k, 2) for k in range(1, 20)]', expect: 'True', name: 'one of the thresholds' },
      { call: 'solution(Xjtr, yjtr, Xjte, yjte)', expect: '0.35', name: 'second fraud-like set', hidden: true },
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.8', name: 'balanced set', hidden: true }
    ],
    hint: 'proba = model.predict_proba(X_test)[:, 1], then loop as in the recall-target lesson',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    proba = model.predict_proba(X_test)[:, 1]\n    best = None\n    for t in np.round(np.arange(1, 20) * 0.05, 2):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.8:\n            best = float(t)\n    return best\n',
    walk: 'Recall only falls as t rises. So the last t that still reaches 0.8 is the strictest one that meets the target.',
    complexity: 'O(n)', capstone: true },

  { topic: 'logreg', id: 'logreg-22', title: 'Capstone: precision at 80% recall',
    idea: 'Recall has a price. At the threshold you picked, measure precision: how many alarms are real.',
    brief: 'Pick the threshold as in the last lesson. Return the test precision at that threshold, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    # 1. pick the threshold as in the last lesson  2. precision at it\n    pass\n',
    setup: BASE + IMB,
    examples: [{ in: 'solution(Xitr, yitr, Xite, yite)', out: '0.89' }],
    tests: [
      { call: 'solution(Xitr, yitr, Xite, yite)', expect: '0.89', tol: 0.015 },
      { call: 'type(solution(Xitr, yitr, Xite, yite))', expect: 'float', name: 'a plain float' },
      { call: 'bool(0 <= solution(Xitr, yitr, Xite, yite) <= 1)', expect: 'True', name: 'a rate between 0 and 1' },
      { call: 'solution(Xjtr, yjtr, Xjte, yjte)', expect: '0.93', name: 'second fraud-like set', tol: 0.015, hidden: true },
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.95', name: 'balanced set', tol: 0.015, hidden: true }
    ],
    hint: 'pred = (proba >= best).astype(int), then precision_score(y_test, pred)',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    proba = model.predict_proba(X_test)[:, 1]\n    best = None\n    for t in np.round(np.arange(1, 20) * 0.05, 2):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.8:\n            best = float(t)\n    pred = (proba >= best).astype(int)\n    return round(float(precision_score(y_test, pred)), 2)\n',
    walk: 'A recall target pushes the threshold down, which adds false alarms. Precision shows how much that costs.',
    complexity: 'O(n)', capstone: true }

  );
})();
