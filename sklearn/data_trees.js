/* scikit-learn Trainer — topic "trees": Trees & ensembles (24 lessons, one small library step each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Ready-made data (hidden from the learner). np, pd and sklearn are pre-imported.
     X, y / X_test, y_test : 100 + 50 rows, 4 columns, classes 0 and 1. X_new is 3 rows.
     X2, y2 / X2_test, y2_test : a second classification set, used by hidden tests.
     Xs, ys, Xs_new : 6 tiny rows with number answers (1.0 or 5.0).
     Xr, yr / Xr_test, yr_test : 100 + 50 rows of regression data.                     */
  var BASE = [
    'from sklearn.datasets import make_classification, make_regression',
    'from sklearn.model_selection import train_test_split',
    'from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, export_text',
    'from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor, GradientBoostingClassifier, GradientBoostingRegressor',
    'XA, yA = make_classification(n_samples=150, n_features=4, n_informative=2, n_redundant=0, random_state=0)',
    'X, X_test, y, y_test = train_test_split(XA, yA, test_size=50, random_state=0)',
    'X_new = X_test[:3]',
    'XB, yB = make_classification(n_samples=120, n_features=5, n_informative=3, random_state=1)',
    'X2, X2_test, y2, y2_test = train_test_split(XB, yB, test_size=40, random_state=0)',
    'Xs = np.array([[1], [2], [3], [4], [5], [6]])',
    'ys = np.array([1.0, 1.0, 1.0, 5.0, 5.0, 5.0])',
    'Xs_new = np.array([[2], [5]])',
    'XR, yR = make_regression(n_samples=150, n_features=4, noise=10, random_state=0)',
    'Xr, Xr_test, yr, yr_test = train_test_split(XR, yR, test_size=50, random_state=0)',
    ''
  ].join('\n');

  // Fitted models some lessons pass in as arguments.
  var TREES = 'TREE = DecisionTreeClassifier(random_state=0).fit(X, y)\n' +
    'STUMP = DecisionTreeClassifier(max_depth=1, random_state=0).fit(X, y)\n' +
    'TREE2 = DecisionTreeClassifier(random_state=0).fit(X2, y2)\n';

  function L(o) {
    o.topic = 'trees';
    o.fn = 'solution';
    o.complexity = o.complexity || 'n/a';
    o.setup = BASE + (o.setup || '');
    return o;
  }

  window.LESSONS.push(

  /* ------------------------------------------------------------------ 01 */
  L({ id: 'trees-01', title: 'Make a decision tree',
    idea: 'DecisionTreeClassifier() makes a tree model. random_state=0 makes it the same every run.',
    brief: 'Make a DecisionTreeClassifier with random_state=0. Save it in a variable called model. Return model.',
    sig: 'def solution()',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution():\n    # model = ...\n    return model\n',
    examples: [{ in: 'solution()', out: 'DecisionTreeClassifier(random_state=0)' }],
    tests: [
      { call: 'solution()', expect: 'DecisionTreeClassifier(random_state=0)' },
      { call: 'type(solution()).__name__', expect: '"DecisionTreeClassifier"', name: 'the right class' },
      { call: 'solution().random_state', expect: '0', name: 'random_state is 0' },
      { call: 'hasattr(solution(), "tree_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'solution() is not solution()', expect: 'True', name: 'a new model each time', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution():\n    model = DecisionTreeClassifier(random_state=0)\n    return model\n',
    walk: 'The brackets make a new, empty tree. random_state=0 fixes its random choices, so results repeat.' }),

  /* ------------------------------------------------------------------ 02 */
  L({ id: 'trees-02', title: 'Grow it with fit',
    idea: 'model.fit(X, y) grows the tree. It learns yes/no questions from X and the answers y.',
    brief: 'The tree is made for you. Fit it on X and y. Return model.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    # fit the model on X and y\n    return model\n',
    setup: TREES,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(X, y).classes_', expect: '[0, 1]', name: 'it learned the classes' },
      { call: 'hasattr(solution(X, y), "tree_")', expect: 'True', name: 'now it is fitted' },
      { call: 'solution(X2, y2).predict(X2)', expect: 'y2', name: 'other data: training rows', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'TREE2.predict(X2_test)', name: 'other data: new rows', hidden: true }
    ],
    hint: 'model.fit(X, y)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'fit finds the questions that split the answers best and keeps them inside model.' }),

  /* ------------------------------------------------------------------ 03 */
  L({ id: 'trees-03', title: 'Guess with predict',
    idea: 'model.predict(X_new) gives one guessed class for each row of X_new.',
    brief: 'model is already fitted. Predict X_new and save it in a variable called preds. Return preds.',
    sig: 'def solution(model, X_new)',
    starter: 'def solution(model, X_new):\n    # preds = ...\n    return preds\n',
    setup: TREES,
    examples: [{ in: 'solution(TREE, X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(TREE, X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(TREE, X)', expect: 'y', name: 'the training rows' },
      { call: 'solution(STUMP, X_new)', expect: '[0, 1, 1]', name: 'a smaller tree' },
      { call: 'len(solution(TREE, X_test))', expect: '50', name: 'one guess per row', hidden: true },
      { call: 'solution(TREE2, X2_test)', expect: 'TREE2.predict(X2_test)', name: 'other model', hidden: true }
    ],
    hint: 'preds = model.predict(X_new)',
    solution: 'def solution(model, X_new):\n    preds = model.predict(X_new)\n    return preds\n',
    walk: 'predict sends each row down the tree. The leaf it lands in gives the class.' }),

  /* ------------------------------------------------------------------ 04 */
  L({ id: 'trees-04', title: 'Check it with score',
    idea: 'model.score(X_test, y_test) gives accuracy: the share of rows it gets right.',
    brief: 'model is already fitted. Score it on X_test and y_test. Save it in acc and return acc.',
    sig: 'def solution(model, X_test, y_test)',
    starter: 'def solution(model, X_test, y_test):\n    # acc = ...\n    return acc\n',
    setup: TREES,
    examples: [{ in: 'solution(TREE, X_test, y_test)', out: '0.88' }],
    tests: [
      { call: 'solution(TREE, X_test, y_test)', expect: '0.88' },
      { call: 'solution(TREE, X, y)', expect: '1.0', name: 'its own training rows' },
      { call: 'solution(STUMP, X_test, y_test)', expect: '0.88', name: 'a smaller tree' },
      { call: 'solution(TREE2, X2_test, y2_test)', expect: 'TREE2.score(X2_test, y2_test)', name: 'other model', hidden: true },
      { call: '0 <= solution(TREE2, X2_test, y2_test) <= 1', expect: 'True', name: 'between 0 and 1', hidden: true }
    ],
    hint: 'acc = model.score(X_test, y_test)',
    solution: 'def solution(model, X_test, y_test):\n    acc = model.score(X_test, y_test)\n    return acc\n',
    walk: 'score predicts X_test and compares with y_test. 0.88 means 88 rows in 100 are right.' }),

  /* ------------------------------------------------------------------ 05 */
  L({ id: 'trees-05', title: 'How deep? get_depth()',
    idea: 'model.get_depth() counts the levels of questions, from the top down to the lowest leaf.',
    brief: 'model is already fitted. Get its depth and save it in a variable called depth. Return depth.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # depth = ...\n    return depth\n',
    setup: TREES,
    examples: [{ in: 'solution(TREE)', out: '6' }],
    tests: [
      { call: 'solution(TREE)', expect: '6' },
      { call: 'solution(STUMP)', expect: '1', name: 'a stump has one question' },
      { call: 'solution(TREE2)', expect: 'TREE2.get_depth()', name: 'other model', hidden: true },
      { call: 'solution(TREE2) >= 1', expect: 'True', name: 'at least one level', hidden: true }
    ],
    hint: 'depth = model.get_depth()',
    solution: 'def solution(model):\n    depth = model.get_depth()\n    return depth\n',
    walk: 'Each level is one more question. A deep tree asks many questions before it answers.' }),

  /* ------------------------------------------------------------------ 06 */
  L({ id: 'trees-06', title: 'Count leaves: get_n_leaves()',
    idea: 'A leaf is an end box that gives the answer. model.get_n_leaves() counts them.',
    brief: 'model is already fitted. Count its leaves and save the number in n_leaves. Return n_leaves.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # n_leaves = ...\n    return n_leaves\n',
    setup: TREES,
    examples: [{ in: 'solution(TREE)', out: '9' }],
    tests: [
      { call: 'solution(TREE)', expect: '9' },
      { call: 'solution(STUMP)', expect: '2', name: 'one question, two leaves' },
      { call: 'solution(TREE2)', expect: 'TREE2.get_n_leaves()', name: 'other model', hidden: true },
      { call: 'solution(TREE2) > TREE2.get_depth()', expect: 'True', name: 'more leaves than levels', hidden: true }
    ],
    hint: 'n_leaves = model.get_n_leaves()',
    solution: 'def solution(model):\n    n_leaves = model.get_n_leaves()\n    return n_leaves\n',
    walk: 'Every path of questions ends in a leaf. One question splits the rows into two leaves.' }),

  /* ------------------------------------------------------------------ 07 */
  L({ id: 'trees-07', title: 'Keep it short: max_depth',
    idea: 'max_depth=2 stops the tree after 2 levels of questions. A small tree is simpler.',
    brief: 'Make the tree with max_depth=2 and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    examples: [{ in: 'solution(X, y).get_depth()', out: '2' }],
    tests: [
      { call: 'solution(X, y).get_depth()', expect: '2' },
      { call: 'solution(X, y).max_depth', expect: '2', name: 'max_depth is 2' },
      { call: 'solution(X, y).get_n_leaves()', expect: '4', name: 'at most 4 leaves' },
      { call: 'solution(X2, y2).get_depth()', expect: '2', name: 'other data', hidden: true },
      { call: 'solution(X2, y2)', expect: 'DecisionTreeClassifier(max_depth=2, random_state=0)', name: 'the settings', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(max_depth=2, random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(max_depth=2, random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'max_depth is a ceiling. Without it this tree grew 6 levels deep; now it stops at 2.' }),

  /* ------------------------------------------------------------------ 08 */
  L({ id: 'trees-08', title: 'Bigger leaves: min_samples_leaf',
    idea: 'min_samples_leaf=5 means every leaf must hold at least 5 training rows.',
    brief: 'Make the tree with min_samples_leaf=5 and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    examples: [{ in: 'solution(X, y).get_n_leaves()', out: '7' }],
    tests: [
      { call: 'solution(X, y).get_n_leaves()', expect: '7' },
      { call: 'solution(X, y).min_samples_leaf', expect: '5', name: 'min_samples_leaf is 5' },
      { call: 'solution(X2, y2).tree_.n_node_samples.min() >= 5', expect: 'True', name: 'no leaf under 5 rows', hidden: true },
      { call: 'solution(X2, y2)', expect: 'DecisionTreeClassifier(min_samples_leaf=5, random_state=0)', name: 'the settings', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(min_samples_leaf=5, random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(min_samples_leaf=5, random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'The tree may not cut off tiny groups of rows, so it has fewer leaves: 7 instead of 9.' }),

  /* ------------------------------------------------------------------ 09 */
  L({ id: 'trees-09', title: 'Another split rule: criterion',
    idea: 'criterion="entropy" picks splits by information gain. The default rule is "gini".',
    brief: 'Make the tree with criterion="entropy" and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'ENT2 = DecisionTreeClassifier(criterion="entropy", random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).criterion', out: '"entropy"' }],
    tests: [
      { call: 'solution(X, y).criterion', expect: '"entropy"' },
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]', name: 'it still predicts' },
      { call: 'solution(X2, y2)', expect: 'DecisionTreeClassifier(criterion="entropy", random_state=0)', name: 'the settings', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'ENT2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = DecisionTreeClassifier(criterion="entropy", random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef solution(X, y):\n    model = DecisionTreeClassifier(criterion="entropy", random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'gini and entropy are two ways to score a split. They often give very similar trees.' }),

  /* ------------------------------------------------------------------ 10 */
  L({ id: 'trees-10', title: 'Which columns help? feature_importances_',
    idea: 'model.feature_importances_ scores how much each column helped. The scores add up to 1.',
    brief: 'model is already fitted. Save its feature_importances_ in a variable called imp. Return imp.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # imp = ...\n    return imp\n',
    setup: TREES,
    examples: [{ in: 'solution(STUMP)', out: '[0.0, 1.0, 0.0, 0.0]' }],
    tests: [
      { call: 'solution(STUMP)', expect: '[0.0, 1.0, 0.0, 0.0]' },
      { call: 'len(solution(TREE))', expect: '4', name: 'one score per column' },
      { call: 'solution(TREE).sum()', expect: '1.0', name: 'they add up to 1' },
      { call: 'solution(TREE).argmax()', expect: '1', name: 'column 1 helps most', hidden: true },
      { call: 'solution(TREE2)', expect: 'TREE2.feature_importances_', name: 'other model', hidden: true }
    ],
    hint: 'imp = model.feature_importances_',
    solution: 'def solution(model):\n    imp = model.feature_importances_\n    return imp\n',
    walk: 'The stump asks one question, about column 1, so column 1 gets all the importance.' }),

  /* ------------------------------------------------------------------ 11 */
  L({ id: 'trees-11', title: 'Read the rules: export_text',
    idea: 'export_text(model) turns a fitted tree into rules you can read, as one string.',
    brief: 'model is already fitted. Turn it into text with export_text. Save it in text and return text.',
    sig: 'def solution(model)',
    starter: 'from sklearn.tree import export_text\n\ndef solution(model):\n    # text = ...\n    return text\n',
    setup: TREES,
    examples: [{ in: '"feature_1" in solution(STUMP)', out: 'True' }],
    tests: [
      { call: '"feature_1" in solution(STUMP)', expect: 'True' },
      { call: 'solution(STUMP).count("class:")', expect: '2', name: 'two leaves, two answers' },
      { call: 'type(solution(TREE)).__name__', expect: '"str"', name: 'a string' },
      { call: 'solution(TREE).count("class:")', expect: '9', name: 'one answer per leaf', hidden: true },
      { call: 'solution(TREE2) == export_text(TREE2)', expect: 'True', name: 'other model', hidden: true }
    ],
    hint: 'text = export_text(model)',
    solution: 'from sklearn.tree import export_text\n\ndef solution(model):\n    text = export_text(model)\n    return text\n',
    walk: 'Each line is a question like feature_1 <= -0.07, or an answer like class: 1. Print it to see.' }),

  /* ------------------------------------------------------------------ 12 */
  L({ id: 'trees-12', title: 'Guess numbers: DecisionTreeRegressor',
    idea: 'DecisionTreeRegressor is a tree that guesses numbers, not classes. Same fit and predict.',
    brief: 'Make a DecisionTreeRegressor with random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.tree import DecisionTreeRegressor\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'TREE_R = DecisionTreeRegressor(random_state=0).fit(Xr, yr)\n',
    examples: [{ in: 'solution(Xs, ys).predict(Xs_new)', out: '[1.0, 5.0]' }],
    tests: [
      { call: 'solution(Xs, ys).predict(Xs_new)', expect: '[1.0, 5.0]' },
      { call: 'solution(Xs, ys)', expect: 'DecisionTreeRegressor(random_state=0)', name: 'the right model' },
      { call: 'solution(Xr, yr).predict(Xr)', expect: 'yr', name: 'other data: training rows', hidden: true },
      { call: 'solution(Xr, yr).predict(Xr_test)', expect: 'TREE_R.predict(Xr_test)', name: 'other data: new rows', hidden: true }
    ],
    hint: 'model = DecisionTreeRegressor(random_state=0)',
    solution: 'from sklearn.tree import DecisionTreeRegressor\n\ndef solution(X, y):\n    model = DecisionTreeRegressor(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'Each leaf holds the average answer of its training rows. predict gives that number.' }),

  /* ------------------------------------------------------------------ 13 */
  L({ id: 'trees-13', title: 'score on a regressor is R2', tol: 0.005,
    idea: 'For a regressor, model.score gives R2. 1.0 is perfect; 0.0 is no better than the mean.',
    brief: 'model is a fitted DecisionTreeRegressor. Score it on X_test and y_test. Save it in r2 and return r2.',
    sig: 'def solution(model, X_test, y_test)',
    starter: 'def solution(model, X_test, y_test):\n    # r2 = ...\n    return r2\n',
    setup: 'TREE_R = DecisionTreeRegressor(random_state=0).fit(Xr, yr)\nTREE_R3 = DecisionTreeRegressor(max_depth=3, random_state=0).fit(Xr, yr)\n',
    examples: [{ in: 'solution(TREE_R, Xr_test, yr_test)', out: '0.74' }],
    tests: [
      { call: 'solution(TREE_R, Xr_test, yr_test)', expect: '0.74' },
      { call: 'solution(TREE_R, Xr, yr)', expect: '1.0', name: 'its own training rows' },
      { call: 'solution(TREE_R3, Xr_test, yr_test)', expect: 'TREE_R3.score(Xr_test, yr_test)', name: 'other model', hidden: true },
      { call: 'solution(TREE_R, Xr_test, yr_test) < 1', expect: 'True', name: 'new rows are harder', hidden: true }
    ],
    hint: 'r2 = model.score(X_test, y_test)',
    solution: 'def solution(model, X_test, y_test):\n    r2 = model.score(X_test, y_test)\n    return r2\n',
    walk: 'Same score method, new meaning: classifiers give accuracy, regressors give R2.' }),

  /* ------------------------------------------------------------------ 14 */
  L({ id: 'trees-14', title: 'Many trees: RandomForestClassifier',
    idea: 'A RandomForestClassifier grows many trees on random parts of the data. They vote.',
    brief: 'Make a RandomForestClassifier with random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'FOREST2 = RandomForestClassifier(random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(X, y)', expect: 'RandomForestClassifier(random_state=0)', name: 'the right model' },
      { call: 'solution(X, y).score(X_test, y_test)', expect: '0.9', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'FOREST2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = RandomForestClassifier(random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'One tree can be fooled by noise. Many different trees voting together make fewer mistakes.' }),

  /* ------------------------------------------------------------------ 15 */
  L({ id: 'trees-15', title: 'How many trees: n_estimators',
    idea: 'n_estimators sets how many trees the forest grows. The default is 100.',
    brief: 'Make the forest with n_estimators=50 and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'FOREST2 = RandomForestClassifier(n_estimators=50, random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).n_estimators', out: '50' }],
    tests: [
      { call: 'solution(X, y).n_estimators', expect: '50' },
      { call: 'solution(X, y).score(X_test, y_test)', expect: '0.94', name: 'test accuracy' },
      { call: 'solution(X2, y2)', expect: 'RandomForestClassifier(n_estimators=50, random_state=0)', name: 'the settings', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'FOREST2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = RandomForestClassifier(n_estimators=50, random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(n_estimators=50, random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'More trees give steadier votes but take longer. 50 trees is plenty for small data.' }),

  /* ------------------------------------------------------------------ 16 */
  L({ id: 'trees-16', title: 'The trees inside: estimators_',
    idea: 'model.estimators_ is the list of trees inside a fitted forest. Each is a decision tree.',
    brief: 'model is a fitted forest. Save its estimators_ in a variable called trees. Return trees.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # trees = ...\n    return trees\n',
    setup: 'FOREST = RandomForestClassifier(n_estimators=10, random_state=0).fit(X, y)\nFOREST2 = RandomForestClassifier(n_estimators=25, random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'len(solution(FOREST))', out: '10' }],
    tests: [
      { call: 'len(solution(FOREST))', expect: '10' },
      { call: 'type(solution(FOREST)[0]).__name__', expect: '"DecisionTreeClassifier"', name: 'each one is a tree' },
      { call: 'len(solution(FOREST2))', expect: '25', name: 'other forest', hidden: true },
      { call: 'solution(FOREST2) is FOREST2.estimators_', expect: 'True', name: 'the same list', hidden: true }
    ],
    hint: 'trees = model.estimators_',
    solution: 'def solution(model):\n    trees = model.estimators_\n    return trees\n',
    walk: 'Attributes that end in _ only exist after fit. estimators_ has one tree per n_estimators.' }),

  /* ------------------------------------------------------------------ 17 */
  L({ id: 'trees-17', title: 'A free check: oob_score=True',
    idea: 'Each tree skips some rows. oob_score=True tests every tree on the rows it skipped.',
    brief: 'Make the forest with oob_score=True and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'OOB2 = RandomForestClassifier(oob_score=True, random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).oob_score', out: 'True' }],
    tests: [
      { call: 'solution(X, y).oob_score', expect: 'True' },
      { call: 'hasattr(solution(X, y), "oob_score_")', expect: 'True', name: 'it has a result' },
      { call: 'solution(X2, y2)', expect: 'RandomForestClassifier(oob_score=True, random_state=0)', name: 'the settings', hidden: true },
      { call: 'solution(X2, y2).oob_score_', expect: 'OOB2.oob_score_', name: 'other data', hidden: true }
    ],
    hint: 'model = RandomForestClassifier(oob_score=True, random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y):\n    model = RandomForestClassifier(oob_score=True, random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'OOB means out of bag: the rows a tree did not see. They work like a small test set.' }),

  /* ------------------------------------------------------------------ 18 */
  L({ id: 'trees-18', title: 'Read the result: oob_score_',
    idea: 'After fit, model.oob_score_ holds the out-of-bag accuracy. No test set needed.',
    brief: 'model was fitted with oob_score=True. Save its oob_score_ in a variable called oob. Return oob.',
    sig: 'def solution(model)',
    starter: 'def solution(model):\n    # oob = ...\n    return oob\n',
    setup: 'FOREST_OOB = RandomForestClassifier(oob_score=True, random_state=0).fit(X, y)\nOOB2 = RandomForestClassifier(oob_score=True, random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(FOREST_OOB)', out: '0.9' }],
    tests: [
      { call: 'solution(FOREST_OOB)', expect: '0.9' },
      { call: '0 <= solution(FOREST_OOB) <= 1', expect: 'True', name: 'between 0 and 1' },
      { call: 'solution(OOB2)', expect: 'OOB2.oob_score_', name: 'other forest', hidden: true },
      { call: 'solution(OOB2) > 0.5', expect: 'True', name: 'better than a coin', hidden: true }
    ],
    hint: 'oob = model.oob_score_',
    solution: 'def solution(model):\n    oob = model.oob_score_\n    return oob\n',
    walk: 'oob_score_ is an accuracy, like score gives, but worked out from the skipped rows.' }),

  /* ------------------------------------------------------------------ 19 */
  L({ id: 'trees-19', title: 'RandomForestRegressor', tol: 0.001,
    idea: 'RandomForestRegressor grows many regression trees and averages their number guesses.',
    brief: 'Make a RandomForestRegressor with random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'FOREST_R = RandomForestRegressor(random_state=0).fit(Xr, yr)\n',
    examples: [{ in: 'solution(Xs, ys).predict(Xs_new)', out: '[1.08, 5.0]' }],
    tests: [
      { call: 'solution(Xs, ys).predict(Xs_new)', expect: '[1.08, 5.0]' },
      { call: 'solution(Xs, ys)', expect: 'RandomForestRegressor(random_state=0)', name: 'the right model' },
      { call: 'len(solution(Xs, ys).estimators_)', expect: '100', name: '100 trees inside' },
      { call: 'solution(Xr, yr).predict(Xr_test)', expect: 'FOREST_R.predict(Xr_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = RandomForestRegressor(random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestRegressor\n\ndef solution(X, y):\n    model = RandomForestRegressor(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'Each tree trains on a random sample. Two trees saw no small x and guessed 5.0, so the mean is 1.08.' }),

  /* ------------------------------------------------------------------ 20 */
  L({ id: 'trees-20', title: 'GradientBoostingClassifier',
    idea: 'GradientBoostingClassifier adds small trees one by one. Each new tree fixes past mistakes.',
    brief: 'Make a GradientBoostingClassifier with random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'GB2 = GradientBoostingClassifier(random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1, 1]' },
      { call: 'solution(X, y)', expect: 'GradientBoostingClassifier(random_state=0)', name: 'the right model' },
      { call: 'solution(X, y).score(X_test, y_test)', expect: '0.94', name: 'test accuracy' },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'GB2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = GradientBoostingClassifier(random_state=0)',
    solution: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y):\n    model = GradientBoostingClassifier(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'A forest grows trees side by side. Boosting grows them in a row, each one learning from the last.' }),

  /* ------------------------------------------------------------------ 21 */
  L({ id: 'trees-21', title: 'Smaller steps: learning_rate',
    idea: 'learning_rate sets how much each new tree counts. The default is 0.1.',
    brief: 'Make the model with learning_rate=0.05 and random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'GB2 = GradientBoostingClassifier(learning_rate=0.05, random_state=0).fit(X2, y2)\n',
    examples: [{ in: 'solution(X, y).learning_rate', out: '0.05' }],
    tests: [
      { call: 'solution(X, y).learning_rate', expect: '0.05' },
      { call: 'solution(X, y).score(X_test, y_test)', expect: '0.94', name: 'test accuracy' },
      { call: 'solution(X2, y2)', expect: 'GradientBoostingClassifier(learning_rate=0.05, random_state=0)', name: 'the settings', hidden: true },
      { call: 'solution(X2, y2).predict(X2_test)', expect: 'GB2.predict(X2_test)', name: 'other data', hidden: true }
    ],
    hint: 'model = GradientBoostingClassifier(learning_rate=0.05, random_state=0)',
    solution: 'from sklearn.ensemble import GradientBoostingClassifier\n\ndef solution(X, y):\n    model = GradientBoostingClassifier(learning_rate=0.05, random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'Small steps learn slowly but carefully. They often need more trees to do as well.' }),

  /* ------------------------------------------------------------------ 22 */
  L({ id: 'trees-22', title: 'GradientBoostingRegressor', tol: 0.005,
    idea: 'GradientBoostingRegressor is boosting for numbers: small trees in a row, each fixing errors.',
    brief: 'Make a GradientBoostingRegressor with random_state=0. Save it in model. The fit and return are done.',
    sig: 'def solution(X, y)',
    starter: 'from sklearn.ensemble import GradientBoostingRegressor\n\ndef solution(X, y):\n    # model = ...\n    model.fit(X, y)\n    return model\n',
    setup: 'GB_R = GradientBoostingRegressor(random_state=0).fit(Xr, yr)\n',
    examples: [{ in: 'solution(Xs, ys).predict(Xs_new)', out: '[1.0, 5.0]' }],
    tests: [
      { call: 'solution(Xs, ys).predict(Xs_new)', expect: '[1.0, 5.0]' },
      { call: 'solution(Xs, ys)', expect: 'GradientBoostingRegressor(random_state=0)', name: 'the right model' },
      { call: 'solution(Xr, yr).predict(Xr_test)', expect: 'GB_R.predict(Xr_test)', name: 'other data', hidden: true },
      { call: 'solution(Xr, yr).score(Xr_test, yr_test)', expect: '0.92', name: 'R2 on new rows', hidden: true }
    ],
    hint: 'model = GradientBoostingRegressor(random_state=0)',
    solution: 'from sklearn.ensemble import GradientBoostingRegressor\n\ndef solution(X, y):\n    model = GradientBoostingRegressor(random_state=0)\n    model.fit(X, y)\n    return model\n',
    walk: 'Each new tree guesses what the earlier trees got wrong. Added up, the guesses get close.' }),

  /* ------------------------------------------------------------------ 23 */
  L({ id: 'trees-23', title: 'Capstone: forest test accuracy', capstone: true,
    idea: 'Put it together: make a forest, fit it, then score it on test rows.',
    brief: 'Make RandomForestClassifier(n_estimators=50, random_state=0). Fit on X, y. Save its score on X_test, y_test in acc.',
    sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    # make the forest\n    # fit it on X and y\n    # acc = ...\n    return acc\n',
    setup: 'ACC2 = RandomForestClassifier(n_estimators=50, random_state=0).fit(X2, y2).score(X2_test, y2_test)\n',
    examples: [{ in: 'solution(X, y, X_test, y_test)', out: '0.94' }],
    tests: [
      { call: 'solution(X, y, X_test, y_test)', expect: '0.94' },
      { call: 'solution(X, y, X, y)', expect: '1.0', name: 'its own training rows' },
      { call: 'solution(X2, y2, X2_test, y2_test)', expect: 'ACC2', name: 'other data', hidden: true },
      { call: '0 <= solution(X2, y2, X2_test, y2_test) <= 1', expect: 'True', name: 'between 0 and 1', hidden: true }
    ],
    hint: 'model = RandomForestClassifier(n_estimators=50, random_state=0)',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef solution(X, y, X_test, y_test):\n    model = RandomForestClassifier(n_estimators=50, random_state=0)\n    model.fit(X, y)\n    acc = model.score(X_test, y_test)\n    return acc\n',
    walk: 'Make, fit, score: the same three steps work for every model in scikit-learn.' }),

  /* ------------------------------------------------------------------ 24 */
  L({ id: 'trees-24', title: 'Capstone: boosting R2', capstone: true, tol: 0.005,
    idea: 'Put it together: make a boosting regressor, fit it, then get R2 on test rows.',
    brief: 'Make GradientBoostingRegressor(random_state=0). Fit on X, y. Save its score on X_test, y_test in r2. Return r2.',
    sig: 'def solution(X, y, X_test, y_test)',
    starter: 'from sklearn.ensemble import GradientBoostingRegressor\n\ndef solution(X, y, X_test, y_test):\n    # make the model\n    # fit it on X and y\n    # r2 = ...\n    return r2\n',
    setup: 'XQ, yQ = make_regression(n_samples=120, n_features=3, noise=5, random_state=1)\n' +
      'Xq, Xq_test, yq, yq_test = train_test_split(XQ, yQ, test_size=40, random_state=0)\n' +
      'R2Q = GradientBoostingRegressor(random_state=0).fit(Xq, yq).score(Xq_test, yq_test)\n',
    examples: [{ in: 'solution(Xr, yr, Xr_test, yr_test)', out: '0.92' }],
    tests: [
      { call: 'solution(Xr, yr, Xr_test, yr_test)', expect: '0.92' },
      { call: 'solution(Xs, ys, Xs, ys)', expect: '1.0', name: 'tiny data, training rows' },
      { call: 'solution(Xq, yq, Xq_test, yq_test)', expect: 'R2Q', name: 'other data', hidden: true },
      { call: 'solution(Xr, yr, Xr_test, yr_test) < 1', expect: 'True', name: 'new rows are harder', hidden: true }
    ],
    hint: 'model = GradientBoostingRegressor(random_state=0)',
    solution: 'from sklearn.ensemble import GradientBoostingRegressor\n\ndef solution(X, y, X_test, y_test):\n    model = GradientBoostingRegressor(random_state=0)\n    model.fit(X, y)\n    r2 = model.score(X_test, y_test)\n    return r2\n',
    walk: 'Same three steps as before. On a regressor, score gives R2 instead of accuracy.' })

  );
})();
