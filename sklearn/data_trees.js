(function () {
  window.LESSONS = window.LESSONS || [];

  /* Shared data for the whole topic. Every lesson's setup starts with this so the numbers in the
     briefs, examples and tests all refer to the same arrays.
     X, y        : 300 rows, 6 features, 3 informative (classification)
     Xtr/Xte ... : a 75/25 split of X, y with random_state=0
     X2, y2      : 200 rows, 5 features, random_state=1 (a second classification set for hidden tests)
     X3, y3      : 200 rows, 5 features, random_state=2
     X6, y6      : 200 rows, 5 features, random_state=6
     Xs, ys      : 4 tiny hand-made rows
     Xr, yr      : 300 rows, 4 features (regression); Xr2, yr2: 200 rows, 3 features           */
  var DATA = [
    'import numpy as np',
    'from sklearn.datasets import make_classification, make_regression',
    'from sklearn.model_selection import train_test_split',
    'X, y = make_classification(n_samples=300, n_features=6, n_informative=3, random_state=0)',
    'Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0)',
    'X2, y2 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=1)',
    'X2tr, X2te, y2tr, y2te = train_test_split(X2, y2, test_size=0.25, random_state=0)',
    'X3, y3 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=2)',
    'X3tr, X3te, y3tr, y3te = train_test_split(X3, y3, test_size=0.25, random_state=0)',
    'X6, y6 = make_classification(n_samples=200, n_features=5, n_informative=3, random_state=6)',
    'X6tr, X6te, y6tr, y6te = train_test_split(X6, y6, test_size=0.25, random_state=0)',
    'Xs = np.array([[0.0], [1.0], [2.0], [3.0]])',
    'ys = np.array([0, 0, 1, 1])',
    'Xr, yr = make_regression(n_samples=300, n_features=4, noise=10, random_state=0)',
    'Xrtr, Xrte, yrtr, yrte = train_test_split(Xr, yr, test_size=0.25, random_state=0)',
    'Xr2, yr2 = make_regression(n_samples=200, n_features=3, noise=5, random_state=1)',
    'Xr2tr, Xr2te, yr2tr, yr2te = train_test_split(Xr2, yr2, test_size=0.25, random_state=0)'
  ].join('\n');

  window.LESSONS.push(

  /* ------------------------------------------------------------------ 01 */
  { topic: 'trees', id: 'trees-01', title: 'Fit a decision tree',
    idea: 'A decision tree learns a chain of yes/no questions about the features. DecisionTreeClassifier(random_state=0) is a model like any other: .fit(X, y), then .predict(X_new). random_state fixes how ties between equally good splits are broken, so the tree is the same every run.',
    brief: 'Fit a DecisionTreeClassifier with random_state=0 on X and y. Return the predicted classes for X_new as a NumPy array of shape (len(X_new),).',
    fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, X[:5])', out: 'np.array([1, 0, 0, 0, 1])' }],
    tests: [
      { call: 'solution(X, y, X[:5])', expect: 'np.array([1, 0, 0, 0, 1])' },
      { call: 'solution(X, y, X[:5]).shape', expect: '(5,)', name: 'shape' },
      { call: 'solution(Xs, ys, np.array([[0.5], [2.5]]))', expect: 'np.array([0, 1])', name: 'tiny data' },
      { call: 'solution(X, y, X)', expect: 'y', name: 'a full tree memorises its training rows', hidden: true },
      { call: 'solution(X2, y2, X2[:5])', expect: 'np.array([0, 0, 1, 1, 0])', name: 'second data set', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(random_state=0); model.fit(X, y); return model.predict(X_new).',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_new):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return model.predict(X_new)\n',
    walk: 'The tree picks the feature and threshold that best separates the classes, then repeats inside each half until every leaf is pure. predict walks each new row down the questions to a leaf and returns that leaf\'s class. Without limits a tree grows until it gets every training row right, which is why predicting X gives back y exactly.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 02 */
  { topic: 'trees', id: 'trees-02', title: 'How big did the tree grow?',
    idea: 'A fitted tree can describe itself: .get_depth() is the number of questions on the longest path, .get_n_leaves() is how many end boxes (leaves) it has.',
    brief: 'Fit a DecisionTreeClassifier(random_state=0) on X and y. Return a tuple of two ints: (depth, number of leaves).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # fit, then ask the tree about itself\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '(10, 35)' }],
    tests: [
      { call: 'solution(X, y)', expect: '(10, 35)' },
      { call: 'solution(Xs, ys)', expect: '(1, 2)', name: 'one split is enough' },
      { call: 'solution(Xs, np.zeros(4, dtype=int))', expect: '(0, 1)', name: 'one class: no split at all' },
      { call: 'solution(Xtr, ytr)', expect: '(11, 23)', name: 'training part only', hidden: true },
      { call: 'solution(X2, y2)', expect: '(6, 19)', name: 'second data set', hidden: true }
    ],
    hint: 'After fit, return (int(model.get_depth()), int(model.get_n_leaves())).',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return (int(model.get_depth()), int(model.get_n_leaves()))\n',
    walk: 'Depth counts levels of questions; leaves count the final answers. Four points that split cleanly at one threshold give depth 1 and 2 leaves. If every row has the same class there is nothing to split: depth 0, one leaf. A tree with 35 leaves on 300 rows is already carving the data into very small groups.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 03 */
  { topic: 'trees', id: 'trees-03', title: 'max_depth stops the tree early',
    idea: 'max_depth=k tells the tree to stop asking questions after k levels. The tree can be shallower than k if it runs out of impure leaves first, but never deeper.',
    brief: 'Fit a DecisionTreeClassifier with max_depth=k and random_state=0 on X and y. Return the depth of the fitted tree as an int.',
    fn: 'solution', sig: 'def solution(X, y, k)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    # DecisionTreeClassifier(max_depth=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y, 2)', out: '2' }],
    tests: [
      { call: 'solution(X, y, 2)', expect: '2' },
      { call: 'solution(X, y, 1)', expect: '1', name: 'a stump' },
      { call: 'solution(X, y, 50)', expect: '10', name: 'limit above the natural depth changes nothing' },
      { call: 'solution(Xs, ys, 3)', expect: '1', name: 'tiny data stops at 1', hidden: true },
      { call: 'solution(X2, y2, 2)', expect: '2', name: 'second data set', hidden: true }
    ],
    hint: 'Pass max_depth=k to the constructor, fit, then return int(model.get_depth()).',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    model = DecisionTreeClassifier(max_depth=k, random_state=0)\n    model.fit(X, y)\n    return int(model.get_depth())\n',
    walk: 'max_depth is a ceiling. With k=2 the tree stops at two levels (at most 4 leaves). With k=50 the tree still stops at 10, because by then all leaves are pure and there is nothing left to split. A depth-1 tree is called a stump.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 04 */
  { topic: 'trees', id: 'trees-04', title: 'Overfitting: train vs test accuracy',
    idea: 'An unlimited tree scores 1.0 on the rows it was trained on but much less on new rows. Comparing .score on the training set with .score on a held-out test set is how you see overfitting.',
    brief: 'Fit a DecisionTreeClassifier(random_state=0) on X and y. Return a list of two floats rounded to 2 places: [training accuracy, test accuracy], where the test accuracy is measured on X_test and y_test.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    # model.score(X, y) gives accuracy\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '[1.0, 0.88]' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '[1.0, 0.88]' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '[1.0, 1.0]', name: 'testing on the training rows hides the problem' },
      { call: 'len(solution(Xtr, ytr, Xte, yte))', expect: '2', name: 'two numbers' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '[1.0, 1.0]', name: 'tiny data', hidden: true },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '[1.0, 0.92]', name: 'second data set', hidden: true }
    ],
    hint: 'Fit on X, y; then return [round(model.score(X, y), 2), round(model.score(X_test, y_test), 2)].',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return [round(model.score(X, y), 2), round(model.score(X_test, y_test), 2)]\n',
    walk: 'The tree keeps splitting until it has memorised the training rows, so training accuracy is a perfect 1.0. On rows it has never seen it only gets 0.88. That gap is overfitting. Always judge a model on data it did not train on.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 05 */
  { topic: 'trees', id: 'trees-05', title: 'min_samples_leaf makes bigger leaves',
    idea: 'min_samples_leaf=k forbids any leaf with fewer than k training rows. Bigger k means fewer, larger leaves and a simpler tree. It is another way, next to max_depth, to stop a tree from memorising.',
    brief: 'Fit a DecisionTreeClassifier with min_samples_leaf=k and random_state=0 on X and y. Return the number of leaves as an int.',
    fn: 'solution', sig: 'def solution(X, y, k)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    # DecisionTreeClassifier(min_samples_leaf=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, 1)', out: '23' }, { in: 'solution(Xtr, ytr, 10)', out: '14' }],
    tests: [
      { call: 'solution(Xtr, ytr, 1)', expect: '23', name: 'k=1 is the default: the full tree' },
      { call: 'solution(Xtr, ytr, 10)', expect: '14' },
      { call: 'solution(Xtr, ytr, 20)', expect: '8' },
      { call: 'solution(Xtr, ytr, 100)', expect: '2', name: 'huge k: only one split fits' },
      { call: 'solution(X2tr, y2tr, 5)', expect: '10', name: 'second data set', hidden: true },
      { call: 'solution(X2tr, y2tr, 100)', expect: '1', name: 'k bigger than half the rows: no split possible', hidden: true }
    ],
    hint: 'Pass min_samples_leaf=k, fit, then return int(model.get_n_leaves()).',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, k):\n    model = DecisionTreeClassifier(min_samples_leaf=k, random_state=0)\n    model.fit(X, y)\n    return int(model.get_n_leaves())\n',
    walk: 'A split is only allowed if both halves keep at least k rows. With k=1 nothing is forbidden and the tree has 23 leaves. With k=20 only 8 leaves survive. With k=100 on the 225 training rows only one split fits (two leaves of at least 100 rows each), so there are 2 leaves; on the 150 training rows of the second set even the first split is impossible and the tree is a single leaf.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 06 */
  { topic: 'trees', id: 'trees-06', title: 'feature_importances_',
    idea: 'After fit, .feature_importances_ is an array with one number per feature column. They sum to 1; a bigger number means the tree used that feature more. np.argmax gives the index of the most important feature.',
    brief: 'Fit a DecisionTreeClassifier(random_state=0) on X and y. Return a tuple: (feature_importances_ rounded to 2 places as a NumPy array, the index of the most important feature as an int).',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # model.feature_importances_ has one value per column\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '(np.array([0.16, 0.28, 0.05, 0.15, 0.03, 0.32]), 5)' }],
    tests: [
      { call: 'solution(X, y)', expect: '(np.array([0.16, 0.28, 0.05, 0.15, 0.03, 0.32]), 5)' },
      { call: 'solution(X, y)[0].shape', expect: '(6,)', name: 'one value per feature' },
      { call: 'round(float(solution(X, y)[0].sum()), 1)', expect: '1.0', name: 'importances sum to 1' },
      { call: 'solution(Xs, ys)', expect: '(np.array([1.0]), 0)', name: 'a single feature gets everything' },
      { call: 'solution(X2, y2)', expect: '(np.array([0.73, 0.04, 0.04, 0.17, 0.01]), 0)', name: 'second data set', hidden: true }
    ],
    hint: 'imp = model.feature_importances_; return (imp.round(2), int(np.argmax(imp))).',
    solution: 'import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    imp = model.feature_importances_\n    return (imp.round(2), int(np.argmax(imp)))\n',
    walk: 'Each split makes the leaves purer; the importance of a feature is the share of that total purity gain earned by splits on it. Here column 5 earns 32 percent and is the top feature. With one feature it gets all of the credit, so its importance is 1.0. Importances are relative, not a measure of accuracy.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 07 */
  { topic: 'trees', id: 'trees-07', title: 'criterion: gini or entropy',
    idea: 'criterion chooses how a tree measures impurity when it picks a split. The default is \'gini\'; the other choice is \'entropy\'. They usually give similar trees, but not always the same.',
    brief: 'Fit two DecisionTreeClassifier models on X and y, both with random_state=0: one with criterion=\'gini\' and one with criterion=\'entropy\'. Return a list of their test accuracies on X_test and y_test, in that order, each rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    # DecisionTreeClassifier(criterion=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '[0.88, 0.88]' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '[0.88, 0.88]', name: 'often they tie' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '[0.92, 0.86]', name: 'sometimes they differ' },
      { call: 'len(solution(Xtr, ytr, Xte, yte))', expect: '2', name: 'two numbers' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '[1.0, 1.0]', name: 'tiny data', hidden: true },
      { call: 'solution(X3tr, y3tr, X3te, y3te)', expect: '[0.9, 0.84]', name: 'third data set', hidden: true }
    ],
    hint: 'Loop over [\'gini\', \'entropy\'], fit a tree with criterion=c, and collect round(model.score(X_test, y_test), 2).',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y, X_test, y_test):\n    out = []\n    for c in ["gini", "entropy"]:\n        model = DecisionTreeClassifier(criterion=c, random_state=0)\n        model.fit(X, y)\n        out.append(round(model.score(X_test, y_test), 2))\n    return out\n',
    walk: 'Gini impurity and entropy are two formulas for how mixed a group of labels is. The tree picks the split that lowers the chosen measure the most. On the first split they agree; on the second data set the choice of split differs somewhere and the trees end up with different accuracy. There is no universal winner, so gini stays the default because it is a little faster.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 08 */
  { topic: 'trees', id: 'trees-08', title: 'DecisionTreeRegressor and MSE',
    idea: 'DecisionTreeRegressor is the same tree for a numeric target: each leaf predicts the mean of its training rows. Judge it with mean_squared_error(y_true, y_pred) from sklearn.metrics.',
    brief: 'Fit a DecisionTreeRegressor(random_state=0) on X and y. Return the mean squared error of its predictions on X_test against y_test, as a float rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeRegressor\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X, y, X_test, y_test):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xrtr, yrtr, Xrte, yrte) < 1000', out: 'True' }],
    tests: [
      { call: 'solution(Xrtr, yrtr, Xrte, yrte)', expect: '895.01', tol: 15, name: 'test MSE (small platform differences allowed)' },
      { call: 'solution(Xrtr, yrtr, Xrtr, yrtr)', expect: '0.0', name: 'on the training rows the error is zero' },
      { call: 'type(solution(Xrtr, yrtr, Xrte, yrte)).__name__', expect: '"float"', name: 'a plain float' },
      { call: 'solution(Xs, np.array([1.0, 1.0, 5.0, 5.0]), np.array([[2.5]]), np.array([4.0]))', expect: '1.0', name: 'tiny data: leaf mean 5 vs truth 4', hidden: true },
      { call: 'solution(Xr2tr, yr2tr, Xr2te, yr2te)', expect: '750.82', tol: 15, name: 'second regression set', hidden: true }
    ],
    hint: 'pred = model.predict(X_test); return round(float(mean_squared_error(y_test, pred)), 2).',
    solution: 'from sklearn.tree import DecisionTreeRegressor\nfrom sklearn.metrics import mean_squared_error\n\ndef solution(X, y, X_test, y_test):\n    model = DecisionTreeRegressor(random_state=0)\n    model.fit(X, y)\n    pred = model.predict(X_test)\n    return round(float(mean_squared_error(y_test, pred)), 2)\n',
    walk: 'A regression tree splits so that the targets inside each leaf are as close together as possible, and predicts the leaf mean. A full tree puts every training row in its own leaf, so the training error is 0.0, but on new rows the squared error is large: a single tree is a noisy, step-shaped predictor. Wrap the metric in float() so you return a plain Python number.',
    complexity: 'O(n log n * features)' },

  /* ------------------------------------------------------------------ 09 */
  { topic: 'trees', id: 'trees-09', title: 'RandomForestClassifier',
    idea: 'A random forest fits many trees, each on a random sample of the rows and a random subset of the features, and lets them vote. RandomForestClassifier(n_estimators=100, random_state=0) builds 100 such trees. Averaging many overfit trees gives a better model than one tree.',
    brief: 'Fit a RandomForestClassifier with n_estimators=100 and random_state=0 on X and y. Return its accuracy on X_test and y_test as a float rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    # your code here\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '0.91' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '0.91', name: 'better than the single tree (0.88)' },
      { call: 'solution(Xtr, ytr, Xtr, ytr)', expect: '1.0', name: 'still perfect on training rows' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '1.0', name: 'tiny data' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '0.96', name: 'second data set', hidden: true }
    ],
    hint: 'Same shape as every model: make it, fit it, return round(model.score(X_test, y_test), 2).',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'Each tree sees a bootstrap sample (rows drawn with replacement) and only a random subset of features at each split, so the trees differ. Their errors are partly independent, and a majority vote cancels much of the noise. That is why the forest beats the single tree on the test rows while still scoring 1.0 on the training rows.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 10 */
  { topic: 'trees', id: 'trees-10', title: 'n_estimators: how many trees?',
    idea: 'n_estimators is the number of trees in the forest. One tree is just a noisy decision tree; more trees means a steadier vote. The gain flattens out after a few hundred, so 100 is a common default.',
    brief: 'Fit two RandomForestClassifier models on X and y, both with random_state=0: one with n_estimators=1 and one with n_estimators=100. Return a list of their test accuracies on X_test and y_test, in that order, each rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    # RandomForestClassifier(n_estimators=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '[0.84, 0.91]' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '[0.84, 0.91]' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '[1.0, 1.0]', name: 'tiny data' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '[0.9, 0.96]', name: 'second data set', hidden: true },
      { call: 'solution(X6tr, y6tr, X6te, y6te)', expect: '[0.92, 0.98]', name: 'fourth data set', hidden: true }
    ],
    hint: 'Loop over [1, 100], fit RandomForestClassifier(n_estimators=n, random_state=0), collect the rounded score.',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    out = []\n    for n in [1, 100]:\n        model = RandomForestClassifier(n_estimators=n, random_state=0)\n        model.fit(X, y)\n        out.append(round(model.score(X_test, y_test), 2))\n    return out\n',
    walk: 'With one tree the forest is a single tree trained on a bootstrap sample, so it is as shaky as lesson 04. With 100 trees the vote averages out the mistakes of any one tree. More trees never hurt accuracy, they only cost time, which is why the knob is usually set once to 100 or a few hundred and left alone.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 11 */
  { topic: 'trees', id: 'trees-11', title: 'Forest feature importances',
    idea: 'A forest also has .feature_importances_: the average of the importances of its trees. Because it averages over 100 trees it is more stable than a single tree\'s ranking.',
    brief: 'Fit a RandomForestClassifier(n_estimators=100, random_state=0) on X and y. Return the index of the most important feature as an int.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # np.argmax(model.feature_importances_)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(X, y)', out: '5' }],
    tests: [
      { call: 'solution(X, y)', expect: '5' },
      { call: 'solution(Xs, ys)', expect: '0', name: 'a single feature' },
      { call: 'solution(X2, y2)', expect: '0', name: 'second data set', hidden: true },
      { call: 'solution(X3, y3)', expect: '3', name: 'third data set', hidden: true }
    ],
    hint: 'Fit the forest, then return int(np.argmax(model.feature_importances_)).',
    solution: 'import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return int(np.argmax(model.feature_importances_))\n',
    walk: 'Every tree in the forest computes its own importances; the forest reports their mean. Column 5 still wins, as it did for the single tree, but the other columns are now ranked more evenly because different trees got to use different features. Wrap np.argmax in int() to return a Python int rather than a numpy integer.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 12 */
  { topic: 'trees', id: 'trees-12', title: 'oob_score: a free test set',
    idea: 'Each tree in a forest skips about a third of the rows (the out-of-bag rows). With oob_score=True the forest scores every row using only the trees that did not see it, and stores the result in .oob_score_. It is an honest accuracy estimate without a separate test split.',
    brief: 'Fit a RandomForestClassifier with n_estimators=100, oob_score=True and random_state=0 on X and y. Return .oob_score_ as a float rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # RandomForestClassifier(n_estimators=100, oob_score=True, random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr)', out: '0.88' }],
    tests: [
      { call: 'solution(Xtr, ytr)', expect: '0.88', name: 'close to the real test accuracy 0.91' },
      { call: 'solution(X, y)', expect: '0.9', name: 'all 300 rows' },
      { call: 'solution(X2tr, y2tr)', expect: '0.87', name: 'second data set', hidden: true },
      { call: 'solution(X3, y3)', expect: '0.92', name: 'third data set', hidden: true }
    ],
    hint: 'Add oob_score=True to the constructor; after fit the number is model.oob_score_.',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(n_estimators=100, oob_score=True, random_state=0)\n    model.fit(X, y)\n    return round(float(model.oob_score_), 2)\n',
    walk: 'A bootstrap sample of n rows leaves out roughly 37 percent of them. For each row, the forest asks only the trees that never saw it, so the prediction is a real out-of-sample guess. The resulting 0.88 is far below the training accuracy of 1.0 and close to the true test accuracy, which is exactly what you want from a validation number.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 13 */
  { topic: 'trees', id: 'trees-13', title: 'RandomForestRegressor and R squared',
    idea: 'RandomForestRegressor averages the numeric predictions of many regression trees. Its .score(X, y) returns R squared: 1.0 is perfect, 0.0 is no better than predicting the mean.',
    brief: 'Fit a RandomForestRegressor with n_estimators=100 and random_state=0 on X and y. Return its R squared on X_test and y_test as a float rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y, X_test, y_test):\n    # .score on a regressor is R squared\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xrtr, yrtr, Xrte, yrte)', out: '0.89' }],
    tests: [
      { call: 'solution(Xrtr, yrtr, Xrte, yrte)', expect: '0.89', name: 'the single tree only reached 0.74' },
      { call: 'solution(Xrtr, yrtr, Xrtr, yrtr)', expect: '0.99', name: 'near perfect on training rows' },
      { call: 'solution(Xrtr, yrtr, Xrte, yrte) <= 1.0', expect: 'True', name: 'R squared never exceeds 1' },
      { call: 'solution(Xr2tr, yr2tr, Xr2te, yr2te)', expect: '0.9', name: 'second regression set', hidden: true }
    ],
    hint: 'Same pattern as the classifier: fit, then round(model.score(X_test, y_test), 2).',
    solution: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y, X_test, y_test):\n    model = RandomForestRegressor(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'Averaging 100 step-shaped tree predictions gives a much smoother curve, so the forest explains 89 percent of the variance in the test targets where one tree managed 74. Note that score means accuracy for classifiers and R squared for regressors; it is always the default metric for that kind of model.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 14 */
  { topic: 'trees', id: 'trees-14', title: 'GradientBoostingClassifier',
    idea: 'Boosting builds small trees one after another, each one correcting the mistakes of the ones before. GradientBoostingClassifier has two main knobs: n_estimators (how many trees) and learning_rate (how big a step each tree takes). Small steps need more trees.',
    brief: 'Fit a GradientBoostingClassifier with learning_rate=lr, n_estimators=n and random_state=0 on X and y. Return its accuracy on X_test and y_test as a float rounded to 2 places.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test, lr, n)',
    starter: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, lr, n):\n    # GradientBoostingClassifier(learning_rate=..., n_estimators=..., random_state=0)\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte, 0.1, 100)', out: '0.93' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte, 0.1, 100)', expect: '0.93', name: 'the defaults' },
      { call: 'solution(Xtr, ytr, Xte, yte, 0.01, 100)', expect: '0.84', name: 'tiny steps, too few trees: underfits' },
      { call: 'solution(Xtr, ytr, Xte, yte, 0.1, 10)', expect: '0.84', name: 'normal steps but only 10 trees: underfits' },
      { call: 'solution(Xs, ys, Xs, ys, 0.1, 10)', expect: '1.0', name: 'tiny data' },
      { call: 'solution(X2tr, y2tr, X2te, y2te, 0.05, 50)', expect: '0.92', name: 'second data set', hidden: true }
    ],
    hint: 'Pass learning_rate=lr and n_estimators=n to the constructor; the rest is fit and score.',
    solution: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test, lr, n):\n    model = GradientBoostingClassifier(learning_rate=lr, n_estimators=n, random_state=0)\n    model.fit(X, y)\n    return round(model.score(X_test, y_test), 2)\n',
    walk: 'A forest grows deep trees in parallel and averages them; boosting grows shallow trees (depth 3 by default) in sequence, each fitted to what is still wrong. learning_rate scales each tree\'s contribution: 0.01 with only 100 trees has not moved far enough yet, and 10 trees at 0.1 has the same problem. The two knobs trade off, so you tune them together.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 15 */
  { topic: 'trees', id: 'trees-15', title: 'Tree vs forest vs boosting',
    idea: 'All three models share the same fit and score interface, so you can put them in a dict and loop. The best model is the one with the highest test accuracy; max over the dict with key=scores.get picks it.',
    brief: 'Fit three models on X and y, each with random_state=0: DecisionTreeClassifier, RandomForestClassifier(n_estimators=50) and GradientBoostingClassifier(n_estimators=50). (50 trees keeps the lesson quick.) Score each on X_test and y_test. Return the name of the best one as a string: \'tree\', \'forest\' or \'boosting\'. If two tie, return the one that comes first in that order.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test):\n    # a dict of name -> model, then loop\n    pass\n',
    setup: DATA,
    examples: [{ in: 'solution(Xtr, ytr, Xte, yte)', out: '"boosting"' }],
    tests: [
      { call: 'solution(Xtr, ytr, Xte, yte)', expect: '"boosting"', name: '0.88 vs 0.88 vs 0.91' },
      { call: 'solution(X2tr, y2tr, X2te, y2te)', expect: '"forest"', name: 'the forest wins here' },
      { call: 'solution(X3tr, y3tr, X3te, y3te)', expect: '"tree"', name: 'sometimes the plain tree wins' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '"tree"', name: 'all tie at 1.0: first in order wins' },
      { call: 'solution(X6tr, y6tr, X6te, y6te)', expect: '"forest"', name: 'forest and boosting tie: forest comes first', hidden: true }
    ],
    hint: 'scores = {name: m.fit(X, y).score(X_test, y_test) for name, m in models.items()}; max(scores, key=scores.get) returns the first key with the top value.',
    solution: 'from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\n\ndef solution(X, y, X_test, y_test):\n    models = {\n        "tree": DecisionTreeClassifier(random_state=0),\n        "forest": RandomForestClassifier(n_estimators=50, random_state=0),\n        "boosting": GradientBoostingClassifier(n_estimators=50, random_state=0),\n    }\n    scores = {}\n    for name, model in models.items():\n        model.fit(X, y)\n        scores[name] = model.score(X_test, y_test)\n    return max(scores, key=scores.get)\n',
    walk: 'Because every estimator has fit and score, the comparison is a plain loop over a dict. max with key=scores.get returns the key with the highest value, and on a tie it keeps the first one it met, which is the insertion order tree, forest, boosting. On most data ensembles beat the single tree, but not always: on the third data set the plain tree wins. Measure rather than assume.',
    complexity: 'O(trees * n log n * features)' },

  /* ------------------------------------------------------------------ 16 */
  { topic: 'trees', id: 'trees-16', title: 'Capstone: an importance table',
    idea: 'Put it together: fit a forest, pair each feature name with its importance in a DataFrame, and sort so the most useful feature comes first. This is the table you would show someone who asks what the model looks at.',
    brief: 'Fit a RandomForestClassifier(n_estimators=100, random_state=0) on X and y. names is a list of the feature names, one per column of X. Return a DataFrame with columns feature and importance, where importance is feature_importances_ rounded to 3 places, sorted by importance descending, with the index reset to 0, 1, 2, ...',
    fn: 'solution', sig: 'def solution(X, y, names)',
    starter: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, names):\n    # DataFrame -> sort_values(ascending=False) -> reset_index(drop=True)\n    pass\n',
    setup: DATA + '\n' +
      'names = ["f0", "f1", "f2", "f3", "f4", "f5"]\n' +
      'names2 = ["a", "b", "c", "d", "e"]\n' +
      'exp16 = pd.DataFrame({"feature": ["f5", "f1", "f2", "f3", "f0", "f4"], "importance": [0.271, 0.201, 0.168, 0.161, 0.138, 0.060]})\n' +
      'exp16b = pd.DataFrame({"feature": ["a", "e", "b", "d", "c"], "importance": [0.537, 0.154, 0.151, 0.096, 0.063]})',
    examples: [{ in: 'solution(X, y, names)', out: 'exp16' }],
    tests: [
      { call: 'solution(X, y, names)', expect: 'exp16' },
      { call: 'list(solution(X, y, names).columns)', expect: '["feature", "importance"]', name: 'column names' },
      { call: 'solution(Xs, ys, ["only"])', expect: 'pd.DataFrame({"feature": ["only"], "importance": [1.0]})', name: 'a single feature' },
      { call: 'solution(X2, y2, names2)', expect: 'exp16b', name: 'second data set', hidden: true }
    ],
    hint: 'Build pd.DataFrame({"feature": names, "importance": model.feature_importances_.round(3)}), then sort_values("importance", ascending=False) and reset_index(drop=True).',
    solution: 'import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, names):\n    model = RandomForestClassifier(n_estimators=100, random_state=0)\n    model.fit(X, y)\n    df = pd.DataFrame({"feature": names, "importance": model.feature_importances_.round(3)})\n    df = df.sort_values("importance", ascending=False)\n    return df.reset_index(drop=True)\n',
    walk: 'feature_importances_ lines up with the columns of X, so zipping it with names in a DataFrame labels every number. sort_values with ascending=False puts the biggest share on top, and reset_index(drop=True) throws away the old row positions so the table reads 0, 1, 2 from the top. Round before sorting so the table shows the same numbers it was ordered by.',
    complexity: 'O(trees * n log n * features)',
    capstone: true }

  );
})();
