/* scikit-learn Trainer - topic "logreg": Logistic regression & metrics (21 lessons, one small library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Ready-made data, built before the learner's code runs (np, pd and sklearn are pre-imported).
  // X, y: x of 0-3 is class 0, x of 4-7 is class 1. MODEL is fitted on them; preds = MODEL.predict(X_test).
  // On y_test, preds: 13 TN, 1 FP, 3 FN, 3 TP -> accuracy 0.8, precision 0.75, recall 0.5, F1 0.6, ROC AUC 0.75.
  // Xm, ym: three classes. ym_test, preds_m: macro precision 0.75. X2, Xi, X3 (make_classification) are for hidden tests.
  var DATA = [
    'from sklearn.linear_model import LogisticRegression',
    'from sklearn.metrics import accuracy_score, confusion_matrix, precision_score, recall_score, f1_score',
    'from sklearn.metrics import classification_report, roc_auc_score, log_loss',
    'from sklearn.datasets import make_classification',
    'from sklearn.model_selection import train_test_split',
    'X = np.array([[0], [1], [2], [3], [4], [5], [6], [7]])',
    'y = np.array([0, 0, 0, 0, 1, 1, 1, 1])',
    'y_words = np.array(["no", "no", "no", "no", "yes", "yes", "yes", "yes"])',
    'X_new = np.array([[1], [6]])',
    'X_train, y_train = X, y',
    'X_test = np.array([[0], [0], [1], [1], [1], [2], [2], [2], [3.25], [3.25], [3.25], [3.25], [3.25], [7], [3], [3], [3], [6], [6], [6]])',
    'y_test = np.array([0] * 14 + [1] * 6)',
    'MODEL = LogisticRegression().fit(X, y)',
    'preds = MODEL.predict(X_test)',
    'Xm = np.array([[0], [1], [2], [5], [6], [7], [10], [11], [12]])',
    'ym = np.array([0, 0, 0, 1, 1, 1, 2, 2, 2])',
    'Xm_new = np.array([[1], [6], [11]])',
    'ym_test = np.array([0, 0, 1, 1, 0, 0, 2, 2, 2, 1])',
    'preds_m = np.array([0, 0, 1, 1, 1, 1, 2, 2, 2, 2])',
    'X2, y2 = make_classification(n_samples=200, n_features=4, n_informative=2, n_redundant=0, random_state=0)',
    'X2_train, X2_test, y2_train, y2_test = train_test_split(X2, y2, test_size=0.25, random_state=0)',
    'MODEL2 = LogisticRegression().fit(X2_train, y2_train)',
    'preds2 = MODEL2.predict(X2_test)',
    'Xi, yi = make_classification(n_samples=400, n_features=4, n_informative=2, n_redundant=0, weights=[0.9, 0.1], random_state=0)',
    'Xi_train, Xi_test, yi_train, yi_test = train_test_split(Xi, yi, test_size=0.3, random_state=0, stratify=yi)',
    'X3, y3 = make_classification(n_samples=150, n_features=4, n_informative=3, n_redundant=0, n_classes=3, random_state=0)',
    'P3 = LogisticRegression().fit(X3, y3).predict(X3)',
    ''
  ].join('\n');

  var LOG = 'from sklearn.linear_model import LogisticRegression\n\n';

  window.LESSONS.push(

  { topic: 'logreg', id: 'logreg-01', title: 'LogisticRegression: make and fit',
    idea: 'LogisticRegression is a classifier: it learns to pick a class, like 0 or 1.',
    brief: 'Make a LogisticRegression called model and fit it on X and y. Return model.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LOG + 'def solution(X, y):\n    # make a LogisticRegression called model\n    # fit it on X and y\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'LogisticRegression()' }],
    tests: [
      { call: 'solution(X, y)', expect: 'LogisticRegression()' },
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1]', name: 'it is fitted' },
      { call: 'solution(X2, y2).coef_', expect: 'LogisticRegression().fit(X2, y2).coef_', name: 'other data', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'LogisticRegression().fit(X2, y2).predict(X2_test)', name: 'other data guesses', hidden: true }
    ],
    hint: 'model = LogisticRegression(), then model.fit(X, y)',
    solution: LOG + 'def solution(X, y):\n    model = LogisticRegression()\n    model.fit(X, y)\n    return model\n',
    walk: 'The same two steps as LinearRegression. The only change is that y holds classes, not amounts.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-02', title: 'predict gives a class',
    idea: 'For a classifier, model.predict gives one class label for each row.',
    brief: 'The model is made and fitted. Predict X_new and save it in a variable called preds. Return preds.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: LOG + 'def solution(X, y, X_new):\n    model = LogisticRegression()\n    model.fit(X, y)\n    # preds = ...\n    return preds\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, X_new)', out: '[0, 1]' }],
    tests: [
      { call: 'solution(X, y, X_new)', expect: '[0, 1]' },
      { call: 'solution(X, y, X)', expect: '[0, 0, 0, 0, 1, 1, 1, 1]', name: 'the training rows' },
      { call: 'solution(X, y_words, X_new)', expect: '["no", "yes"]', name: 'word labels' },
      { call: 'solution(X2_train, y2_train, X2_test)', expect: 'preds2', name: 'other data', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: LOG + 'def solution(X, y, X_new):\n    model = LogisticRegression()\n    model.fit(X, y)\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'Each row gets one of the classes seen in y. Here that is 0 or 1, but labels can be words too.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-03', title: 'predict_proba: how sure',
    idea: 'model.predict_proba(X_new) gives a chance for each class. Each row adds up to 1.',
    brief: 'model is fitted. Get the class chances for X_new. Save them in a variable called probs. Return probs.',
    fn: 'solution', sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # probs = ...\n    return probs\n',
    setup: DATA, tol: 0.01,
    examples: [{ in: 'solution(MODEL, X_new)', out: '[[0.95, 0.05], [0.05, 0.95]]' }],
    tests: [
      { call: 'solution(MODEL, X_new)', expect: '[[0.95, 0.05], [0.05, 0.95]]' },
      { call: 'solution(MODEL, X_new).shape', expect: '(2, 2)', name: 'one column per class' },
      { call: 'solution(MODEL2, X2_test).sum(axis=1)', expect: 'np.ones(50)', name: 'rows add up to 1', hidden: true },
      { call: 'solution(MODEL2, X2_test)', expect: 'MODEL2.predict_proba(X2_test)', name: 'other data', hidden: true, tol: 1e-6 }
    ],
    hint: 'probs = model.predict_proba(X_new)',
    solution: 'def solution(model, X_new):\n    probs = model.predict_proba(X_new)\n    return probs\n',
    walk: 'Column 0 is the chance of class 0 and column 1 the chance of class 1. predict picks the bigger one.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-04', title: 'classes_: the labels it knows',
    idea: 'model.classes_ lists the classes the model learned, in sorted order.',
    brief: 'The model is made and fitted. Get the classes it learned. Save them in a variable called labels. Return labels.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LOG + 'def solution(X, y):\n    model = LogisticRegression()\n    model.fit(X, y)\n    # labels = ...\n    return labels\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '[0, 1]' }],
    tests: [
      { call: 'solution(X, y)', expect: '[0, 1]' },
      { call: 'solution(X, y_words)', expect: '["no", "yes"]', name: 'word labels' },
      { call: 'solution(X3, y3)', expect: '[0, 1, 2]', name: 'three classes', hidden: true },
      { call: 'solution(Xm, ym * 10)', expect: '[0, 10, 20]', name: 'other labels', hidden: true }
    ],
    hint: 'labels = model.classes_',
    solution: LOG + 'def solution(X, y):\n    model = LogisticRegression()\n    model.fit(X, y)\n    labels = model.classes_\n    return labels\n',
    walk: 'classes_ is sorted. Column i of predict_proba is the chance of classes_[i].',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-05', title: 'decision_function: raw scores',
    idea: 'model.decision_function gives a raw score for each row. Above 0 means class 1.',
    brief: 'model is fitted. Get the scores for X_new. Save them in a variable called scores. Return scores.',
    fn: 'solution', sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # scores = ...\n    return scores\n',
    setup: DATA, tol: 0.01,
    examples: [{ in: 'solution(MODEL, X_new)', out: '[-2.93, 2.93]' }],
    tests: [
      { call: 'solution(MODEL, X_new)', expect: '[-2.93, 2.93]' },
      { call: 'solution(MODEL, X_new) > 0', expect: '[False, True]', name: 'the sign gives the class' },
      { call: 'solution(MODEL2, X2_test) > 0', expect: 'preds2 == 1', name: 'other data, sign', hidden: true },
      { call: 'solution(MODEL2, X2_test)', expect: 'MODEL2.decision_function(X2_test)', name: 'other data', hidden: true, tol: 1e-6 }
    ],
    hint: 'scores = model.decision_function(X_new)',
    solution: 'def solution(model, X_new):\n    scores = model.decision_function(X_new)\n    return scores\n',
    walk: 'The score is the line coef_ * x + intercept_. predict_proba squashes it into a chance from 0 to 1.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-06', title: 'accuracy_score',
    idea: 'accuracy_score(y_test, preds) is the share of rows that were guessed right.',
    brief: 'Work out the accuracy of preds against y_test. Save it in a variable called acc. Return acc.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_test, preds):\n    # acc = ...\n    return acc\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '0.8' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '0.8' },
      { call: 'solution(y_test, y_test)', expect: '1.0', name: 'all right' },
      { call: 'solution([1, 0, 1, 1], [1, 1, 1, 1])', expect: '0.75', name: '3 of 4 right' },
      { call: 'solution(y2_test, preds2)', expect: 'accuracy_score(y2_test, preds2)', name: 'other data', hidden: true }
    ],
    hint: 'acc = accuracy_score(y_test, preds)',
    solution: 'from sklearn.metrics import accuracy_score\n\ndef solution(y_test, preds):\n    acc = accuracy_score(y_test, preds)\n    return acc\n',
    walk: '16 of the 20 guesses are right, so the accuracy is 16 / 20 = 0.8.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-07', title: 'model.score gives accuracy',
    idea: 'For a classifier, model.score(X_test, y_test) predicts and gives accuracy in one step.',
    brief: 'model is fitted. Score it on X_test and y_test. Save it in a variable called acc. Return acc.',
    fn: 'solution', sig: 'def solution(model, X_test, y_test)',
    starter: 'def solution(model, X_test, y_test):\n    # acc = ...\n    return acc\n',
    setup: DATA,
    examples: [{ in: 'solution(MODEL, X_test, y_test)', out: '0.8' }],
    tests: [
      { call: 'solution(MODEL, X_test, y_test)', expect: '0.8' },
      { call: 'solution(MODEL, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(MODEL2, X2_test, y2_test)', expect: 'accuracy_score(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution(MODEL2, X2_train, y2_train)', expect: 'accuracy_score(y2_train, MODEL2.predict(X2_train))', name: 'other rows', hidden: true }
    ],
    hint: 'acc = model.score(X_test, y_test)',
    solution: 'def solution(model, X_test, y_test):\n    acc = model.score(X_test, y_test)\n    return acc\n',
    walk: 'score runs predict and then accuracy_score for you. You get the same 0.8 as before.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-08', title: 'confusion_matrix',
    idea: 'confusion_matrix(y_test, preds) counts hits and misses. Rows are true, columns are guesses.',
    brief: 'Make the confusion matrix of y_test and preds. Save it in a variable called cm. Return cm.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_test, preds):\n    # cm = ...\n    return cm\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '[[13, 1], [3, 3]]' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '[[13, 1], [3, 3]]' },
      { call: 'solution([0, 1, 1], [0, 1, 0])', expect: '[[1, 0], [1, 1]]', name: 'three rows' },
      { call: 'solution(y2_test, preds2)', expect: 'confusion_matrix(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution(y_test, preds).sum()', expect: '20', name: 'every row counted once', hidden: true }
    ],
    hint: 'cm = confusion_matrix(y_test, preds)',
    solution: 'from sklearn.metrics import confusion_matrix\n\ndef solution(y_test, preds):\n    cm = confusion_matrix(y_test, preds)\n    return cm\n',
    walk: 'Top row: 13 true 0s guessed 0, 1 guessed 1. Bottom row: 3 true 1s missed, 3 found.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-09', title: 'precision_score',
    idea: 'precision_score: of the rows guessed 1, the share that really are 1.',
    brief: 'Work out the precision of preds against y_test. Save it in a variable called prec. Return prec.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import precision_score\n\ndef solution(y_test, preds):\n    # prec = ...\n    return prec\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '0.75' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '0.75' },
      { call: 'solution(y_test, y_test)', expect: '1.0', name: 'all right' },
      { call: 'solution([1, 0], [1, 1])', expect: '0.5', name: '1 of 2 guesses right' },
      { call: 'solution(y2_test, preds2)', expect: 'precision_score(y2_test, preds2)', name: 'other data, y_test first', hidden: true }
    ],
    hint: 'prec = precision_score(y_test, preds)',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(y_test, preds):\n    prec = precision_score(y_test, preds)\n    return prec\n',
    walk: '4 rows were guessed 1 and 3 of them really are 1. So precision is 3 / 4 = 0.75.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-10', title: 'recall_score',
    idea: 'recall_score: of the rows that really are 1, the share the model found.',
    brief: 'Work out the recall of preds against y_test. Save it in a variable called rec. Return rec.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import recall_score\n\ndef solution(y_test, preds):\n    # rec = ...\n    return rec\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '0.5' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '0.5' },
      { call: 'solution(y_test, y_test)', expect: '1.0', name: 'all found' },
      { call: 'solution([1, 1, 0], [1, 0, 0])', expect: '0.5', name: '1 of 2 found' },
      { call: 'solution(y2_test, preds2)', expect: 'recall_score(y2_test, preds2)', name: 'other data, y_test first', hidden: true }
    ],
    hint: 'rec = recall_score(y_test, preds)',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(y_test, preds):\n    rec = recall_score(y_test, preds)\n    return rec\n',
    walk: '6 rows really are 1 and the model found 3 of them. So recall is 3 / 6 = 0.5.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-11', title: 'f1_score',
    idea: 'f1_score joins precision and recall into one number. It is high only if both are high.',
    brief: 'Work out the F1 score of preds against y_test. Save it in a variable called f1. Return f1.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import f1_score\n\ndef solution(y_test, preds):\n    # f1 = ...\n    return f1\n',
    setup: DATA,
    examples: [{ in: 'solution(y_test, preds)', out: '0.6' }],
    tests: [
      { call: 'solution(y_test, preds)', expect: '0.6' },
      { call: 'solution(y_test, y_test)', expect: '1.0', name: 'all right' },
      { call: 'solution([1, 1, 0, 0], [1, 0, 1, 0])', expect: '0.5', name: 'precision 0.5, recall 0.5' },
      { call: 'solution(y2_test, preds2)', expect: 'f1_score(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution([1, 1], [1, 0])', expect: '2 / 3', name: 'precision 1, recall 0.5', hidden: true }
    ],
    hint: 'f1 = f1_score(y_test, preds)',
    solution: 'from sklearn.metrics import f1_score\n\ndef solution(y_test, preds):\n    f1 = f1_score(y_test, preds)\n    return f1\n',
    walk: 'F1 = 2 * P * R / (P + R) = 2 * 0.75 * 0.5 / 1.25 = 0.6.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-12', title: 'classification_report',
    idea: 'classification_report gives precision, recall and F1 for every class in one table.',
    brief: 'Make the report for y_test and preds. Save it in a variable called report. Return report (a string).',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import classification_report\n\ndef solution(y_test, preds):\n    # report = ...\n    return report\n',
    setup: DATA,
    examples: [{ in: '"recall" in solution(y_test, preds)', out: 'True' }],
    tests: [
      { call: '"recall" in solution(y_test, preds)', expect: 'True' },
      { call: '"precision" in solution(y_test, preds)', expect: 'True', name: 'has precision' },
      { call: 'type(solution(y_test, preds)).__name__', expect: '"str"', name: 'a string', hidden: true },
      { call: 'solution(y2_test, preds2)', expect: 'classification_report(y2_test, preds2)', name: 'other data', hidden: true }
    ],
    hint: 'report = classification_report(y_test, preds)',
    solution: 'from sklearn.metrics import classification_report\n\ndef solution(y_test, preds):\n    report = classification_report(y_test, preds)\n    return report\n',
    walk: 'print(report) to read it. Each row is a class; the columns are precision, recall and f1-score.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-13', title: 'roc_auc_score',
    idea: 'roc_auc_score uses scores, not labels. 1.0 means every 1 scores above every 0.',
    brief: 'scores are made for you. Work out the ROC AUC of scores against y_test. Save it in auc. Return auc.',
    fn: 'solution', sig: 'def solution(model, X_test, y_test)',
    starter: 'from sklearn.metrics import roc_auc_score\n\ndef solution(model, X_test, y_test):\n    scores = model.decision_function(X_test)\n    # auc = ...\n    return auc\n',
    setup: DATA,
    examples: [{ in: 'solution(MODEL, X_test, y_test)', out: '0.75' }],
    tests: [
      { call: 'solution(MODEL, X_test, y_test)', expect: '0.75' },
      { call: 'solution(MODEL, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(MODEL2, X2_test, y2_test)', expect: 'roc_auc_score(y2_test, MODEL2.decision_function(X2_test))', name: 'other data', hidden: true },
      { call: 'solution(MODEL2, X2_train, y2_train)', expect: 'roc_auc_score(y2_train, MODEL2.decision_function(X2_train))', name: 'other rows', hidden: true }
    ],
    hint: 'auc = roc_auc_score(y_test, scores)',
    solution: 'from sklearn.metrics import roc_auc_score\n\ndef solution(model, X_test, y_test):\n    scores = model.decision_function(X_test)\n    auc = roc_auc_score(y_test, scores)\n    return auc\n',
    walk: 'AUC is the chance that a random 1 gets a higher score than a random 0. Put y_test first.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-14', title: 'C: how free the model is',
    idea: 'C sets how free the model is. A small C keeps the weights small. The default is 1.0.',
    brief: 'Make a LogisticRegression with C=0.1. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LOG + 'def solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'LogisticRegression(C=0.1)' }],
    tests: [
      { call: 'solution(X, y)', expect: 'LogisticRegression(C=0.1)' },
      { call: 'solution(X, y).coef_', expect: '[[0.41]]', name: 'a smaller weight', tol: 0.01 },
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1]', name: 'still right', hidden: true },
      { call: 'solution(X2, y2).coef_', expect: 'LogisticRegression(C=0.1).fit(X2, y2).coef_', name: 'other data', hidden: true }
    ],
    hint: 'model = LogisticRegression(C=0.1)',
    solution: LOG + 'def solution(X, y):\n    model = LogisticRegression(C=0.1)\n    model.fit(X, y)\n    return model\n',
    walk: 'With C=0.1 the weight drops from about 1.17 to 0.41. A smaller C means a stronger pull to 0.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-15', title: 'max_iter: more steps for fit',
    idea: 'max_iter is how many steps fit may take. The default is 100. Raise it if fit warns.',
    brief: 'Make a LogisticRegression with max_iter=1000. Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LOG + 'def solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'LogisticRegression(max_iter=1000)' }],
    tests: [
      { call: 'solution(X, y)', expect: 'LogisticRegression(max_iter=1000)' },
      { call: 'solution(X, y).max_iter', expect: '1000', name: 'the setting' },
      { call: 'solution(X2, y2).coef_', expect: 'LogisticRegression(max_iter=1000).fit(X2, y2).coef_', name: 'other data', hidden: true },
      { call: 'solution(X3, y3).predict(X3)', expect: 'P3', name: 'three classes', hidden: true }
    ],
    hint: 'model = LogisticRegression(max_iter=1000)',
    solution: LOG + 'def solution(X, y):\n    model = LogisticRegression(max_iter=1000)\n    model.fit(X, y)\n    return model\n',
    walk: 'If fit stops early you get a ConvergenceWarning. More steps let it finish. A finished fit does not change.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-16', title: 'class_weight="balanced"',
    idea: 'class_weight="balanced" makes a rare class count more, so the model does not ignore it.',
    brief: 'Make a LogisticRegression with class_weight="balanced". Save it in a variable called model. The fit is done.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: LOG + 'def solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: 'LogisticRegression(class_weight="balanced")' }],
    tests: [
      { call: 'solution(X, y)', expect: 'LogisticRegression(class_weight="balanced")' },
      { call: 'solution(X, y).class_weight', expect: '"balanced"', name: 'the setting' },
      { call: 'recall_score(yi_test, solution(Xi_train, yi_train).predict(Xi_test))', expect: 'recall_score(yi_test, LogisticRegression(class_weight="balanced").fit(Xi_train, yi_train).predict(Xi_test))', name: 'few 1s: recall', hidden: true },
      { call: 'recall_score(yi_test, solution(Xi_train, yi_train).predict(Xi_test)) > recall_score(yi_test, LogisticRegression().fit(Xi_train, yi_train).predict(Xi_test))', expect: 'True', name: 'finds more of the rare 1s', hidden: true }
    ],
    hint: 'model = LogisticRegression(class_weight="balanced")',
    solution: LOG + 'def solution(X, y):\n    model = LogisticRegression(class_weight="balanced")\n    model.fit(X, y)\n    return model\n',
    walk: 'When only 1 row in 10 is a 1, a plain fit misses most of them. Balanced weights raise recall.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-17', title: 'Three classes, same code',
    idea: 'LogisticRegression works with 3 or more classes. predict_proba gets one column per class.',
    brief: 'y has classes 0, 1 and 2. The model is fitted. Get the class chances for X_new. Save them in probs.',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: LOG + 'def solution(X, y, X_new):\n    model = LogisticRegression()\n    model.fit(X, y)\n    # probs = ...\n    return probs\n',
    setup: DATA, tol: 0.01,
    examples: [{ in: 'solution(Xm, ym, Xm_new).shape', out: '(3, 3)' }],
    tests: [
      { call: 'solution(Xm, ym, Xm_new).shape', expect: '(3, 3)' },
      { call: 'solution(Xm, ym, Xm_new)[1]', expect: '[0.07, 0.86, 0.07]', name: 'the middle row' },
      { call: 'solution(Xm, ym, Xm_new).argmax(axis=1)', expect: '[0, 1, 2]', name: 'most likely class', hidden: true },
      { call: 'solution(X3, y3, X3[:5])', expect: 'LogisticRegression().fit(X3, y3).predict_proba(X3[:5])', name: 'other data', hidden: true, tol: 1e-6 }
    ],
    hint: 'probs = model.predict_proba(X_new)',
    solution: LOG + 'def solution(X, y, X_new):\n    model = LogisticRegression()\n    model.fit(X, y)\n    probs = model.predict_proba(X_new)\n    return probs\n',
    walk: 'Nothing changes in the code. There is one column for each class in classes_, so 3 here.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-18', title: 'average="macro"',
    idea: 'With 3 classes, precision_score needs average="macro": the plain mean over the classes.',
    brief: 'Work out the macro precision of preds against y_test. Save it in a variable called prec. Return prec.',
    fn: 'solution', sig: 'def solution(y_test, preds)',
    starter: 'from sklearn.metrics import precision_score\n\ndef solution(y_test, preds):\n    # prec = ...\n    return prec\n',
    setup: DATA,
    examples: [{ in: 'solution(ym_test, preds_m)', out: '0.75' }],
    tests: [
      { call: 'solution(ym_test, preds_m)', expect: '0.75' },
      { call: 'solution(ym_test, ym_test)', expect: '1.0', name: 'all right' },
      { call: 'solution([0, 1, 2, 2], [0, 1, 1, 2])', expect: '2.5 / 3', name: 'precisions 1, 0.5, 1', hidden: true },
      { call: 'solution(y3, P3)', expect: 'precision_score(y3, P3, average="macro")', name: 'other data', hidden: true }
    ],
    hint: 'prec = precision_score(y_test, preds, average="macro")',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(y_test, preds):\n    prec = precision_score(y_test, preds, average="macro")\n    return prec\n',
    walk: 'Precision is 1.0, 0.5 and 0.75 for the three classes. Their mean is 0.75.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-19', title: 'log_loss',
    idea: 'log_loss scores the chances from predict_proba. Lower is better. Sure and wrong costs a lot.',
    brief: 'probs are made for you. Work out the log loss of probs against y_test. Save it in loss. Return loss.',
    fn: 'solution', sig: 'def solution(model, X_test, y_test)',
    starter: 'from sklearn.metrics import log_loss\n\ndef solution(model, X_test, y_test):\n    probs = model.predict_proba(X_test)\n    # loss = ...\n    return loss\n',
    setup: DATA, tol: 0.01,
    examples: [{ in: 'solution(MODEL, X_test, y_test)', out: '0.54' }],
    tests: [
      { call: 'solution(MODEL, X_test, y_test)', expect: '0.54' },
      { call: 'solution(MODEL, X, y)', expect: '0.17', name: 'the training rows' },
      { call: 'solution(MODEL2, X2_test, y2_test)', expect: 'log_loss(y2_test, MODEL2.predict_proba(X2_test))', name: 'other data', hidden: true, tol: 1e-6 },
      { call: 'solution(MODEL2, X2_train, y2_train)', expect: 'log_loss(y2_train, MODEL2.predict_proba(X2_train))', name: 'other rows', hidden: true, tol: 1e-6 }
    ],
    hint: 'loss = log_loss(y_test, probs)',
    solution: 'from sklearn.metrics import log_loss\n\ndef solution(model, X_test, y_test):\n    probs = model.predict_proba(X_test)\n    loss = log_loss(y_test, probs)\n    return loss\n',
    walk: 'Each row costs -log of the chance given to its true class. log_loss is the mean cost.',
    complexity: 'n/a' },

  { topic: 'logreg', id: 'logreg-20', title: 'Capstone: F1 on the test rows',
    idea: 'Put it together: make, fit on the train rows, predict the test rows, then score.',
    brief: 'Fit a LogisticRegression on X_train, y_train. Predict X_test. Save the F1 against y_test in f1. Return f1.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    # make and fit a LogisticRegression\n    # predict X_test\n    # f1 = ...\n    return f1\n',
    setup: DATA,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.6' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.6' },
      { call: 'solution(X, y, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(X2_train, y2_train, X2_test, y2_test)', expect: 'f1_score(y2_test, preds2)', name: 'other data', hidden: true },
      { call: 'solution(Xi_train, yi_train, Xi_test, yi_test)', expect: 'f1_score(yi_test, LogisticRegression().fit(Xi_train, yi_train).predict(Xi_test))', name: 'few 1s', hidden: true }
    ],
    hint: 'f1 = f1_score(y_test, preds)',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import f1_score\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression()\n    model.fit(X_train, y_train)\n    preds = model.predict(X_test)\n    f1 = f1_score(y_test, preds)\n    return f1\n',
    walk: 'Fit on the train rows only, then judge on the test rows. F1 is 0.6: precision 0.75, recall 0.5.',
    complexity: 'n/a',
    capstone: true },

  { topic: 'logreg', id: 'logreg-21', title: 'Capstone: ROC AUC on the test rows',
    idea: 'Same flow, but score with decision_function and roc_auc_score instead of labels.',
    brief: 'Fit a LogisticRegression on the train rows. Get decision_function scores for X_test. Save the ROC AUC in auc.',
    fn: 'solution', sig: 'def solution(X_train, y_train, X_test, y_test)',
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    # make and fit a LogisticRegression\n    # scores = ...\n    # auc = ...\n    return auc\n',
    setup: DATA,
    examples: [{ in: 'solution(X_train, y_train, X_test, y_test)', out: '0.75' }],
    tests: [
      { call: 'solution(X_train, y_train, X_test, y_test)', expect: '0.75' },
      { call: 'solution(X, y, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(X2_train, y2_train, X2_test, y2_test)', expect: 'roc_auc_score(y2_test, MODEL2.decision_function(X2_test))', name: 'other data', hidden: true },
      { call: 'solution(Xi_train, yi_train, Xi_test, yi_test)', expect: 'roc_auc_score(yi_test, LogisticRegression().fit(Xi_train, yi_train).decision_function(Xi_test))', name: 'few 1s', hidden: true }
    ],
    hint: 'auc = roc_auc_score(y_test, scores)',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' +
      'def solution(X_train, y_train, X_test, y_test):\n    model = LogisticRegression()\n    model.fit(X_train, y_train)\n    scores = model.decision_function(X_test)\n    auc = roc_auc_score(y_test, scores)\n    return auc\n',
    walk: 'AUC ranks the test rows by score. 0.75 means a random 1 beats a random 0 three times in four.',
    complexity: 'n/a',
    capstone: true }

  );
})();
