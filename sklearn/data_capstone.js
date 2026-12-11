/* scikit-learn Trainer - topic "capstone": one customer-churn mini-project, one small step per lesson (23 lessons). */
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
  var NUMLINE = '    num_cols = ["age", "tenure_months", "monthly_spend", "support_calls"]\n';
  var MODELDICT = '    models = {\n        "logreg": LogisticRegression(max_iter=1000),\n        "forest": RandomForestClassifier(n_estimators=50, random_state=0),\n        "boosting": GradientBoostingClassifier(random_state=0),\n    }\n';
  var IMP3 = 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n';

  window.LESSONS.push(

  { topic: 'capstone', id: 'capstone-01', title: 'Drop the target to get X',
    idea: 'df.drop(columns="churned") returns every other column. That frame is X, the features.',
    brief: 'Drop the churned column from df to get X. Return X.shape (tuple).',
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
    hint: 'df.drop(columns="churned").shape',
    solution: 'import pandas as pd\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    return X.shape\n',
    walk: 'drop gives a new frame without churned. The row count does not change. X is what the model learns from.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-02', title: 'The target y and the churn rate',
    idea: 'y = df["churned"] is a Series of 0 and 1. The mean of a 0/1 column is the share of ones.',
    brief: 'Take the churned column of df as y. Return y.mean() rounded to 2 (float). This is the churn rate.',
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
    hint: 'round(float(df["churned"].mean()), 2)',
    walk: 'Each 1 is a customer who left. About 30% churned, so the classes are unbalanced. This matters later.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    y = df["churned"]\n    return round(float(y.mean()), 2)\n',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-03', title: 'A train/test split',
    idea: 'train_test_split(X, y, test_size=0.25, random_state=0) cuts X and y into a train part and a test part.',
    brief: 'Make X and y from df. Split them with test_size=0.25 and random_state=0. Return the number of test rows (int).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    # X = df.drop(columns="churned"); y = df["churned"]\n    # your code here\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '38' }],
    tests: [
      { call: 'solution(df)', expect: '38' },
      { call: 'solution(df.head(40))', expect: '10', name: 'small frame' },
      { call: 'solution(df.iloc[:50])', expect: '13', name: 'a quarter, rounded up' },
      { call: 'solution(df.iloc[50:])', expect: '25', name: 'last 100 customers', hidden: true },
      { call: 'type(solution(df)) is int', expect: 'True', name: 'returns a Python int', hidden: true }
    ],
    hint: 'X_train, X_test, y_train, y_test = train_test_split(...)',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n    return len(X_test)\n',
    walk: 'test_size=0.25 puts a quarter of the rows in test, rounded up. random_state=0 gives the same split every run.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-04', title: 'Stratify the split by y',
    idea: 'Add stratify=y to train_test_split. It keeps the churn rate the same in train and in test.',
    brief: 'Make X and y from df. Split with test_size=0.25, random_state=0, stratify=y. Return the churn rate of y_test, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    # X = df.drop(columns="churned"); y = df["churned"]\n    # your code here\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '0.29' }],
    tests: [
      { call: 'solution(df)', expect: '0.29' },
      { call: 'solution(df.head(40))', expect: '0.3', name: 'small frame' },
      { call: 'solution(df[df["churned"] == 0])', expect: '0.0', name: 'no churners' },
      { call: 'solution(df.iloc[:100])', expect: '0.28', name: 'first 100 customers', hidden: true },
      { call: 'solution(df.iloc[:50])', expect: '0.31', name: 'first 50 customers', hidden: true }
    ],
    hint: 'round(float(y_test.mean()), 2)',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return round(float(y_test.mean()), 2)\n',
    walk: 'stratify=y copies the class mix of y into both parts. Without it, the test part can get too many or too few churners.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-05', title: 'A baseline with DummyClassifier',
    idea: 'DummyClassifier(strategy="most_frequent") always predicts the most common class. It gives a score to beat.',
    brief: 'Fit DummyClassifier(strategy="most_frequent") on the train rows. Return its test accuracy, rounded to 2 (float).',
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
    hint: 'dummy.fit(X_train, y_train), then dummy.score(X_test, y_test)',
    solution: 'from sklearn.dummy import DummyClassifier\n\n' + SIG4 + ':\n    dummy = DummyClassifier(strategy="most_frequent")\n    dummy.fit(X_train, y_train)\n    return round(float(dummy.score(X_test, y_test)), 2)\n',
    walk: 'Most customers stay, so the dummy predicts 0 for all. It finds no churner yet scores 0.71. A real model must beat that.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-06', title: 'Scale the number columns',
    idea: 'ColumnTransformer([("num", StandardScaler(), num_cols)]) scales only num_cols. Columns not listed are dropped.',
    brief: 'Build a ColumnTransformer that applies StandardScaler to num_cols (in the starter). Return prep.fit_transform(X) (array).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n' + NUMLINE + '    # your code here\n    pass\n',
    setup: BASE + '\nfrom sklearn.preprocessing import StandardScaler\nSCALED = StandardScaler().fit_transform(X[["age", "tenure_months", "monthly_spend", "support_calls"]])',
    examples: [{ in: 'solution(X).shape', out: '(150, 4)' }],
    tests: [
      { call: 'solution(X).shape', expect: '(150, 4)' },
      { call: 'solution(X)', expect: 'SCALED', name: 'scaled values' },
      { call: 'solution(X_train).shape', expect: '(112, 4)', name: 'training rows' },
      { call: 'solution(X.head(1)).round(2).tolist()', expect: '[[0.0, 0.0, 0.0, 0.0]]', name: 'one row' },
      { call: 'solution(X_test).shape', expect: '(38, 4)', name: 'test rows', hidden: true }
    ],
    hint: 'ColumnTransformer([("num", StandardScaler(), num_cols)])',
    solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n' + NUMLINE + '    prep = ColumnTransformer([("num", StandardScaler(), num_cols)])\n    return prep.fit_transform(X)\n',
    walk: 'Each column gets mean 0 and spread 1, so spend does not drown out calls. plan is text, so it is left out for now.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-07', title: 'Add one-hot encoding for plan',
    idea: 'Add ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]). It turns plan into one 0/1 column per value.',
    brief: 'Add the OneHotEncoder entry for plan to the ColumnTransformer from the last step. Return the shape of prep.fit_transform(X) (tuple).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n' + NUMLINE + '    # ("num", StandardScaler(), num_cols) is the first entry\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X)', out: '(150, 7)' }],
    tests: [
      { call: 'solution(X)', expect: '(150, 7)' },
      { call: 'solution(X_train)', expect: '(112, 7)', name: 'training rows' },
      { call: 'solution(X[X["plan"] == "basic"])', expect: '(67, 5)', name: 'one plan only' },
      { call: 'solution(X.head(1))', expect: '(1, 5)', name: 'one row' },
      { call: 'solution(X_test)', expect: '(38, 7)', name: 'test rows', hidden: true }
    ],
    hint: 'Two tuples in the list, then prep.fit_transform(X).shape',
    solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n' + NUMLINE + '    prep = ColumnTransformer([\n        ("num", StandardScaler(), num_cols),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]),\n    ])\n    return prep.fit_transform(X).shape\n',
    walk: 'Four scaled columns plus one per plan value (basic, plus, pro) make 7. From here on, make_prep() builds this for you.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-08', title: 'Pipeline: prep plus a model',
    idea: 'A Pipeline runs its steps in order: first the prep, then the model. pipe.fit fits both.',
    brief: 'Build Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))]). Fit on train. Return test accuracy, rounded to 2 (float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    # make_prep() returns the ColumnTransformer from the last step\n    # your code here\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.92' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.92' },
      { call: 'solution(X_train, X_test, y_train, y_test) > 0.71', expect: 'True', name: 'beats the baseline' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.87', name: 'another split' },
      { call: 'solution(X, X, y, y)', expect: '0.89', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.92', name: 'train on everything', hidden: true }
    ],
    hint: 'pipe.fit(X_train, y_train), then pipe.score(X_test, y_test)',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    pipe = Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))])\n    pipe.fit(X_train, y_train)\n    return round(float(pipe.score(X_test, y_test)), 2)\n',
    walk: 'fit learns the prep from the train rows only. score reuses it on the test rows. From here on, make_pipe(model) builds this.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-09', title: 'Recall for the churn class',
    idea: 'recall_score(y_test, pred) is the share of real churners the model caught. Accuracy hides missed churners.',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on train. Predict the test rows. Return the recall, rounded to 2 (float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\n' + SIG4 + ':\n    # make_pipe(model) = Pipeline([("prep", make_prep()), ("model", model)])\n    # your code here\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.82' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.82' },
      { call: 'solution(X, X, y, y)', expect: '0.73', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.82', name: 'train on everything' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.73', name: 'another split', hidden: true }
    ],
    hint: 'recall_score(y_test, pipe.predict(X_test))',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return round(float(recall_score(y_test, pred)), 2)\n',
    walk: 'Recall looks only at the customers who really left: how many did we flag? A retention team cares about it most.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-10', title: 'Precision for the churn class',
    idea: 'precision_score(y_test, pred) is the share of flagged customers who really churned.',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on train. Predict the test rows. Return the precision, rounded to 2 (float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score\n\n' + SIG4 + ':\n    # pred = pipe.predict(X_test)\n    # your code here\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.9' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.9' },
      { call: 'solution(X, X, y, y)', expect: '0.87', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.9', name: 'train on everything' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.8', name: 'another split', hidden: true }
    ],
    hint: 'precision_score(y_test, pipe.predict(X_test))',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import precision_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return round(float(precision_score(y_test, pred)), 2)\n',
    walk: 'Low precision means many false alarms. Flag more people and recall rises but precision falls, so keep both in view.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-11', title: 'Churn probability with predict_proba',
    idea: 'pipe.predict_proba(X_test) has one column per class. Column [:, 1] is the churn probability.',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on train. Return the churn probability of each test row (1-D array).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    # pipe = make_pipe(LogisticRegression(max_iter=1000))\n    # your code here\n    pass\n',
    setup: LOGSET,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test).shape', out: '(38,)' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test).shape', expect: '(38,)' },
      { call: 'solution(X_train, X_test, y_train, y_test).round(3)', expect: 'LOGREG.predict_proba(X_test)[:, 1].round(3)', name: 'the probabilities' },
      { call: 'round(float(solution(X_train, X_test, y_train, y_test).max()), 3)', expect: '0.918', name: 'highest probability' },
      { call: 'float(solution(X_train, X_test, y_train, y_test).min()) >= 0', expect: 'True', name: 'no negative values' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2).round(3)', expect: 'LOGREG2.predict_proba(X_te2)[:, 1].round(3)', name: 'another split', hidden: true }
    ],
    hint: 'pipe.predict_proba(X_test)[:, 1]',
    solution: 'from sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    return pipe.predict_proba(X_test)[:, 1]\n',
    walk: 'predict cuts this number at 0.5. The probability itself says how sure the model is.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-12', title: 'ROC AUC from the probabilities',
    idea: 'roc_auc_score(y_test, proba) scores probabilities, not labels. 0.5 is guessing. 1.0 is a perfect ranking.',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on train. Return the ROC AUC of the test churn probabilities, rounded to 3 (float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    # your code here\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.923' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.923' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.929', name: 'another split' },
      { call: 'solution(X, X, y, y)', expect: '0.941', name: 'fit and score on all rows' },
      { call: 'solution(X_train, X_test, y_train, 1 - y_test)', expect: '0.077', name: 'flipped test labels', hidden: true }
    ],
    hint: 'roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    proba = pipe.predict_proba(X_test)[:, 1]\n    return round(float(roc_auc_score(y_test, proba)), 3)\n',
    walk: 'AUC is how often a random churner gets a higher probability than a random stayer. It needs no threshold.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'capstone', id: 'capstone-13', title: 'Compare models in a loop',
    idea: 'Loop over a dict of models and store each test AUC by name. max(aucs, key=aucs.get) gives the best name.',
    brief: 'Fit make_pipe(model) on train for each model in the starter dict. Return the name with the highest test ROC AUC (str).',
    fn: 'solution', sig: SIG4,
    starter: IMP3 + '\n' + SIG4 + ':\n' + MODELDICT + '    # your code here\n    pass\n',
    setup: PREP + '\nXh_train, Xh_test, yh_train, yh_test = train_test_split(X.iloc[:100], y.iloc[:100], test_size=0.25, random_state=0, stratify=y.iloc[:100])',
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '"boosting"' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '"boosting"' },
      { call: 'solution(Xh_train, Xh_test, yh_train, yh_test)', expect: '"logreg"', name: 'first 100 customers' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '"boosting"', name: 'another split', hidden: true },
      { call: 'solution(X_test, X_train, y_test, y_train)', expect: '"logreg"', name: 'train on the small part', hidden: true }
    ],
    hint: 'aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])',
    solution: IMP3 + '\n' + SIG4 + ':\n' + MODELDICT + '    aucs = {}\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n    return max(aucs, key=aucs.get)\n',
    walk: 'Every model sits in the same make_pipe, so the loop body is the same. The winner changes with the data, so compare, do not guess.',
    complexity: 'O(n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-14', title: 'Cross-validated AUC',
    idea: 'One test split is partly luck. cross_val_score fits and scores the pipeline on several folds.',
    brief: 'Run cross_val_score on make_pipe(model), X and y, with the starter cv and scoring="roc_auc". Return the mean score, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(X, y, model)',
    starter: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    cv = StratifiedKFold(5, shuffle=True, random_state=0)\n    # your code here\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(X, y, GradientBoostingClassifier(random_state=0))', out: '0.914' }],
    tests: [
      { call: 'solution(X, y, GradientBoostingClassifier(random_state=0))', expect: '0.914' },
      { call: 'solution(X, y, LogisticRegression(max_iter=1000))', expect: '0.923', name: 'logistic regression' },
      { call: 'solution(X, y, DecisionTreeClassifier(max_depth=3, random_state=0))', expect: '0.789', name: 'a single tree' },
      { call: 'solution(X_train, y_train, LogisticRegression(max_iter=1000))', expect: '0.927', name: 'training rows only', hidden: true }
    ],
    hint: 'round(float(scores.mean()), 3)',
    solution: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    cv = StratifiedKFold(5, shuffle=True, random_state=0)\n    scores = cross_val_score(make_pipe(model), X, y, cv=cv, scoring="roc_auc")\n    return round(float(scores.mean()), 3)\n',
    walk: 'The whole pipeline is refit in each fold, so the scaler never sees that fold\'s test rows. Nothing leaks.',
    complexity: 'O(k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-15', title: 'Tune the forest with GridSearchCV',
    idea: 'GridSearchCV tries each parameter value with cross-validation. Pipeline parameters are named step__param.',
    brief: 'Grid-search pipe over model__max_depth in [3, 6, None], with cv=3 and scoring="roc_auc". Fit on train. Return grid.best_params_ (dict).',
    fn: 'solution', sig: 'def solution(X_train, y_train)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    pipe = make_pipe(RandomForestClassifier(n_estimators=10, random_state=0))\n    # your code here\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(X_train, y_train)', out: '{"model__max_depth": 6}' }],
    tests: [
      { call: 'solution(X_train, y_train)', expect: '{"model__max_depth": 6}' },
      { call: 'list(solution(X_train, y_train))', expect: '["model__max_depth"]', name: 'the key names the step' },
      { call: 'solution(X, y)', expect: '{"model__max_depth": 6}', name: 'all rows' },
      { call: 'solution(X_tr2, y_tr2)', expect: '{"model__max_depth": None}', name: 'another split', hidden: true }
    ],
    hint: 'grid.fit(X_train, y_train), then grid.best_params_',
    solution: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    pipe = make_pipe(RandomForestClassifier(n_estimators=10, random_state=0))\n    grid = GridSearchCV(pipe, {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc")\n    grid.fit(X_train, y_train)\n    return grid.best_params_\n',
    walk: 'Step name, two underscores, parameter name: "model__max_depth" reaches the forest inside the pipeline.',
    complexity: 'O(grid * k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-16', title: 'Feature names after preprocessing',
    idea: 'pipe.named_steps["prep"] is the fitted ColumnTransformer. Its .get_feature_names_out() gives the output column names.',
    brief: 'pipe is a fitted make_pipe pipeline. Return the output feature names of its "prep" step (list of str).',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'def solution(pipe):\n    # pipe.named_steps["prep"] is the ColumnTransformer\n    # your code here\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED)', out: NAMES7 }],
    tests: [
      { call: 'solution(TUNED)', expect: NAMES7 },
      { call: 'len(solution(TUNED))', expect: '7', name: 'seven names' },
      { call: 'solution(LOGREG)', expect: NAMES7, name: 'logistic regression' },
      { call: 'solution(ONEPLAN)', expect: '["age", "tenure_months", "monthly_spend", "support_calls", "plan_basic"]', name: 'fitted on one plan only', hidden: true }
    ],
    hint: 'list(pipe.named_steps["prep"].get_feature_names_out())',
    solution: 'def solution(pipe):\n    names = pipe.named_steps["prep"].get_feature_names_out()\n    return list(names)\n',
    walk: 'make_prep sets verbose_feature_names_out=False, so the names stay short. Scaled columns come first, then one per plan value.',
    complexity: 'O(p)', capstone: false },

  { topic: 'capstone', id: 'capstone-17', title: 'Top features by importance',
    idea: 'pipe.named_steps["model"].feature_importances_ has one number per column, in the same order as the names.',
    brief: 'pipe is a fitted pipeline with a tree model. Return the 3 feature names with the highest importance, largest first (list of str).',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'import pandas as pd\n\ndef solution(pipe):\n    # names = pipe.named_steps["prep"].get_feature_names_out()\n    # your code here\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED)', out: '["tenure_months", "support_calls", "monthly_spend"]' }],
    tests: [
      { call: 'solution(TUNED)', expect: '["tenure_months", "support_calls", "monthly_spend"]' },
      { call: 'solution(TUNED2)', expect: '["tenure_months", "monthly_spend", "age"]', name: 'forest on another split' },
      { call: 'solution(TREE)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'a single tree' },
      { call: 'len(solution(TUNED))', expect: '3', name: 'exactly three names' },
      { call: 'solution(BOOST)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'gradient boosting', hidden: true }
    ],
    hint: 'pd.Series(imp, index=names).sort_values(ascending=False)',
    solution: 'import pandas as pd\n\ndef solution(pipe):\n    names = pipe.named_steps["prep"].get_feature_names_out()\n    imp = pipe.named_steps["model"].feature_importances_\n    table = pd.Series(imp, index=names).sort_values(ascending=False)\n    return list(table.index[:3])\n',
    walk: 'Tenure is the strongest signal, which matches how the data was made. Importances describe one fitted model, not a fixed truth.',
    complexity: 'O(p log p)', capstone: false },

  { topic: 'capstone', id: 'capstone-18', title: 'Predict with your own threshold',
    idea: 'predict cuts the churn probability at 0.5. (proba >= t).astype(int) makes 0/1 labels with any cut t.',
    brief: 'Label a test row 1 when its churn probability is at least t. Return the recall of those labels, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test, t)',
    starter: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test, t):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    # your code here\n    pass\n',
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
    hint: 'pred = (pipe.predict_proba(X_test)[:, 1] >= t).astype(int)',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test, t):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    pred = (proba >= t).astype(int)\n    return round(float(recall_score(y_test, pred)), 2)\n',
    walk: 'A lower cut flags more customers, so recall goes up. The cut is a business choice, not a model setting.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-19', title: 'Find the cut for a recall target',
    idea: 'Try cuts from high to low. The first one whose recall reaches the target is the strictest cut that meets it.',
    brief: 'Try t = 0.95, 0.90, ..., 0.05. Label rows with churn probability >= t as 1. Return the first t with recall >= 0.75, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test)',
    starter: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    # your code here\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED, X_test, y_test)', out: '0.4' }],
    tests: [
      { call: 'solution(TUNED, X_test, y_test)', expect: '0.4' },
      { call: 'solution(LOGREG, X_test, y_test)', expect: '0.6', name: 'logistic regression' },
      { call: 'solution(LOGREG, X_te2, y_te2)', expect: '0.5', name: 'another split' },
      { call: 'solution(LOGREG, X, y)', expect: '0.5', name: 'all rows' },
      { call: 'solution(BOOST, X_test, y_test)', expect: '0.4', name: 'gradient boosting', hidden: true },
      { call: 'solution(TUNED, X_te2, y_te2)', expect: '0.75', name: 'forest on another split', hidden: true }
    ],
    hint: 'for k in range(19, 0, -1): t = k / 20',
    solution: 'from sklearn.metrics import recall_score\n\ndef solution(pipe, X_test, y_test):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    for k in range(19, 0, -1):\n        t = k / 20\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.75:\n            return round(t, 2)\n',
    walk: 'Going from high to low keeps the cut as strict as it can be. k / 20 avoids the float drift of adding 0.05 again and again.',
    complexity: 'O(t * n)', capstone: false },

  { topic: 'capstone', id: 'capstone-20', title: 'Precision at your cut',
    idea: 'A lower cut catches more churners but also flags more stayers. Precision at that cut shows the cost.',
    brief: 'Label a test row 1 when its churn probability is at least t. Return the precision of those labels, rounded to 2 (float).',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test, t)',
    starter: 'from sklearn.metrics import precision_score\n\ndef solution(pipe, X_test, y_test, t):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    # your code here\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED, X_test, y_test, 0.4)', out: '0.82' }],
    tests: [
      { call: 'solution(TUNED, X_test, y_test, 0.4)', expect: '0.82' },
      { call: 'solution(LOGREG, X_test, y_test, 0.6)', expect: '0.9', name: 'logistic regression' },
      { call: 'solution(LOGREG, X_te2, y_te2, 0.5)', expect: '0.82', name: 'another split' },
      { call: 'solution(LOGREG, X, y, 0.5)', expect: '0.87', name: 'all rows' },
      { call: 'solution(BOOST, X_test, y_test, 0.4)', expect: '0.9', name: 'gradient boosting', hidden: true },
      { call: 'solution(TUNED, X_te2, y_te2, 0.75)', expect: '1.0', name: 'forest on another split', hidden: true }
    ],
    hint: 'precision_score(y_test, (proba >= t).astype(int))',
    solution: 'from sklearn.metrics import precision_score\n\ndef solution(pipe, X_test, y_test, t):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    pred = (proba >= t).astype(int)\n    return round(float(precision_score(y_test, pred)), 2)\n',
    walk: 'Precision is the share of flagged rows that really churned. Check it at the cut you picked for recall in the last step.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-21', title: 'A predictions table',
    idea: 'Build a DataFrame with index=X_new.index. The index keeps each score next to its customer id.',
    brief: 'Return a DataFrame indexed like X_new with columns churn_prob (churn probability, rounded to 3) and predicted (from pipe.predict).',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    # pd.DataFrame({...}, index=X_new.index)\n    # your code here\n    pass\n',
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
    hint: 'pd.DataFrame({"churn_prob": ..., "predicted": ...}, index=X_new.index)',
    solution: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    proba = pipe.predict_proba(X_new)[:, 1]\n    return pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index)\n',
    walk: 'The index carries the customer ids. predicted is the 0.5-cut label, and churn_prob says how sure the model is.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-22', title: 'The five riskiest customers',
    idea: 'frame.nlargest(5, "churn_prob") returns the 5 rows with the highest churn_prob, highest first.',
    brief: 'Build the predictions table from the last step. Return its 5 rows with the highest churn_prob, highest first (DataFrame).',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    # out = pd.DataFrame({"churn_prob": ..., "predicted": ...}, index=X_new.index)\n    # your code here\n    pass\n',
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
    hint: 'out.nlargest(5, "churn_prob")',
    solution: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    proba = pipe.predict_proba(X_new)[:, 1]\n    out = pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index)\n    return out.nlargest(5, "churn_prob")\n',
    walk: 'nlargest is a sort and a head in one call. This short list is what a retention team acts on.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'capstone', id: 'capstone-23', title: 'Capstone: the whole project',
    idea: 'Glue the steps together: make X and y, split, fit three pipelines, keep the best test AUC.',
    brief: 'Make X and y from df and split them as the starter says. Fit make_pipe(model) for each starter model. Return the best test ROC AUC, rounded to 3 (float).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n' + IMP3 + '\ndef solution(df):\n    # split: test_size=0.25, random_state=0, stratify=y\n' + MODELDICT + '    # your code here\n    pass\n',
    setup: MODELS,
    examples: [{ in: 'solution(df)', out: '0.96' }],
    tests: [
      { call: 'solution(df)', expect: '0.96' },
      { call: 'solution(df.iloc[:100])', expect: '1.0', name: 'first 100 customers' },
      { call: 'solution(df.iloc[:120])', expect: '0.899', name: 'first 120 customers' },
      { call: 'solution(df.iloc[-80:])', expect: '0.881', name: 'last 80 customers', hidden: true },
      { call: 'solution(df.iloc[50:])', expect: '0.963', name: 'last 100 customers', hidden: true }
    ],
    hint: 'Store each test AUC in a dict, then take max(aucs.values()).',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n' + IMP3 + '\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n' + MODELDICT + '    aucs = {}\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n    return round(float(max(aucs.values())), 3)\n',
    walk: 'This is the whole project in one function. AUC ranks customers well. The cut for who to flag is a separate choice.',
    complexity: 'O(n * trees)', capstone: true }

  );
})();
