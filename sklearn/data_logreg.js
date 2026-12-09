/* scikit-learn Trainer — topic "logreg": Logistic regression & metrics (20 lessons).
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

  { topic: 'logreg', id: 'logreg-01', title: 'Fit a LogisticRegression and predict',
    idea: 'New: LogisticRegression is a model that predicts a class, 0 or 1. You fit and predict it exactly like any other model.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Return the predicted labels for X_new. That is a NumPy array of shape (n,).',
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
    hint: 'Make the model, call .fit(X, y), then return .predict(X_new).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'fit learns from X and y. predict gives one label, 0 or 1, per row of X_new. max_iter=1000 just lets the solver take more steps so it never warns.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-02', title: 'Probabilities with predict_proba',
    idea: 'New: .predict_proba(X_new) gives probabilities instead of labels. It returns one row per sample and one column per class.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Return predict_proba(X_new) rounded to 3 decimals. That is a NumPy array of shape (n, 2).',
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
    hint: 'Replace predict with predict_proba and add .round(3).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new).round(3)\n',
    walk: 'predict_proba returns an (n, 2) array. Column 0 is the chance of class 0, column 1 the chance of class 1, and each row adds up to 1. predict just picks the bigger one.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-03', title: 'Keep only the class-1 column',
    idea: 'New: slice [:, 1] keeps column 1 of a 2-D array. That column is the probability of class 1.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Return the probability of class 1 for each row of X_new, rounded to 3 decimals. That is a NumPy array of shape (n,).',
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
    hint: 'Write predict_proba(X_new)[:, 1] and then .round(3).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new)[:, 1].round(3)\n',
    walk: '[:, 1] means all rows, column 1. The columns follow model.classes_, which is sorted, so column 1 is class 1. The result is a flat array with one number per row.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-04', title: 'Compare probabilities with a threshold',
    idea: 'New: proba >= t compares every probability with one number t. The result is an array of True and False.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Get the class-1 probabilities for X_new. Return the boolean array proba >= t.',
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
    hint: 'Return proba >= t with no extra steps.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    proba = model.predict_proba(X_new)[:, 1]\n    return proba >= t\n',
    walk: 'NumPy compares each value with t and gives a boolean array of the same shape. True marks the rows whose probability is at least t. A smaller t gives more True values.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-05', title: 'Your own decision threshold',
    idea: 'New: .astype(int) turns True and False into 1 and 0. So (proba >= t).astype(int) is a prediction with your own threshold t.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. For X_new return 1 where the class-1 probability is at least t, else 0. Return an integer NumPy array of shape (n,).',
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
    walk: 'predict always uses t = 0.5, so at 0.5 you get the same labels. A lower t catches more positives but also more false alarms. The threshold is your choice, not part of the model.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-06', title: 'Accuracy',
    idea: 'New: accuracy_score(y_true, y_pred) is the share of rows where the prediction is right. The true labels go first.',
    brief: 'You get true labels y_true and predicted labels y_pred, both 0/1. Return the accuracy as a float rounded to 3 decimals.',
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
    hint: 'Call accuracy_score(y_true, y_pred), then round to 3 decimals.',
    solution: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_true, y_pred):\n    return round(float(accuracy_score(y_true, y_pred)), 3)\n',
    walk: 'accuracy_score counts the matches and divides by the number of rows. It is the same as (y_true == y_pred).mean(). It can look good on unbalanced data even when the model is useless.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-07', title: 'The confusion matrix',
    idea: 'New: confusion_matrix(y_true, y_pred) is a 2 x 2 table of counts. Rows are the true class, columns the predicted class.',
    brief: 'You get y_true and y_pred, both 0/1. Return the confusion matrix as a list of lists. Use .tolist() on the array.',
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
    hint: 'Write confusion_matrix(y_true, y_pred).tolist().',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    return confusion_matrix(y_true, y_pred).tolist()\n',
    walk: 'Row i, column j counts rows with true class i and predicted class j. In [[1, 1], [0, 2]] one true 0 was called 1 and both true 1s were called 1. The diagonal holds the right answers.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-08', title: 'True positives',
    idea: 'New: a True Positive is a row predicted 1 that really is 1. It is the cell at row 1, column 1 of the confusion matrix.',
    brief: 'You get y_true and y_pred, both 0/1. Return the number of true positives as a Python int.',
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
    hint: 'Index the matrix with cm[1, 1] and wrap it in int().',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    cm = confusion_matrix(y_true, y_pred)\n    return int(cm[1, 1])\n',
    walk: 'Row 1 is "really 1" and column 1 is "predicted 1", so cm[1, 1] is the true positives. The other cells are TN at [0, 0], FP at [0, 1] and FN at [1, 0]. int() turns the NumPy number into a plain int.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-09', title: 'TP, FP, FN, TN with ravel',
    idea: 'New: .ravel() flattens the 2 x 2 matrix into four numbers. Their order is tn, fp, fn, tp.',
    brief: 'You get y_true and y_pred, both 0/1. Return a dict with keys "TP", "FP", "FN", "TN". The values are Python ints.',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    # tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '{"TP": 2, "FP": 1, "FN": 0, "TN": 1}' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '{"TP": 2, "FP": 1, "FN": 0, "TN": 1}' },
      { call: 'solution([1, 1, 0, 0], [0, 0, 1, 1])', expect: '{"TP": 0, "FP": 2, "FN": 2, "TN": 0}', name: 'everything wrong' },
      { call: 'sorted(solution([0, 1], [0, 1]))', expect: '["FN", "FP", "TN", "TP"]', name: 'exactly four keys' },
      { call: 'type(solution([0, 1], [0, 1])["TP"])', expect: 'int', name: 'plain Python ints' },
      { call: 'solution(yte, yp)', expect: '{"TP": 44, "FP": 5, "FN": 1, "TN": 40}', name: 'model predictions', hidden: true }
    ],
    hint: 'Unpack the four numbers from .ravel() and wrap each in int().',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    return {"TP": int(tp), "FP": int(fp), "FN": int(fn), "TN": int(tn)}\n',
    walk: 'ravel reads the matrix row by row: [tn, fp, fn, tp]. The first letter says if the prediction was right (True or False). The second letter says what was predicted (Positive or Negative).',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-10', title: 'Precision',
    idea: 'New: precision_score(y_true, y_pred) = TP / (TP + FP). Of the rows you called positive, how many really were?',
    brief: 'You get y_true and y_pred, both 0/1. Return the precision for class 1 as a float rounded to 3 decimals.',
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
    hint: 'precision_score works like accuracy_score, true labels first.',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(y_true, y_pred):\n    return round(float(precision_score(y_true, y_pred)), 3)\n',
    walk: 'In the example three rows were called 1 and two of them really were, so precision is 2/3. High precision means few false alarms. It says nothing about the positives you missed.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-11', title: 'Recall',
    idea: 'New: recall_score(y_true, y_pred) = TP / (TP + FN). Of the rows that really are positive, how many did you catch?',
    brief: 'You get y_true and y_pred, both 0/1. Return the recall for class 1 as a float rounded to 3 decimals.',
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
    hint: 'Same call shape as precision_score, just recall_score.',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(y_true, y_pred):\n    return round(float(recall_score(y_true, y_pred)), 3)\n',
    walk: 'In the example four rows are really 1 and only one was caught, so recall is 1/4. High recall means few misses. Predicting all ones gives recall 1.0 but bad precision.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-12', title: 'F1 score',
    idea: 'New: f1_score(y_true, y_pred) mixes precision and recall into one number. It is high only when both are high.',
    brief: 'You get y_true and y_pred, both 0/1. Return the F1 score for class 1 as a float rounded to 3 decimals.',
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
    hint: 'Call f1_score(y_true, y_pred) and round to 3 decimals.',
    solution: 'from sklearn.metrics import f1_score\n\ndef solution(y_true, y_pred):\n    return round(float(f1_score(y_true, y_pred)), 3)\n',
    walk: 'F1 is 2 * P * R / (P + R), the harmonic mean of precision P and recall R. In the example P is 0.667 and R is 1.0, which gives 0.8. A low value on either side pulls F1 down hard.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-13', title: 'classification_report as a dict',
    idea: 'New: classification_report(y_true, y_pred, output_dict=True) gives precision, recall and F1 for every class in one nested dict.',
    brief: 'You get y_true and y_pred, both 0/1. Return the F1 score from the "macro avg" entry of the report, key "f1-score". Return a float rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(y_true, y_pred)',
    starter: 'from sklearn.metrics import classification_report\n\ndef solution(y_true, y_pred):\n    # report = classification_report(y_true, y_pred, output_dict=True)\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', out: '0.733' }],
    tests: [
      { call: 'solution([0, 0, 1, 1], [0, 1, 1, 1])', expect: '0.733' },
      { call: 'solution([0, 1, 0, 1], [0, 1, 0, 1])', expect: '1.0', name: 'perfect' },
      { call: 'solution([0, 0, 1, 1], [1, 1, 0, 0])', expect: '0.0', name: 'all wrong' },
      { call: 'solution([1, 1, 1, 1], [1, 0, 0, 0])', expect: '0.2', name: 'class 0 never present', hidden: true },
      { call: 'solution(yte, yp)', expect: '0.933', name: 'model predictions', hidden: true }
    ],
    hint: 'Index the dict twice: report["macro avg"]["f1-score"].',
    solution: 'from sklearn.metrics import classification_report\n\ndef solution(y_true, y_pred):\n    report = classification_report(y_true, y_pred, output_dict=True)\n    return round(float(report["macro avg"]["f1-score"]), 3)\n',
    walk: 'Without output_dict the report is a printed string. With it you get a dict with keys "0", "1", "accuracy", "macro avg" and "weighted avg". Macro avg is the plain mean over classes: here (0.667 + 0.8) / 2 = 0.733.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-14', title: 'ROC AUC from probabilities',
    idea: 'New: roc_auc_score(y_true, proba) scores how well the probabilities rank positives above negatives. 1.0 is perfect, 0.5 is random.',
    brief: 'You get true labels y_true (0/1) and the class-1 probabilities proba. Return the ROC AUC as a float rounded to 3 decimals.',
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
    hint: 'Pass the probabilities, not 0/1 labels, as the second argument.',
    solution: 'from sklearn.metrics import roc_auc_score\n\ndef solution(y_true, proba):\n    return round(float(roc_auc_score(y_true, proba)), 3)\n',
    walk: 'AUC is the chance that a random positive gets a higher probability than a random negative. The toy set has 16 positive-negative pairs and one is in the wrong order, so AUC is 15/16. It uses no threshold, so pass probabilities, not labels.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-15', title: 'The ROC curve arrays',
    idea: 'New: roc_curve(y_true, proba) returns three arrays: fpr, tpr and thresholds. Each index is one candidate threshold.',
    brief: 'You get y_true (0/1) and the class-1 probabilities proba. Call roc_curve. Return the number of thresholds as a Python int.',
    fn: 'solution', sig: 'def solution(y_true, proba)',
    starter: 'from sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    # fpr, tpr, thresholds = roc_curve(y_true, proba)\n    pass\n',
    setup: BASE + ROC,
    examples: [{ in: 'solution(yl, pl)', out: '8' }],
    tests: [
      { call: 'solution(yl, pl)', expect: '8' },
      { call: 'solution(yte, pr)', expect: '14', name: 'model probabilities' },
      { call: 'type(solution(yl, pl))', expect: 'int', name: 'a plain int' },
      { call: 'solution([0, 0, 0, 1, 1, 1], [0.9, 0.1, 0.2, 0.3, 0.8, 0.7])', expect: '4', name: 'small hand-made set', hidden: true },
      { call: 'solution([0, 0, 1, 1], [0.1, 0.2, 0.8, 0.9])', expect: '4', name: 'perfect ranking', hidden: true }
    ],
    hint: 'Unpack the three arrays and return len(thresholds).',
    solution: 'from sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    fpr, tpr, thresholds = roc_curve(y_true, proba)\n    return len(thresholds)\n',
    walk: 'Each threshold gives one point (fpr, tpr) on the ROC curve. The three arrays have the same length, one entry per point. roc_curve drops points that do not change the shape, so there are fewer than n + 1.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-16', title: 'Pick a point on the ROC curve',
    idea: 'New: np.argmin(np.abs(fpr - 0.1)) finds the index where fpr is closest to 0.1. Use it to read off tpr.',
    brief: 'You get y_true (0/1) and the class-1 probabilities proba. Find the ROC point whose FPR is closest to 0.1. Return its TPR as a float rounded to 2 decimals.',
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
    hint: 'Write i = np.argmin(np.abs(fpr - 0.1)) and return round(float(tpr[i]), 2).',
    solution: 'import numpy as np\nfrom sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    fpr, tpr, thresholds = roc_curve(y_true, proba)\n    i = int(np.argmin(np.abs(fpr - 0.1)))\n    return round(float(tpr[i]), 2)\n',
    walk: 'np.abs(fpr - 0.1) is the distance of every point from the target FPR. argmin gives the index of the smallest distance, the first one if there is a tie. tpr[i] is the recall you get at that false-alarm rate.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-17', title: 'Pick a threshold that meets a recall target',
    idea: 'New: loop over candidate thresholds and compute recall at each one. Keep the largest threshold whose recall is still at least 0.9.',
    brief: 'You get y_true, the class-1 probabilities proba, and a list of thresholds. For each t the labels are (proba >= t).astype(int). Return the largest t, as a float, whose recall is at least 0.9.',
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
    hint: 'Loop over sorted(thresholds) and overwrite best every time recall_score is at least 0.9.',
    solution: 'import numpy as np\nfrom sklearn.metrics import recall_score\n\ndef solution(y_true, proba, thresholds):\n    proba = np.asarray(proba)\n    best = None\n    for t in sorted(thresholds):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_true, pred) >= 0.9:\n            best = float(t)\n    return best\n',
    walk: 'Raising the threshold can only lower recall, so the largest threshold that still reaches 0.9 is the strictest one that meets the target. The strictest one has the fewest false alarms, so it usually has the best precision too. Sorting first makes the last hit the largest.',
    complexity: 'O(k * n)' },

  { topic: 'logreg', id: 'logreg-18', title: 'class_weight="balanced" on imbalanced data',
    idea: 'New: LogisticRegression(class_weight="balanced") gives the rare class more weight. The model stops ignoring it, so its recall goes up.',
    brief: 'Fit a LogisticRegression(max_iter=1000, class_weight="balanced") on X_train and y_train. Return the recall of class 1 on X_test and y_test. Return a float rounded to 2 decimals.',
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
    hint: 'Fit the balanced model, predict X_test, then recall_score(y_test, pred).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000, class_weight="balanced")\n    model.fit(X_train, y_train)\n    return round(float(recall_score(y_test, model.predict(X_test))), 2)\n',
    walk: 'With 90% zeros a plain model leans towards 0 and misses real positives; here its recall is only 0.79. class_weight="balanced" makes each rare row count about nine times more, so recall rises to 1.0. The price is more false alarms, so precision drops.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-19', title: 'Three classes',
    idea: 'New: nothing changes in the code for three classes. predict_proba just gets one column per class, so its shape is (n, 3).',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y, where y has classes 0, 1 and 2. Return the shape of predict_proba(X_test) as a tuple.',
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
    hint: 'Fit, then return model.predict_proba(X_test).shape.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_test):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_test).shape\n',
    walk: 'scikit-learn sees three labels in y and fits one score per class. predict picks the class with the highest probability, and each row of predict_proba still sums to 1. Precision, recall and F1 would need average="macro" because there is no single positive class.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-20', title: 'Capstone: fraud detector with a recall target',
    idea: 'Put it together on a fraud-like set where only 10% of rows are positive. Fit, get probabilities, scan thresholds, and report at the chosen one.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X_train and y_train, then get the class-1 probabilities for X_test. Try the thresholds 0.05, 0.10, ..., 0.95 and keep the largest one whose recall on y_test is at least 0.8. Return a dict with keys "threshold", "precision" and "recall" at that threshold, each a float rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    # thresholds = np.round(np.arange(1, 20) * 0.05, 2)\n    pass\n',
    setup: BASE + IMB,
    examples: [{ in: 'solution(Xitr, yitr, Xite, yite)', out: '{"threshold": 0.45, "precision": 0.89, "recall": 0.84}' }],
    tests: [
      { call: 'solution(Xitr, yitr, Xite, yite)', expect: '{"threshold": 0.45, "precision": 0.89, "recall": 0.84}', tol: 0.015 },
      { call: 'sorted(solution(Xitr, yitr, Xite, yite))', expect: '["precision", "recall", "threshold"]', name: 'exactly three keys' },
      { call: 'bool(solution(Xitr, yitr, Xite, yite)["recall"] >= 0.8)', expect: 'True', name: 'recall target met' },
      { call: 'solution(Xjtr, yjtr, Xjte, yjte)', expect: '{"threshold": 0.35, "precision": 0.93, "recall": 0.81}', name: 'second fraud-like set', tol: 0.015, hidden: true },
      { call: 'solution(Xtr, ytr, Xte, yte)["threshold"]', expect: '0.8', name: 'balanced set', tol: 0.015, hidden: true }
    ],
    hint: 'Loop over the thresholds in order, remember the last one with recall at least 0.8, then compute precision and recall at it.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    proba = model.predict_proba(X_test)[:, 1]\n    best = None\n    for t in np.round(np.arange(1, 20) * 0.05, 2):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.8:\n            best = float(t)\n    pred = (proba >= best).astype(int)\n    return {"threshold": round(best, 2),\n            "precision": round(float(precision_score(y_test, pred)), 2),\n            "recall": round(float(recall_score(y_test, pred)), 2)}\n',
    walk: 'Recall only falls as the threshold rises, so the largest threshold that still reaches 0.8 has the fewest false alarms. The loop walks upwards and overwrites best while recall is high enough. np.round on the arange avoids values like 0.15000000000000002.',
    complexity: 'O(n)', capstone: true }

  );
})();
