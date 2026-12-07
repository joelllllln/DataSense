/* scikit-learn Trainer — topic "logreg": Logistic regression & metrics (16 lessons). */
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
    'pr = REF.predict_proba(Xte)[:, 1]\n';
  // Imbalanced set: about 90% class 0, 10% class 1.
  var IMB = 'Xi, yi = make_classification(n_samples=600, n_features=4, n_informative=2, n_redundant=0, weights=[0.9, 0.1], random_state=0)\n' +
    'Xitr, Xite, yitr, yite = train_test_split(Xi, yi, test_size=0.3, random_state=0, stratify=yi)\n' +
    'pi = LogisticRegression(max_iter=1000).fit(Xitr, yitr).predict_proba(Xite)[:, 1]\n' +
    'Xj, yj = make_classification(n_samples=500, n_features=5, n_informative=3, n_redundant=0, weights=[0.9, 0.1], random_state=1)\n' +
    'Xjtr, Xjte, yjtr, yjte = train_test_split(Xj, yj, test_size=0.3, random_state=0, stratify=yj)\n';
  // Three-class set.
  var MULTI = 'Xm, ym = make_classification(n_samples=300, n_features=6, n_informative=4, n_redundant=0, n_classes=3, random_state=0)\n' +
    'Xmtr, Xmte, ymtr, ymte = train_test_split(Xm, ym, test_size=0.2, random_state=0, stratify=ym)\n';

  window.LESSONS.push(

  { topic: 'logreg', id: 'logreg-01', title: 'Fit a LogisticRegression and predict',
    idea: 'LogisticRegression is the classifier version of LinearRegression. Same workflow: make it, .fit(X, y), then .predict(X_new) gives a class label (0 or 1) per row. Pass max_iter=1000 so the solver always has room to converge.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y (labels 0 and 1). Return the predicted labels for X_new as a NumPy array of shape (n,).',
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
    hint: 'model = LogisticRegression(max_iter=1000); model.fit(X, y); return model.predict(X_new).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'fit learns a weight per feature plus an intercept, exactly like linear regression, but the output is squashed into a probability. predict returns 1 where that probability is at least 0.5, else 0. max_iter=1000 just gives the solver more steps; the default of 100 sometimes warns that it did not converge.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-02', title: 'Probabilities with predict_proba',
    idea: 'New: .predict_proba(X_new) returns one row per sample and one column per class. Column 1 is the probability of class 1. Slice it with [:, 1].',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Return the probability of class 1 for each row of X_new, rounded to 3 decimals, as a NumPy array of shape (n,).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    # fit as before, then use predict_proba\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn)', out: 'np.array([0.103, 0.393, 0.897])' }],
    tests: [
      { call: 'solution(X, y, Xn)', expect: 'np.array([0.103, 0.393, 0.897])', tol: 0.0015 },
      { call: 'solution(X, y, X).shape', expect: '(8,)', name: 'one number per row, not two' },
      { call: 'bool(np.all(np.diff(solution(X, y, X)) > 0))', expect: 'True', name: 'probability rises with x' },
      { call: 'solution(Xtr, ytr, Xte)[:5]', expect: 'np.array([0.344, 0.83, 0.004, 0.038, 0.974])', name: 'make_classification set', tol: 0.0015, hidden: true },
      { call: 'bool(((solution(Xtr, ytr, Xte) >= 0) & (solution(Xtr, ytr, Xte) <= 1)).all())', expect: 'True', name: 'all between 0 and 1', hidden: true }
    ],
    hint: 'predict_proba gives shape (n, 2); keep column 1 with [:, 1], then .round(3).',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model.predict_proba(X_new)[:, 1].round(3)\n',
    walk: 'predict_proba returns a (n, 2) array: column 0 is P(class 0), column 1 is P(class 1), and each row sums to 1. Keep column 1 with [:, 1]. The columns follow model.classes_, which is sorted, so column 1 is class 1.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-03', title: 'Your own decision threshold',
    idea: 'New: predict uses a fixed 0.5 cut-off. You can choose your own: compare the class-1 probability with a threshold t and turn the booleans into 0/1 with .astype(int). A lower t flags more rows as positive.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. For X_new, return 1 where the probability of class 1 is at least t, else 0, as an integer NumPy array of shape (n,).',
    fn: 'solution', sig: 'def solution(X, y, X_new, t)',
    starter: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    # proba = model.predict_proba(X_new)[:, 1]\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X, y, Xn, 0.3)', out: 'np.array([0, 1, 1])' }, { in: 'solution(X, y, Xn, 0.5)', out: 'np.array([0, 0, 1])' }],
    tests: [
      { call: 'solution(X, y, Xn, 0.3).tolist()', expect: '[0, 1, 1]' },
      { call: 'solution(X, y, Xn, 0.5).tolist()', expect: '[0, 0, 1]', name: 'same as predict at 0.5' },
      { call: 'solution(X, y, Xn, 0.95).tolist()', expect: '[0, 0, 0]', name: 'very strict threshold' },
      { call: 'solution(X, y, Xn, 0.0).tolist()', expect: '[1, 1, 1]', name: 'everything positive at 0' },
      { call: 'solution(X, y, Xn, 0.3).dtype.kind', expect: '"i"', name: 'integer labels, not booleans' },
      { call: 'bool(solution(Xtr, ytr, Xte, 0.3).sum() >= solution(Xtr, ytr, Xte, 0.5).sum())', expect: 'True', name: 'lower t flags more rows', hidden: true },
      { call: 'solution(Xtr, ytr, Xte, 0.5).tolist()', expect: 'yp.tolist()', name: 'make_classification set', hidden: true }
    ],
    hint: '(proba >= t).astype(int) turns True/False into 1/0.',
    solution: 'from sklearn.linear_model import LogisticRegression\n\ndef solution(X, y, X_new, t):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    proba = model.predict_proba(X_new)[:, 1]\n    return (proba >= t).astype(int)\n',
    walk: 'proba >= t is a boolean array; .astype(int) makes it 0/1. With t = 0.5 you get exactly what predict gives. Lowering t catches more positives (fewer misses) but also more false alarms. The threshold is a business choice, not a model property.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-04', title: 'Accuracy',
    idea: 'New: accuracy_score(y_true, y_pred) from sklearn.metrics is the share of rows where the predicted label equals the true label. The true labels always go first.',
    brief: 'Given true labels y_true and predicted labels y_pred (lists or arrays of 0/1), return the accuracy as a float rounded to 3 decimals.',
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
    hint: 'return round(float(accuracy_score(y_true, y_pred)), 3).',
    solution: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_true, y_pred):\n    return round(float(accuracy_score(y_true, y_pred)), 3)\n',
    walk: 'accuracy_score counts matches and divides by the number of rows. It is the same as (y_true == y_pred).mean(). Accuracy is easy to read but misleading on imbalanced data: predicting all zeros on a 95/5 set scores 0.95.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-05', title: 'The confusion matrix',
    idea: 'New: confusion_matrix(y_true, y_pred) is a 2 x 2 table. Rows are the true class, columns the predicted class, both in order 0 then 1. .tolist() turns the array into plain lists.',
    brief: 'Given true labels y_true and predicted labels y_pred, return the confusion matrix as a list of lists (rows = true class, columns = predicted class, classes in sorted order).',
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
    hint: 'confusion_matrix(y_true, y_pred).tolist().',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    return confusion_matrix(y_true, y_pred).tolist()\n',
    walk: 'Row i, column j counts rows whose true class is i and predicted class is j. So [[1, 1], [0, 2]] means: one true 0 predicted 0, one true 0 predicted 1, no true 1 predicted 0, two true 1 predicted 1. The diagonal is the correct answers.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-06', title: 'TP, FP, FN, TN',
    idea: 'New: name the four cells. With classes 0 and 1, confusion_matrix(...).ravel() returns them in the order tn, fp, fn, tp. True Positive = predicted 1 and really 1; False Positive = predicted 1 but really 0; False Negative = predicted 0 but really 1.',
    brief: 'Given y_true and y_pred (0/1), return a dict with keys "TP", "FP", "FN", "TN" and Python int values taken from the confusion matrix.',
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
    hint: 'Unpack the four numbers with .ravel() and wrap each in int().',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_true, y_pred):\n    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\n    return {"TP": int(tp), "FP": int(fp), "FN": int(fn), "TN": int(tn)}\n',
    walk: 'ravel flattens the 2 x 2 matrix row by row: [tn, fp, fn, tp]. The first letter says whether the prediction was right (True/False); the second says what was predicted (Positive/Negative). int() converts the numpy integers to plain ints.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-07', title: 'Precision',
    idea: 'New: precision_score(y_true, y_pred) = TP / (TP + FP). Of all the rows you called positive, how many really were? High precision means few false alarms.',
    brief: 'Given y_true and y_pred (0/1), return the precision for class 1 as a float rounded to 3 decimals.',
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
    hint: 'precision_score works like accuracy_score: true labels first.',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(y_true, y_pred):\n    return round(float(precision_score(y_true, y_pred)), 3)\n',
    walk: 'In the example, three rows were predicted 1 and two of them were really 1, so precision is 2/3. Precision only looks at the rows you flagged; it says nothing about the positives you missed.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-08', title: 'Recall',
    idea: 'New: recall_score(y_true, y_pred) = TP / (TP + FN). Of all the rows that really are positive, how many did you catch? High recall means few misses.',
    brief: 'Given y_true and y_pred (0/1), return the recall for class 1 as a float rounded to 3 decimals.',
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
    hint: 'Same shape of call as precision_score, just recall_score.',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(y_true, y_pred):\n    return round(float(recall_score(y_true, y_pred)), 3)\n',
    walk: 'In the example, four rows are really 1 and only one was predicted 1, so recall is 1/4. Predicting all ones gives recall 1.0 but terrible precision; that is the trade-off. Lowering the threshold raises recall and lowers precision.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-09', title: 'F1 score',
    idea: 'New: f1_score(y_true, y_pred) is the harmonic mean of precision and recall: 2 * P * R / (P + R). It is high only when both are high.',
    brief: 'Given y_true and y_pred (0/1), return the F1 score for class 1 as a float rounded to 3 decimals.',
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
    hint: 'f1_score(y_true, y_pred), rounded to 3 decimals.',
    solution: 'from sklearn.metrics import f1_score\n\ndef solution(y_true, y_pred):\n    return round(float(f1_score(y_true, y_pred)), 3)\n',
    walk: 'In the example precision is 0.667 and recall is 1.0; the harmonic mean is 2 * 0.667 * 1 / 1.667 = 0.8. The harmonic mean punishes a low value: precision 1.0 with recall 0.25 gives only 0.4, not the plain average of 0.625.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-10', title: 'classification_report as a dict',
    idea: 'New: classification_report(y_true, y_pred, output_dict=True) returns a nested dict with precision, recall, f1-score and support per class, plus "macro avg" (plain average over classes) and "weighted avg".',
    brief: 'Given y_true and y_pred (0/1), return the macro-average F1 score from classification_report (the "macro avg" entry, key "f1-score") as a float rounded to 3 decimals.',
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
    walk: 'Without output_dict the report is a printed string, which is nice to read but hard to use in code. With output_dict=True you get {"0": {...}, "1": {...}, "accuracy": ..., "macro avg": {...}, "weighted avg": {...}}. In the example the per-class F1 scores are 0.667 and 0.8, and their plain mean is 0.733.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-11', title: 'ROC AUC from probabilities',
    idea: 'New: roc_auc_score(y_true, proba) scores the ranking of the probabilities, not a single threshold. 1.0 means every positive is scored above every negative; 0.5 is random. Pass the class-1 probabilities, not the 0/1 predictions.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y. Return the ROC AUC on X_test / y_test, computed from the class-1 probabilities, as a float rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\ndef solution(X, y, X_test, y_test):\n    # proba = model.predict_proba(X_test)[:, 1]\n    pass\n',
    setup: BASE + 'Xs = np.array([[0], [1], [2], [10], [11], [12]])\nys = np.array([0, 0, 0, 1, 1, 1])\n',
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.976' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.976', tol: 0.0015 },
      { call: 'solution(X, y, X, y)', expect: '0.938', name: 'toy set, one pair out of order' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '1.0', name: 'perfectly separable' },
      { call: 'bool(0.5 < solution(Xtr, ytr, Xte, yte) <= 1.0)', expect: 'True', name: 'better than random', hidden: true },
      { call: 'solution(Xtr, ytr, Xte, 1 - yte)', expect: '0.024', name: 'flipped labels give 1 - AUC', tol: 0.0015, hidden: true }
    ],
    hint: 'roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\ndef solution(X, y, X_test, y_test):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    proba = model.predict_proba(X_test)[:, 1]\n    return round(float(roc_auc_score(y_test, proba)), 3)\n',
    walk: 'AUC is the chance that a random positive gets a higher probability than a random negative. In the toy set there are 16 positive-negative pairs and one is ranked wrong, so AUC is 15/16 = 0.938. Because it only uses the order of the scores, passing 0/1 predictions instead of probabilities throws most of the information away.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-12', title: 'The ROC curve points',
    idea: 'New: roc_curve(y_true, proba) returns three arrays: fpr, tpr and thresholds, one entry per candidate threshold. Pick a point with np.argmin(np.abs(fpr - target)).',
    brief: 'Given y_true (0/1) and the class-1 probabilities proba, call roc_curve. Return a list of two items: the number of thresholds (len) and the TPR at the point whose FPR is closest to 0.1, rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(y_true, proba)',
    starter: 'import numpy as np\nfrom sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    # fpr, tpr, thresholds = roc_curve(y_true, proba)\n    pass\n',
    setup: BASE + 'yl = [0] * 10 + [1] * 5\npl = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7, 0.5, 0.65, 0.8, 0.9, 0.95]\n',
    examples: [{ in: 'solution(yl, pl)', out: '[8, 0.6]' }],
    tests: [
      { call: 'solution(yl, pl)', expect: '[8, 0.6]' },
      { call: 'solution(yte, pr)', expect: '[14, 0.98]', name: 'model probabilities' },
      { call: 'len(solution(yl, pl))', expect: '2', name: 'exactly two items' },
      { call: 'type(solution(yl, pl)[0])', expect: 'int', name: 'the count is an int' },
      { call: 'solution([0, 0, 0, 1, 1, 1], [0.9, 0.1, 0.2, 0.3, 0.8, 0.7])', expect: '[4, 0.0]', name: 'closest point is the origin', hidden: true }
    ],
    hint: 'i = np.argmin(np.abs(fpr - 0.1)); return [len(thresholds), round(float(tpr[i]), 2)].',
    solution: 'import numpy as np\nfrom sklearn.metrics import roc_curve\n\ndef solution(y_true, proba):\n    fpr, tpr, thresholds = roc_curve(y_true, proba)\n    i = int(np.argmin(np.abs(fpr - 0.1)))\n    return [len(thresholds), round(float(tpr[i]), 2)]\n',
    walk: 'Each threshold gives one (fpr, tpr) point; roc_curve lists them from strict to loose and drops points that do not change the shape. np.abs(fpr - 0.1) measures the distance to the target FPR and argmin gives the index of the nearest point; argmin returns the first one when there is a tie. The AUC is the area under exactly these points.',
    complexity: 'O(n log n)' },

  { topic: 'logreg', id: 'logreg-13', title: 'Pick a threshold: recall first, then precision',
    idea: 'New: loop over candidate thresholds, turn proba into labels at each one, and compute recall and precision. Keep only thresholds that meet a recall target, then take the one with the best precision.',
    brief: 'Given y_true, the class-1 probabilities proba, and a list of candidate thresholds, return the threshold (a float) whose labels (proba >= t) give recall of at least 0.9 and, among those, the highest precision. If several tie on precision, return the largest such threshold.',
    fn: 'solution', sig: 'def solution(y_true, proba, thresholds)',
    starter: 'import numpy as np\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(y_true, proba, thresholds):\n    # for t in thresholds: pred = (proba >= t).astype(int) ...\n    pass\n',
    setup: BASE + IMB + 'yl = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1]\npl = np.array([0.2, 0.4, 0.6, 0.7, 0.3, 0.5, 0.65, 0.8, 0.9, 0.95])\n',
    examples: [{ in: 'solution(yl, pl, [0.1, 0.25, 0.45])', out: '0.25' }],
    tests: [
      { call: 'solution(yl, pl, [0.1, 0.25, 0.45])', expect: '0.25' },
      { call: 'solution(yte, pr, [0.2, 0.3, 0.4, 0.5, 0.6])', expect: '0.6', name: 'balanced set' },
      { call: 'solution(yl, pl, [0.25])', expect: '0.25', name: 'one candidate' },
      { call: 'solution(yl, pl, [0.1, 0.25, 0.26])', expect: '0.26', name: 'tie on precision: largest threshold', hidden: true },
      { call: 'solution(yite, pi, [0.1, 0.2, 0.3, 0.4, 0.5])', expect: '0.3', name: 'imbalanced set', hidden: true }
    ],
    hint: 'Keep a best threshold and best precision; update when recall >= 0.9 and precision >= best so far, looping over sorted thresholds.',
    solution: 'import numpy as np\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(y_true, proba, thresholds):\n    proba = np.asarray(proba)\n    best_t, best_p = None, -1.0\n    for t in sorted(thresholds):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_true, pred) >= 0.9:\n            p = precision_score(y_true, pred, zero_division=0)\n            if p >= best_p:\n                best_t, best_p = t, p\n    return best_t\n',
    walk: 'Raising the threshold lowers recall and usually raises precision, so the best threshold that still meets the recall target is normally the highest one that does. The loop makes that explicit: skip thresholds whose recall is too low, and among the rest keep the one with the highest precision. Sorting the candidates and using >= means a tie goes to the larger threshold. zero_division=0 keeps precision_score quiet when no row is predicted positive.',
    complexity: 'O(k * n)' },

  { topic: 'logreg', id: 'logreg-14', title: 'class_weight="balanced" on imbalanced data',
    idea: 'New: LogisticRegression(class_weight="balanced") gives the rare class a larger weight in the loss, so the model stops ignoring it. Recall on the rare class goes up; precision usually goes down.',
    brief: 'Fit two LogisticRegression(max_iter=1000) models on X_train / y_train: one plain, one with class_weight="balanced". Return a list of two floats: the recall of class 1 on X_test / y_test before (plain) and after (balanced), each rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    # plain = LogisticRegression(max_iter=1000)\n    # balanced = LogisticRegression(max_iter=1000, class_weight="balanced")\n    pass\n',
    setup: BASE + IMB,
    examples: [{ in: 'solution(Xitr, yitr, Xite, yite)', out: '[0.79, 1.0]' }],
    tests: [
      { call: 'solution(Xitr, yitr, Xite, yite)', expect: '[0.79, 1.0]', tol: 0.015 },
      { call: 'len(solution(Xitr, yitr, Xite, yite))', expect: '2', name: 'two numbers' },
      { call: 'bool(solution(Xitr, yitr, Xite, yite)[1] > solution(Xitr, yitr, Xite, yite)[0])', expect: 'True', name: 'recall goes up' },
      { call: 'solution(Xjtr, yjtr, Xjte, yjte)', expect: '[0.5, 0.94]', name: 'second imbalanced set', tol: 0.015, hidden: true },
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '[0.98, 0.98]', name: 'balanced data: little change', tol: 0.015, hidden: true }
    ],
    hint: 'Fit both, predict X_test with each, call recall_score twice, round each to 2 decimals.',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    plain = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    balanced = LogisticRegression(max_iter=1000, class_weight="balanced").fit(X_train, y_train)\n    before = recall_score(y_test, plain.predict(X_test))\n    after = recall_score(y_test, balanced.predict(X_test))\n    return [round(float(before), 2), round(float(after), 2)]\n',
    walk: 'With 90% zeros the plain model is rewarded for leaning towards 0, so it misses some real positives. class_weight="balanced" multiplies each sample weight by n_samples / (n_classes * count of its class), so the rare ones count about nine times more. That moves the decision boundary towards the majority class: more positives are caught (higher recall) at the price of more false alarms. On data that is already balanced the weights are all 1 and nothing changes.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-15', title: 'Three classes',
    idea: 'New: nothing changes in the code for more than two classes. LogisticRegression handles 3 classes by itself, predict returns 0/1/2, and predict_proba has one column per class, so its shape is (n, 3).',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X and y, where y has classes 0, 1 and 2. Return a dict with key "accuracy" (accuracy on X_test / y_test, a float rounded to 3 decimals) and key "shape" (the shape of predict_proba(X_test) as a tuple).',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y, X_test, y_test):\n    # your code here\n    pass\n',
    setup: BASE + MULTI,
    examples: [{ in: 'solution(Xmtr, ymtr, Xmte, ymte)', out: '{"accuracy": 0.85, "shape": (60, 3)}' }],
    tests: [
      { call: 'solution(Xmtr, ymtr, Xmte, ymte)', expect: '{"accuracy": 0.85, "shape": (60, 3)}', tol: 0.0015 },
      { call: 'solution(Xmtr, ymtr, Xmte, ymte)["shape"]', expect: '(60, 3)', name: 'one column per class' },
      { call: 'solution(Xmtr, ymtr, Xmtr[:10], ymtr[:10])["shape"]', expect: '(10, 3)', name: 'shape follows X_test' },
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '{"accuracy": 0.933, "shape": (90, 2)}', name: 'still works with two classes', tol: 0.0015, hidden: true },
      { call: 'bool(solution(Xmtr, ymtr, Xmte, ymte)["accuracy"] > 1 / 3)', expect: 'True', name: 'better than guessing', hidden: true }
    ],
    hint: 'accuracy_score(y_test, model.predict(X_test)) and model.predict_proba(X_test).shape.',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\ndef solution(X, y, X_test, y_test):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    acc = accuracy_score(y_test, model.predict(X_test))\n    return {"accuracy": round(float(acc), 3), "shape": model.predict_proba(X_test).shape}\n',
    walk: 'scikit-learn sees three distinct labels in y and fits a multinomial model with one score per class. predict picks the class with the highest probability, so predict_proba has shape (n, number of classes) and each row still sums to 1. accuracy_score works unchanged; precision, recall and F1 would need an average= argument (for example "macro") because there is no single positive class.',
    complexity: 'O(n)' },

  { topic: 'logreg', id: 'logreg-16', title: 'Capstone: fraud detector with a recall target',
    idea: 'Put it together on a fraud-like set where only about 10% of rows are positive: fit, get probabilities, scan thresholds, meet a recall target and report precision and recall at the chosen threshold.',
    brief: 'Fit a LogisticRegression(max_iter=1000) on X_train / y_train. Get the class-1 probabilities for X_test. Try the thresholds 0.05, 0.10, ..., 0.95 and pick the largest one whose recall on y_test is at least 0.8. Return a dict with keys "threshold", "precision" and "recall" (the precision and recall at that threshold), each a float rounded to 2 decimals.',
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
    hint: 'Loop over the thresholds in order, remember the last one whose recall is at least 0.8, then compute precision and recall once more at that threshold.',
    solution: 'import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score, recall_score\n\ndef solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)\n    proba = model.predict_proba(X_test)[:, 1]\n    best = None\n    for t in np.round(np.arange(1, 20) * 0.05, 2):\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.8:\n            best = float(t)\n    pred = (proba >= best).astype(int)\n    return {"threshold": round(best, 2),\n            "precision": round(float(precision_score(y_test, pred)), 2),\n            "recall": round(float(recall_score(y_test, pred)), 2)}\n',
    walk: 'Recall only falls as the threshold rises, so the largest threshold that still reaches 0.8 is the strictest setting that meets the target, and the strictest setting has the fewest false alarms. The loop walks the thresholds upwards and keeps overwriting best while recall is still high enough. np.round on the arange avoids values like 0.15000000000000002. At the end, precision and recall are recomputed at the chosen threshold and rounded for the report.',
    complexity: 'O(n)', capstone: true }

  );
})();
