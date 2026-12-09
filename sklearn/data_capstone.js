/* scikit-learn Trainer - topic "capstone": one customer-churn mini-project, one small step per lesson. */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Shared setup pieces. Every lesson works on the same synthetic churn frame. */
  var S_DF = [
    'from sklearn.model_selection import train_test_split',
    'rng = np.random.default_rng(0)',
    'n = 150',
    'age = rng.integers(18, 70, size=n)',
    'tenure = rng.integers(1, 72, size=n)',
    'spend = rng.normal(60, 20, size=n).clip(10, 150).round(2)',
    'plan = rng.choice(["basic", "plus", "pro"], size=n, p=[0.5, 0.3, 0.2])',
    'calls = rng.poisson(1.5, size=n)',
    'score = 0.2 - 0.1 * tenure + 1.2 * calls + 0.04 * (spend - 60) + np.where(plan == "basic", 1.2, 0.0) - np.where(plan == "pro", 1.2, 0.0)',
    'churned = (rng.random(n) < 1 / (1 + np.exp(-score))).astype(int)',
    'df = pd.DataFrame({"age": age, "tenure_months": tenure, "monthly_spend": spend, "plan": plan, "support_calls": calls, "churned": churned})',
    'df.index = pd.RangeIndex(1000, 1000 + n, name="customer_id")',
    'X = df.drop(columns="churned")',
    'y = df["churned"]'
  ].join('\n');
  var S_SPLIT = [
    'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)',
    'X_tr2, X_te2, y_tr2, y_te2 = train_test_split(X, y, test_size=0.25, random_state=1, stratify=y)'
  ].join('\n');
  var S_PREP = [
    'from sklearn.compose import ColumnTransformer',
    'from sklearn.preprocessing import StandardScaler, OneHotEncoder',
    'from sklearn.pipeline import Pipeline',
    'NUM_COLS = ["age", "tenure_months", "monthly_spend", "support_calls"]',
    'CAT_COLS = ["plan"]',
    'def make_prep():',
    '    return ColumnTransformer([("num", StandardScaler(), NUM_COLS), ("cat", OneHotEncoder(handle_unknown="ignore"), CAT_COLS)], verbose_feature_names_out=False)',
    'def make_pipe(model):',
    '    return Pipeline([("prep", make_prep()), ("model", model)])'
  ].join('\n');
  var S_MODELS = [
    'from sklearn.linear_model import LogisticRegression',
    'from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier',
    'from sklearn.tree import DecisionTreeClassifier'
  ].join('\n');
  var S_LOGREG = [
    'LOGREG = make_pipe(LogisticRegression(max_iter=1000)).fit(X_train, y_train)',
    'LOGREG2 = make_pipe(LogisticRegression(max_iter=1000)).fit(X_tr2, y_tr2)'
  ].join('\n');
  var S_FIT = [
    'TUNED = make_pipe(RandomForestClassifier(n_estimators=50, max_depth=6, random_state=0)).fit(X_train, y_train)',
    'TUNED2 = make_pipe(RandomForestClassifier(n_estimators=50, max_depth=6, random_state=0)).fit(X_tr2, y_tr2)',
    'BOOST = make_pipe(GradientBoostingClassifier(random_state=0)).fit(X_train, y_train)',
    'TREE = make_pipe(DecisionTreeClassifier(max_depth=3, random_state=0)).fit(X_train, y_train)',
    'BASIC = X["plan"] == "basic"',
    'ONEPLAN = make_pipe(LogisticRegression(max_iter=1000)).fit(X[BASIC], y[BASIC])'
  ].join('\n');
  var BASE = S_DF + '\n' + S_SPLIT;
  var PREP = BASE + '\n' + S_PREP;
  var MODELS = PREP + '\n' + S_MODELS;
  var LOGSET = MODELS + '\n' + S_LOGREG;
  var FULL = LOGSET + '\n' + S_FIT;
  var SIG4 = 'def solution(X_train, X_test, y_train, y_test)';
  var NAMES7 = '["age", "tenure_months", "monthly_spend", "support_calls", "plan_basic", "plan_plus", "plan_pro"]';

  window.LESSONS.push(

  { topic: 'capstone', id: 'capstone-01', title: 'Split the features from the target',
    idea: 'A project starts by taking the target column out of the frame. df.drop(columns="churned") returns every other column: that frame is X, the features.',
    brief: 'df is the customer frame. Its columns are age, tenure_months, monthly_spend, plan, support_calls and churned. Return X.shape, the shape of df without the churned column (a tuple).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '(150, 5)' }],
    tests: [
      { call: 'solution(df)', expect: '(150, 5)' },
      { call: 'solution(df.head(10))', expect: '(10, 5)', name: 'first 10 customers' },
      { call: 'solution(df[df["churned"] == 0])', expect: '(105, 5)', name: 'no churners' },
      { call: 'solution(df.iloc[:50])', expect: '(50, 5)', name: 'first 50 customers', hidden: true }
    ],
    hint: 'Call df.drop(columns="churned") and return its .shape.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    return X.shape\n',
    walk: 'drop(columns=...) gives a new frame without churned, so X keeps the five feature columns. The row count does not change. X is what the model will learn from.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-02', title: 'The target y and the churn rate',
    idea: 'The target is one column: df["churned"] is y, a Series of 0 and 1. The mean of a 0/1 column is the share of ones.',
    brief: 'df is the customer frame. Take the churned column as y. Return y.mean() rounded to 2 places (a float): the churn rate.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '0.3' }],
    tests: [
      { call: 'solution(df)', expect: '0.3' },
      { call: 'solution(df.head(10))', expect: '0.3', name: 'first 10 customers' },
      { call: 'solution(df[df["churned"] == 0])', expect: '0.0', name: 'no churners' },
      { call: 'solution(df.iloc[:50])', expect: '0.28', name: 'first 50 customers', hidden: true }
    ],
    hint: 'y = df["churned"]; return round(float(y.mean()), 2).',
    walk: 'y holds a 1 for each customer who left and a 0 for each who stayed. The mean of those values is the share of ones, here 0.3. About 30% churned, so the classes are unbalanced; this matters later.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    y = df["churned"]\n    return round(float(y.mean()), 2)\n',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-03', title: 'A stratified train/test split',
    idea: 'train_test_split(X, y, test_size=0.25, random_state=0, stratify=y) cuts X and y into train and test parts. stratify=y keeps the churn rate the same in both parts.',
    brief: 'Make X and y from df as before, then split them with test_size=0.25, random_state=0 and stratify=y. Return a tuple (train_rate, test_rate): the churn rate of y_train and of y_test. Round each to 2 places.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    # X = df.drop(columns="churned"); y = df["churned"]\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '(0.3, 0.29)' }],
    tests: [
      { call: 'solution(df)', expect: '(0.3, 0.29)' },
      { call: 'solution(df.head(40))', expect: '(0.33, 0.3)', name: 'small frame' },
      { call: 'solution(df[df["churned"] == 0])', expect: '(0.0, 0.0)', name: 'no churners' },
      { call: 'len(solution(df))', expect: '2', name: 'two numbers' },
      { call: 'solution(df.iloc[50:])', expect: '(0.31, 0.32)', name: 'last 100 customers', hidden: true }
    ],
    hint: 'train_test_split returns X_train, X_test, y_train, y_test in that order.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return (round(float(y_train.mean()), 2), round(float(y_test.mean()), 2))\n',
    walk: 'stratify=y copies the class mix of y into both parts, so 30% churn stays about 30% in train and in test. random_state=0 gives the same split every run. The rest of the project uses this split.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-04', title: 'A baseline with DummyClassifier',
    idea: 'Before a real model, measure a baseline. DummyClassifier(strategy="most_frequent") always predicts the most common class, and .score(X_test, y_test) gives its accuracy.',
    brief: 'X_train, X_test, y_train, y_test come from the stratified split. Fit a DummyClassifier with strategy="most_frequent" on the training rows. Return its accuracy on the test rows, rounded to 2 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.dummy import DummyClassifier\n\n' + SIG4 + ':\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.71' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.71' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.71', name: 'another split' },
      { call: 'solution(X_train, X_test, 1 - y_train, 1 - y_test)', expect: '0.71', name: 'labels flipped in both' },
      { call: 'solution(X_train, X_test, y_train, 1 - y_test)', expect: '0.29', name: 'labels flipped in test only', hidden: true }
    ],
    hint: 'Fit the dummy on X_train and y_train, then call .score(X_test, y_test).',
    solution: 'from sklearn.dummy import DummyClassifier\n\n' + SIG4 + ':\n    dummy = DummyClassifier(strategy="most_frequent")\n    dummy.fit(X_train, y_train)\n    return round(float(dummy.score(X_test, y_test)), 2)\n',
    walk: 'Most customers did not churn, so the dummy predicts 0 for everyone and is right 71% of the time. A model that never finds a churner still gets 0.71. Every real model must beat this number.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-05', title: 'Scale the number columns',
    idea: 'ColumnTransformer([("num", StandardScaler(), num_cols)]) scales only the columns in num_cols; each entry is (name, transformer, columns). Columns not listed are dropped.',
    brief: 'X is the feature frame. Build a ColumnTransformer with one entry: StandardScaler on age, tenure_months, monthly_spend and support_calls. Return prep.fit_transform(X), an array with 4 columns.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: BASE + '\nfrom sklearn.preprocessing import StandardScaler\nSCALED = StandardScaler().fit_transform(X[["age", "tenure_months", "monthly_spend", "support_calls"]])',
    examples: [{ in: 'solution(X).shape', out: '(150, 4)' }],
    tests: [
      { call: 'solution(X).shape', expect: '(150, 4)' },
      { call: 'solution(X)', expect: 'SCALED', name: 'scaled values' },
      { call: 'solution(X_train).shape', expect: '(112, 4)', name: 'training rows' },
      { call: 'solution(X.head(1)).round(2).tolist()', expect: '[[0.0, 0.0, 0.0, 0.0]]', name: 'one row' },
      { call: 'solution(X_test).shape', expect: '(38, 4)', name: 'test rows', hidden: true }
    ],
    hint: 'The list holds one tuple ("num", StandardScaler(), num_cols); then call prep.fit_transform(X).',
    solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    num_cols = ["age", "tenure_months", "monthly_spend", "support_calls"]\n    prep = ColumnTransformer([("num", StandardScaler(), num_cols)])\n    return prep.fit_transform(X)\n',
    walk: 'StandardScaler moves each column to mean 0 and spread 1, so big numbers like spend do not drown small ones like calls. The plan column is text, so it is left out here. The next step adds it.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-06', title: 'Add one-hot encoding for plan',
    idea: 'A second entry ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]) turns plan into one 0/1 column per value. verbose_feature_names_out=False keeps the output names short.',
    brief: 'X is the feature frame. Build the ColumnTransformer from the last step and add the OneHotEncoder entry for plan; pass verbose_feature_names_out=False. Return the shape of prep.fit_transform(X) (a tuple).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n    # ("num", StandardScaler(), num_cols) is the first entry\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X)', out: '(150, 7)' }],
    tests: [
      { call: 'solution(X)', expect: '(150, 7)' },
      { call: 'solution(X_train)', expect: '(112, 7)', name: 'training rows' },
      { call: 'solution(X[X["plan"] == "basic"])', expect: '(67, 5)', name: 'one plan only' },
      { call: 'solution(X.head(1))', expect: '(1, 5)', name: 'one row' },
      { call: 'solution(X_test)', expect: '(38, 7)', name: 'test rows', hidden: true }
    ],
    hint: 'Two tuples in the list, then prep.fit_transform(X).shape.',
    solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n    num_cols = ["age", "tenure_months", "monthly_spend", "support_calls"]\n    prep = ColumnTransformer([\n        ("num", StandardScaler(), num_cols),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]),\n    ], verbose_feature_names_out=False)\n    return prep.fit_transform(X).shape\n',
    walk: 'Four scaled columns plus one column per plan value (basic, plus, pro) make 7. With only one plan value the encoder makes one column, so the width is 5. From now on make_prep() builds this object for you.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-07', title: 'Pipeline: preprocessing plus a model',
    idea: 'Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))]) chains the preprocessing and the model. pipe.fit fits both in order; pipe.score returns accuracy.',
    brief: 'make_prep() is defined for you: it returns a fresh ColumnTransformer from the last step. Build a Pipeline with steps "prep" (make_prep()) and "model" (LogisticRegression(max_iter=1000)) and fit it on the training rows. Return the test accuracy rounded to 2 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    # make_prep() returns the ColumnTransformer from step 06\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.92' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.92' },
      { call: 'solution(X_train, X_test, y_train, y_test) > 0.71', expect: 'True', name: 'beats the baseline' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.87', name: 'another split' },
      { call: 'solution(X, X, y, y)', expect: '0.89', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.92', name: 'train on everything', hidden: true }
    ],
    hint: 'pipe.fit(X_train, y_train), then round(pipe.score(X_test, y_test), 2).',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    pipe = Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))])\n    pipe.fit(X_train, y_train)\n    return round(float(pipe.score(X_test, y_test)), 2)\n',
    walk: 'The pipeline fits the scaler and encoder on the training rows, then the model on the transformed rows; the test rows go through the same fitted steps. 0.92 beats the 0.71 baseline. From now on make_pipe(model) builds this pipeline for any model.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-08', title: 'Recall for the churn class',
    idea: 'Accuracy hides missed churners. recall_score(y_test, pred) is the share of real churners the model caught, with label 1 as the positive class.',
    brief: 'make_pipe(model) is defined for you: Pipeline([("prep", make_prep()), ("model", model)]). Fit make_pipe(LogisticRegression(max_iter=1000)) on the training rows and predict the test rows. Return the recall for label 1, rounded to 2 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\n' + SIG4 + ':\n    # pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.82' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.82' },
      { call: 'solution(X, X, y, y)', expect: '0.73', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.82', name: 'train on everything' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.73', name: 'another split', hidden: true }
    ],
    hint: 'pred = pipe.predict(X_test); then recall_score(y_test, pred).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return round(float(recall_score(y_test, pred)), 2)\n',
    walk: 'There are 11 churners in the test rows and the model finds 9, so recall is 0.82. Recall only looks at the positive class, the customers who left. It is the number a retention team cares about most.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-09', title: 'Precision for the churn class',
    idea: 'precision_score(y_test, pred) is the share of flagged customers who really churned. High recall with low precision means many false alarms.',
    brief: 'make_pipe() and make_prep() are available. Fit make_pipe(LogisticRegression(max_iter=1000)) on the training rows and predict the test rows, as in the last step. Return the precision for label 1, rounded to 2 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score\n\n' + SIG4 + ':\n    # pred = pipe.predict(X_test)\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.9' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.9' },
      { call: 'solution(X, X, y, y)', expect: '0.87', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.9', name: 'train on everything' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.8', name: 'another split', hidden: true }
    ],
    hint: 'Same predictions as before, but pass them to precision_score(y_test, pred).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return round(float(precision_score(y_test, pred)), 2)\n',
    walk: 'The model flags 10 test customers and 9 of them really churned, so precision is 0.9. Recall and precision pull against each other: flag more people and recall rises while precision falls. Keep both in view.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-10', title: 'Churn probabilities with predict_proba',
    idea: 'pipe.predict_proba(X_test) gives one row per customer with two columns: the probability of class 0 and of class 1. Column [:, 1] is the churn probability.',
    brief: 'make_pipe() is available. Fit make_pipe(LogisticRegression(max_iter=1000)) on the training rows. Return the churn probability of every test row: a 1-D array of shape (n_test,).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    # pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pass\n',
    setup: LOGSET,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test).shape', out: '(38,)' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test).shape', expect: '(38,)' },
      { call: 'solution(X_train, X_test, y_train, y_test).round(3)', expect: 'LOGREG.predict_proba(X_test)[:, 1].round(3)', name: 'the probabilities' },
      { call: 'round(float(solution(X_train, X_test, y_train, y_test).max()), 3)', expect: '0.918', name: 'highest probability' },
      { call: 'float(solution(X_train, X_test, y_train, y_test).min()) >= 0', expect: 'True', name: 'no negative values' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2).round(3)', expect: 'LOGREG2.predict_proba(X_te2)[:, 1].round(3)', name: 'another split', hidden: true }
    ],
    hint: 'Return pipe.predict_proba(X_test)[:, 1].',
    solution: 'from sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    return pipe.predict_proba(X_test)[:, 1]\n',
    walk: 'predict uses a 0.5 cut on this probability; keeping the probability itself says how sure the model is. The highest test probability is 0.918, the lowest 0.006. The next steps score and rank customers with these numbers.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-11', title: 'ROC AUC from the probabilities',
    idea: 'roc_auc_score(y_test, proba) scores the churn probabilities, not the labels. AUC is 0.5 for guessing and 1.0 for a perfect ranking.',
    brief: 'make_pipe() is available. Fit make_pipe(LogisticRegression(max_iter=1000)) on the training rows and get the churn probabilities of the test rows as in the last step. Return the ROC AUC rounded to 3 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.923' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.923' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.929', name: 'another split' },
      { call: 'solution(X, X, y, y)', expect: '0.941', name: 'fit and score on all rows' },
      { call: 'solution(X_train, X_test, y_train, 1 - y_test)', expect: '0.077', name: 'flipped test labels', hidden: true }
    ],
    hint: 'roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1]).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    proba = pipe.predict_proba(X_test)[:, 1]\n    return round(float(roc_auc_score(y_test, proba)), 3)\n',
    walk: 'AUC asks: pick a random churner and a random non-churner, how often does the churner get the higher probability? 0.923 means almost always. It does not depend on a threshold, so it is our metric for comparing models.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'capstone', id: 'capstone-12', title: 'Compare models in a loop',
    idea: 'Keep candidate models in a dict and loop over them, fitting make_pipe(model) each time and storing the test AUC by name. max(aucs, key=aucs.get) returns the name with the highest AUC.',
    brief: 'make_pipe() is available. Compare three models by test ROC AUC: "logreg" = LogisticRegression(max_iter=1000), "forest" = RandomForestClassifier(n_estimators=50, random_state=0), "boosting" = GradientBoostingClassifier(random_state=0). Return the name of the best one (a string).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    # models = {"logreg": ..., "forest": ..., "boosting": ...}\n    pass\n',
    setup: PREP + '\nXh_train, Xh_test, yh_train, yh_test = train_test_split(X.iloc[:100], y.iloc[:100], test_size=0.25, random_state=0, stratify=y.iloc[:100])',
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '"boosting"' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '"boosting"' },
      { call: 'solution(Xh_train, Xh_test, yh_train, yh_test)', expect: '"logreg"', name: 'first 100 customers' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '"boosting"', name: 'another split', hidden: true },
      { call: 'solution(X_test, X_train, y_test, y_train)', expect: '"logreg"', name: 'train on the small part', hidden: true }
    ],
    hint: 'Inside the loop set aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1]).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    models = {\n        "logreg": LogisticRegression(max_iter=1000),\n        "forest": RandomForestClassifier(n_estimators=50, random_state=0),\n        "boosting": GradientBoostingClassifier(random_state=0),\n    }\n    aucs = {}\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n    return max(aucs, key=aucs.get)\n',
    walk: 'Every model sits in the same make_pipe wrapper, so the loop body is the same for all three. On the main split boosting wins; on the first 100 customers logistic regression wins. The winner depends on the data, so we compare instead of guessing.',
    complexity: 'O(n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-13', title: 'Cross-validated AUC',
    idea: 'One test split is one sample. cross_val_score(make_pipe(model), X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="roc_auc") fits the pipeline five times on fresh folds.',
    brief: 'make_pipe() is available; model is an unfitted classifier. Wrap it in make_pipe and run 5-fold stratified cross-validation on X and y (shuffle=True, random_state=0, scoring="roc_auc"). Return the mean of the five scores rounded to 3 places (a float).',
    fn: 'solution', sig: 'def solution(X, y, model)',
    starter: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    # your code here\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(X, y, GradientBoostingClassifier(random_state=0))', out: '0.914' }],
    tests: [
      { call: 'solution(X, y, GradientBoostingClassifier(random_state=0))', expect: '0.914' },
      { call: 'solution(X, y, LogisticRegression(max_iter=1000))', expect: '0.923', name: 'logistic regression' },
      { call: 'solution(X, y, DecisionTreeClassifier(max_depth=3, random_state=0))', expect: '0.789', name: 'a single tree' },
      { call: 'solution(X_train, y_train, LogisticRegression(max_iter=1000))', expect: '0.927', name: 'training rows only', hidden: true }
    ],
    hint: 'cross_val_score returns five numbers; return round(float(scores.mean()), 3).',
    solution: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    cv = StratifiedKFold(5, shuffle=True, random_state=0)\n    scores = cross_val_score(make_pipe(model), X, y, cv=cv, scoring="roc_auc")\n    return round(float(scores.mean()), 3)\n',
    walk: 'Under cross-validation logistic regression (0.923) beats boosting (0.914), the opposite of the single split in the last step. One split is partly luck. Passing the whole pipeline keeps the scaler inside each fold, so no fold leaks.',
    complexity: 'O(k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-14', title: 'Tune the forest with GridSearchCV',
    idea: 'GridSearchCV(pipe, {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc") tries each value with cross-validation. A pipeline step parameter is written step__param, so "model__max_depth" reaches the forest.',
    brief: 'make_pipe() is available. Build make_pipe(RandomForestClassifier(n_estimators=10, random_state=0)) and grid-search model__max_depth over [3, 6, None] with cv=3 and scoring="roc_auc" on the training rows. Return grid.best_params_ (a dict).',
    fn: 'solution', sig: 'def solution(X_train, y_train)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    # the step is named "model", so the key is "model__max_depth"\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(X_train, y_train)', out: '{"model__max_depth": 6}' }],
    tests: [
      { call: 'solution(X_train, y_train)', expect: '{"model__max_depth": 6}' },
      { call: 'list(solution(X_train, y_train))', expect: '["model__max_depth"]', name: 'the key names the step' },
      { call: 'solution(X, y)', expect: '{"model__max_depth": 6}', name: 'all rows' },
      { call: 'solution(X_tr2, y_tr2)', expect: '{"model__max_depth": None}', name: 'another split', hidden: true }
    ],
    hint: 'grid.fit(X_train, y_train), then return grid.best_params_.',
    solution: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    pipe = make_pipe(RandomForestClassifier(n_estimators=10, random_state=0))\n    grid = GridSearchCV(pipe, {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc")\n    grid.fit(X_train, y_train)\n    return grid.best_params_\n',
    walk: 'Three depths times three folds is nine fits, then one refit on all training rows. Step name, two underscores, parameter name is the rule for reaching inside a pipeline. max_depth=6 wins here, so the tuned forest is called TUNED from now on.',
    complexity: 'O(grid * k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-15', title: 'Feature names after preprocessing',
    idea: 'A fitted pipeline exposes its steps through pipe.named_steps. pipe.named_steps["prep"].get_feature_names_out() returns the column names after preprocessing, one-hot columns included.',
    brief: 'pipe is a fitted pipeline built with make_pipe; TUNED is the tuned forest fitted on the training rows. Return the output feature names of its "prep" step as a list of strings.',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'def solution(pipe):\n    # pipe.named_steps["prep"] is the ColumnTransformer\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED)', out: NAMES7 }],
    tests: [
      { call: 'solution(TUNED)', expect: NAMES7 },
      { call: 'len(solution(TUNED))', expect: '7', name: 'seven names' },
      { call: 'solution(LOGREG)', expect: NAMES7, name: 'logistic regression' },
      { call: 'solution(ONEPLAN)', expect: '["age", "tenure_months", "monthly_spend", "support_calls", "plan_basic"]', name: 'fitted on one plan only', hidden: true }
    ],
    hint: 'Wrap get_feature_names_out() in list().',
    solution: 'def solution(pipe):\n    names = pipe.named_steps["prep"].get_feature_names_out()\n    return list(names)\n',
    walk: 'The ColumnTransformer was built with verbose_feature_names_out=False, so the names are clean: age, tenure_months, plan_basic and so on. The four scaled columns come first, then one column per plan value. A pipeline fitted on one plan only has 5 names.',
    complexity: 'O(p)', capstone: false },

  { topic: 'capstone', id: 'capstone-16', title: 'Top features by importance',
    idea: 'pipe.named_steps["model"].feature_importances_ gives one number per preprocessed column, in the same order as the names. Put both in a Series and sort it.',
    brief: 'pipe is a fitted pipeline whose model has feature_importances_ (TUNED, for example). Build a Series of importances indexed by the feature names from the last step and sort it largest first. Return the top 3 names as a list of strings.',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'import pandas as pd\n\ndef solution(pipe):\n    # names = pipe.named_steps["prep"].get_feature_names_out()\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED)', out: '["tenure_months", "support_calls", "monthly_spend"]' }],
    tests: [
      { call: 'solution(TUNED)', expect: '["tenure_months", "support_calls", "monthly_spend"]' },
      { call: 'solution(TUNED2)', expect: '["tenure_months", "monthly_spend", "age"]', name: 'forest on another split' },
      { call: 'solution(TREE)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'a single tree' },
      { call: 'len(solution(TUNED))', expect: '3', name: 'exactly three names' },
      { call: 'solution(BOOST)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'gradient boosting', hidden: true }
    ],
    hint: 'pd.Series(imp, index=names).sort_values(ascending=False).index[:3], wrapped in list().',
    solution: 'import pandas as pd\n\ndef solution(pipe):\n    names = pipe.named_steps["prep"].get_feature_names_out()\n    imp = pipe.named_steps["model"].feature_importances_\n    table = pd.Series(imp, index=names).sort_values(ascending=False)\n    return list(table.index[:3])\n',
    walk: 'Tenure is by far the strongest signal, which matches how the data was made. The forest fitted on another split ranks age third instead of monthly_spend. Importances describe one fitted model, not a fixed truth.',
    complexity: 'O(p log p)', capstone: false },

  { topic: 'capstone', id: 'capstone-17', title: 'Predict with your own threshold',
    idea: 'predict uses a 0.5 cut on the churn probability. (proba >= t).astype(int) makes 0/1 labels with any cut t you choose.',
    brief: 'pipe is a fitted pipeline (TUNED, LOGREG or BOOST) and t a threshold between 0 and 1. Label a test row 1 when its churn probability is at least t. Return the recall of those labels, rounded to 2 places (a float).',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test, t)',
    starter: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test, t):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED, X_test, y_test, 0.5)', out: '0.64' }, { in: 'solution(TUNED, X_test, y_test, 0.4)', out: '0.82' }],
    tests: [
      { call: 'solution(TUNED, X_test, y_test, 0.5)', expect: '0.64' },
      { call: 'solution(TUNED, X_test, y_test, 0.4)', expect: '0.82', name: 'a lower cut' },
      { call: 'solution(LOGREG, X_test, y_test, 0.3)', expect: '0.91', name: 'logistic regression' },
      { call: 'solution(TUNED, X_test, y_test, 0.9)', expect: '0.0', name: 'nobody flagged' },
      { call: 'solution(BOOST, X_test, y_test, 0.75)', expect: '0.55', name: 'gradient boosting', hidden: true },
      { call: 'solution(TUNED, X_te2, y_te2, 0.75)', expect: '0.82', name: 'another split', hidden: true }
    ],
    hint: 'pred = (pipe.predict_proba(X_test)[:, 1] >= t).astype(int), then recall_score(y_test, pred).',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test, t):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    pred = (proba >= t).astype(int)\n    return round(float(recall_score(y_test, pred)), 2)\n',
    walk: 'At t=0.5 the forest catches 64% of churners; at 0.4 it catches 82%. A lower cut flags more customers, so recall goes up and precision goes down. The threshold is a business choice, not a model setting.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-18', title: 'Find the threshold for a recall target',
    idea: 'Try thresholds from high to low and stop at the first one whose recall reaches the target. That is the strictest cut that still meets the goal.',
    brief: 'pipe is a fitted pipeline. Try t = 0.95, 0.90, ..., 0.05 from high to low; at each one label rows with churn probability >= t as 1, as in the last step. Return (t, precision) for the first t with recall at least 0.75, both rounded to 2 places.',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.metrics import recall_score, precision_score\n\ndef solution(pipe, X_test, y_test):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED, X_test, y_test)', out: '(0.4, 0.82)' }],
    tests: [
      { call: 'solution(TUNED, X_test, y_test)', expect: '(0.4, 0.82)' },
      { call: 'solution(LOGREG, X_test, y_test)', expect: '(0.6, 0.9)', name: 'logistic regression' },
      { call: 'solution(LOGREG, X_te2, y_te2)', expect: '(0.5, 0.82)', name: 'another split' },
      { call: 'solution(LOGREG, X, y)', expect: '(0.5, 0.87)', name: 'all rows' },
      { call: 'solution(BOOST, X_test, y_test)', expect: '(0.4, 0.9)', name: 'gradient boosting', hidden: true },
      { call: 'solution(TUNED, X_te2, y_te2)', expect: '(0.75, 1.0)', name: 'forest on another split', hidden: true }
    ],
    hint: 'for k in range(19, 0, -1): t = k / 20; stop when recall_score(y_test, pred) >= 0.75.',
    solution: 'import numpy as np\nfrom sklearn.metrics import recall_score, precision_score\n\ndef solution(pipe, X_test, y_test):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    for k in range(19, 0, -1):\n        t = k / 20\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.75:\n            return (round(t, 2), round(float(precision_score(y_test, pred)), 2))\n',
    walk: 'Going from high to low, the first t that reaches the target keeps precision as high as possible. Using k / 20 avoids float drift from adding 0.05 over and over. Logistic regression can stay at 0.6 while the forest must drop to 0.4: the right cut belongs to the model.',
    complexity: 'O(t * n)', capstone: false },

  { topic: 'capstone', id: 'capstone-19', title: 'A predictions table',
    idea: 'Put the model output in a DataFrame indexed like X_new: pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index). The index keeps the customer ids attached.',
    brief: 'pipe is a fitted pipeline and X_new a feature frame. Return a DataFrame with the same index as X_new and two columns: churn_prob (the churn probability rounded to 3 places) and predicted (the 0/1 label from pipe.predict). Keep every row.',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    # pd.DataFrame({...}, index=X_new.index)\n    pass\n',
    setup: FULL + '\nTABLE = pd.DataFrame({"churn_prob": LOGREG.predict_proba(X_test)[:, 1].round(3), "predicted": LOGREG.predict(X_test)}, index=X_test.index)',
    examples: [{ in: 'solution(LOGREG, X_test).shape', out: '(38, 2)' }],
    tests: [
      { call: 'solution(LOGREG, X_test)', expect: 'TABLE' },
      { call: 'solution(LOGREG, X_test).shape', expect: '(38, 2)', name: 'one row per test customer' },
      { call: 'list(solution(LOGREG, X_test).columns)', expect: '["churn_prob", "predicted"]', name: 'column names' },
      { call: 'list(solution(LOGREG, X_test).index) == list(X_test.index)', expect: 'True', name: 'customer ids as the index' },
      { call: 'int(solution(LOGREG, X_test)["predicted"].sum())', expect: '10', name: 'customers flagged' },
      { call: 'int(solution(TUNED, X_test)["predicted"].sum())', expect: '8', name: 'tuned forest', hidden: true }
    ],
    hint: 'Pass index=X_new.index when you build the frame.',
    solution: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    proba = pipe.predict_proba(X_new)[:, 1]\n    return pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index)\n',
    walk: 'The index carries the customer ids, so every score stays attached to its customer. predicted is the 0.5-cut label; churn_prob says how sure the model is. The next step keeps only the riskiest rows.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-20', title: 'The five riskiest customers',
    idea: 'frame.nlargest(5, "churn_prob") returns the five rows with the highest churn_prob, highest first. It is a sort and a head in one call.',
    brief: 'pipe is a fitted pipeline and X_new a feature frame. Build the predictions table from the last step (churn_prob and predicted, indexed like X_new). Return only the 5 rows with the highest churn_prob, highest first.',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    # out = pd.DataFrame({"churn_prob": ..., "predicted": ...}, index=X_new.index)\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(LOGREG, X_test)', out: 'pd.DataFrame({"churn_prob": [0.918, 0.892, 0.865, 0.787, 0.697], "predicted": [1, 1, 1, 1, 1]}, index=[1000, 1064, 1107, 1096, 1073])' }],
    tests: [
      { call: 'solution(LOGREG, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.918, 0.892, 0.865, 0.787, 0.697], "predicted": [1, 1, 1, 1, 1]}, index=[1000, 1064, 1107, 1096, 1073])' },
      { call: 'solution(TUNED, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.889, 0.87, 0.844, 0.75, 0.734], "predicted": [1, 1, 1, 1, 1]}, index=[1096, 1000, 1102, 1043, 1107])', name: 'tuned forest' },
      { call: 'list(solution(LOGREG, X_test).columns)', expect: '["churn_prob", "predicted"]', name: 'column names' },
      { call: 'list(solution(LOGREG, X_test).index)', expect: '[1000, 1064, 1107, 1096, 1073]', name: 'customer ids as the index' },
      { call: 'solution(BOOST, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.991, 0.987, 0.981, 0.979, 0.961], "predicted": [1, 1, 1, 1, 1]}, index=[1107, 1096, 1043, 1064, 1102])', name: 'gradient boosting', hidden: true },
      { call: 'solution(LOGREG, X)', expect: 'pd.DataFrame({"churn_prob": [0.963, 0.946, 0.941, 0.928, 0.918], "predicted": [1, 1, 1, 1, 1]}, index=[1104, 1100, 1038, 1023, 1000])', name: 'every customer', hidden: true }
    ],
    hint: 'Build the frame, then return frame.nlargest(5, "churn_prob").',
    solution: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    proba = pipe.predict_proba(X_new)[:, 1]\n    out = pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index)\n    return out.nlargest(5, "churn_prob")\n',
    walk: 'nlargest sorts by churn_prob and keeps the top 5. Customer 1000 is at the top for logistic regression, and 1096 and 1107 appear in every list: the models agree on who is most at risk. This table is what a retention team acts on.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'capstone', id: 'capstone-21', title: 'Capstone: the whole project in one function',
    idea: 'Glue the steps into one function: split X and y, stratified split, loop over three pipelines, keep the best test AUC. Return a dict so every number has a name.',
    brief: 'df is the customer frame; make_pipe() is available. Split off churned as y, split train/test (test_size=0.25, random_state=0, stratify=y), fit make_pipe for "logreg" (LogisticRegression(max_iter=1000)), "forest" (RandomForestClassifier(n_estimators=50, random_state=0)) and "boosting" (GradientBoostingClassifier(random_state=0)), and keep the one with the highest test ROC AUC. Return {"auc": AUC rounded to 3, "recall": recall rounded to 2, "precision": precision rounded to 2, "best_model": its name}, with recall and precision from the best pipeline predict on the test rows.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score, recall_score, precision_score\n\ndef solution(df):\n    # split, loop over the three pipelines, keep the best by AUC\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(df)', out: '{"auc": 0.96, "recall": 0.55, "precision": 0.86, "best_model": "boosting"}' }],
    tests: [
      { call: 'solution(df)', expect: '{"auc": 0.96, "recall": 0.55, "precision": 0.86, "best_model": "boosting"}' },
      { call: 'sorted(solution(df).keys())', expect: '["auc", "best_model", "precision", "recall"]', name: 'returns the four keys' },
      { call: 'solution(df.iloc[:100])', expect: '{"auc": 1.0, "recall": 1.0, "precision": 1.0, "best_model": "logreg"}', name: 'first 100 customers' },
      { call: 'solution(df.iloc[-80:])', expect: '{"auc": 0.881, "recall": 0.67, "precision": 1.0, "best_model": "boosting"}', name: 'last 80 customers', hidden: true }
    ],
    hint: 'Keep the best (auc, name, pipe) while looping, then predict once with the best pipe.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score, recall_score, precision_score\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    models = {\n        "logreg": LogisticRegression(max_iter=1000),\n        "forest": RandomForestClassifier(n_estimators=50, random_state=0),\n        "boosting": GradientBoostingClassifier(random_state=0),\n    }\n    best_auc, best_name, best_pipe = -1.0, None, None\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        auc = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n        if auc > best_auc:\n            best_auc, best_name, best_pipe = auc, name, pipe\n    pred = best_pipe.predict(X_test)\n    return {\n        "auc": round(float(best_auc), 3),\n        "recall": round(float(recall_score(y_test, pred)), 2),\n        "precision": round(float(precision_score(y_test, pred)), 2),\n        "best_model": best_name,\n    }\n',
    walk: 'This is steps 01 to 12 glued together. Boosting has the best AUC (0.96) but at the 0.5 cut its recall is only 0.55, worse than logistic regression in step 08. AUC ranks customers well; the threshold is a separate choice, which is why step 18 exists.',
    complexity: 'O(n * trees)', capstone: true }

  );
})();
