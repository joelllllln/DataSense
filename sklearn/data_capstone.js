/* scikit-learn Trainer - topic "capstone": one customer-churn mini-project, one step per lesson. */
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
  var S_FIT = [
    'LOGREG = make_pipe(LogisticRegression(max_iter=1000)).fit(X_train, y_train)',
    'TUNED = make_pipe(RandomForestClassifier(n_estimators=100, max_depth=None, random_state=0)).fit(X_train, y_train)',
    'TUNED2 = make_pipe(RandomForestClassifier(n_estimators=100, max_depth=None, random_state=0)).fit(X_tr2, y_tr2)',
    'BOOST = make_pipe(GradientBoostingClassifier(random_state=0)).fit(X_train, y_train)',
    'TREE = make_pipe(DecisionTreeClassifier(max_depth=3, random_state=0)).fit(X_train, y_train)'
  ].join('\n');
  var BASE = S_DF + '\n' + S_SPLIT;
  var PREP = BASE + '\n' + S_PREP;
  var FULL = PREP + '\n' + S_MODELS + '\n' + S_FIT;
  var SIG4 = 'def solution(X_train, X_test, y_train, y_test)';

  window.LESSONS.push(

  { topic: 'capstone', id: 'capstone-01', title: 'Split features from the target',
    idea: 'A project starts by separating the inputs X from the target y. df.drop(columns="churned") gives X (every other column); df["churned"] gives y. On a 0/1 column, y.mean() is the share of ones, here the churn rate.',
    brief: 'df is the customer frame with columns age, tenure_months, monthly_spend, plan, support_calls and churned (0 or 1). Return a tuple (X.shape, rate): the shape of X (df without the churned column) and y.mean() rounded to 2 places.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: S_DF,
    examples: [{ in: 'solution(df)', out: '((150, 5), 0.3)' }],
    tests: [
      { call: 'solution(df)', expect: '((150, 5), 0.3)' },
      { call: 'solution(df.head(10))', expect: '((10, 5), 0.3)', name: 'first 10 customers' },
      { call: 'solution(df[df["churned"] == 0])', expect: '((105, 5), 0.0)', name: 'no churners' },
      { call: 'solution(df.iloc[:50])', expect: '((50, 5), 0.28)', name: 'first 50 customers', hidden: true }
    ],
    hint: 'X = df.drop(columns="churned"); y = df["churned"]; the rate is round(y.mean(), 2).',
    solution: 'import pandas as pd\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    return (X.shape, round(float(y.mean()), 2))\n',
    walk: 'drop(columns=...) returns a new frame without the target, so X keeps the five feature columns. y is a Series of 0 and 1, and the mean of a 0/1 column is the share of ones. About 30% of these customers churned: the classes are unbalanced, which matters later.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-02', title: 'A stratified train/test split',
    idea: 'train_test_split(X, y, test_size=0.25, random_state=0, stratify=y) keeps the churn rate the same in both halves. Without stratify a small test set can end up with too few churners to measure anything.',
    brief: 'Split df into X and y as before, then into train and test with test_size=0.25, random_state=0 and stratify=y. Return a tuple (train_rate, test_rate): the churn rate in y_train and in y_test, each rounded to 2 places.',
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
    hint: 'train_test_split returns four pieces in the order X_train, X_test, y_train, y_test; pass stratify=y.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return (round(float(y_train.mean()), 2), round(float(y_test.mean()), 2))\n',
    walk: 'stratify=y tells the splitter to copy the class mix of y into both parts, so 30% churn in the whole frame becomes about 30% in train and in test. random_state=0 makes the same split every run. From now on the project works on this split.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-03', title: 'A baseline with DummyClassifier',
    idea: 'Before any real model, measure a baseline. DummyClassifier(strategy="most_frequent") always predicts the majority class; .score(X_test, y_test) gives its accuracy. Every real model must beat this number, or it has learned nothing.',
    brief: 'X_train, X_test, y_train, y_test come from the stratified split. Fit a DummyClassifier with strategy="most_frequent" on the training data and return its test accuracy rounded to 2 places (a float).',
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
    hint: 'DummyClassifier(strategy="most_frequent").fit(X_train, y_train).score(X_test, y_test).',
    solution: 'from sklearn.dummy import DummyClassifier\n\n' + SIG4 + ':\n    dummy = DummyClassifier(strategy="most_frequent")\n    dummy.fit(X_train, y_train)\n    return round(float(dummy.score(X_test, y_test)), 2)\n',
    walk: 'The majority class is "did not churn", so the dummy predicts 0 for everyone and is right about 71% of the time. That is why accuracy alone is a weak metric here: a model that never finds a churner still scores 0.71. Keep this number; the real models must beat it.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-04', title: 'Preprocess columns with ColumnTransformer',
    idea: 'Numeric and text columns need different treatment. ColumnTransformer([("num", StandardScaler(), num_cols), ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"])], verbose_feature_names_out=False) scales the numbers and one-hot encodes plan in one object. verbose_feature_names_out=False keeps output names short (plan_basic, not cat__plan_basic).',
    brief: 'X is the feature frame. Build the ColumnTransformer: StandardScaler on age, tenure_months, monthly_spend and support_calls; OneHotEncoder(handle_unknown="ignore") on plan; verbose_feature_names_out=False. Fit-transform X and return the shape of the result (a tuple).',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(X)', out: '(150, 7)' }],
    tests: [
      { call: 'solution(X)', expect: '(150, 7)' },
      { call: 'solution(X_train)', expect: '(112, 7)', name: 'training rows' },
      { call: 'solution(X[X["plan"] == "basic"])', expect: '(67, 5)', name: 'one plan only' },
      { call: 'solution(X.head(1))', expect: '(1, 5)', name: 'one row' },
      { call: 'solution(X_test)', expect: '(38, 7)', name: 'test rows', hidden: true }
    ],
    hint: 'Each entry of the list is (name, transformer, list_of_columns); then prep.fit_transform(X).shape.',
    solution: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndef solution(X):\n    num_cols = ["age", "tenure_months", "monthly_spend", "support_calls"]\n    prep = ColumnTransformer([\n        ("num", StandardScaler(), num_cols),\n        ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]),\n    ], verbose_feature_names_out=False)\n    return prep.fit_transform(X).shape\n',
    walk: 'Four scaled numeric columns plus one column per plan value (basic, plus, pro) make 7 output columns. When a frame holds only one plan value, the encoder makes one column, so the width drops to 5. handle_unknown="ignore" means a plan never seen in training becomes all zeros instead of an error. The next steps call this object make_prep().',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-05', title: 'Pipeline: preprocessing plus a model',
    idea: 'Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))]) chains the ColumnTransformer and the model. pipe.fit(X_train, y_train) fits both in order; pipe.score(X_test, y_test) transforms the test rows the same way and returns accuracy. make_prep() is defined for you: it returns a fresh ColumnTransformer from the last step.',
    brief: 'Build a Pipeline with two steps named "prep" (make_prep()) and "model" (LogisticRegression(max_iter=1000)). Fit it on the training data and return the test accuracy rounded to 2 places (a float).',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    # make_prep() returns the ColumnTransformer from step 04\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '0.92' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '0.92' },
      { call: 'solution(X_train, X_test, y_train, y_test) > 0.71', expect: 'True', name: 'beats the baseline' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '0.87', name: 'another split' },
      { call: 'solution(X, X, y, y)', expect: '0.89', name: 'fit and score on all rows' },
      { call: 'solution(X, X_test, y, y_test)', expect: '0.92', name: 'train on everything', hidden: true }
    ],
    hint: 'pipe = Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))]); pipe.fit(...); pipe.score(...).',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.linear_model import LogisticRegression\n\n' + SIG4 + ':\n    pipe = Pipeline([("prep", make_prep()), ("model", LogisticRegression(max_iter=1000))])\n    pipe.fit(X_train, y_train)\n    return round(float(pipe.score(X_test, y_test)), 2)\n',
    walk: 'The pipeline fits the scaler and encoder on the training rows only, then fits the model on the transformed rows. At score time it applies the same fitted transforms to the test rows, so there is no leak. 0.92 clearly beats the 0.71 baseline. From here on make_pipe(model) builds this pipeline for any model.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-06', title: 'Recall and precision for the churn class',
    idea: 'With 30% churn, accuracy hides what matters. recall_score(y_test, pred) is the share of real churners we caught; precision_score(y_test, pred) is the share of flagged customers who really churn. Both treat label 1 as the positive class by default. make_pipe(model) is now defined for you: Pipeline([("prep", make_prep()), ("model", model)]).',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on the training data and predict the test rows. Return a tuple (recall, precision) for the churn class (label 1), each rounded to 2 places.',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\n\n' + SIG4 + ':\n    # pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pass\n',
    setup: PREP,
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '(0.82, 0.9)' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '(0.82, 0.9)' },
      { call: 'solution(X, X, y, y)', expect: '(0.73, 0.87)', name: 'fit and score on all rows' },
      { call: 'len(solution(X_train, X_test, y_train, y_test))', expect: '2', name: 'two numbers' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '(0.73, 0.8)', name: 'another split', hidden: true }
    ],
    hint: 'pred = pipe.predict(X_test); then recall_score(y_test, pred) and precision_score(y_test, pred).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score, precision_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    pred = pipe.predict(X_test)\n    return (round(float(recall_score(y_test, pred)), 2), round(float(precision_score(y_test, pred)), 2))\n',
    walk: 'Of the 11 churners in the test set the model catches 9 (recall 0.82), and 9 of the 10 customers it flags really churn (precision 0.9). Both scores are about the positive class, so they are the numbers a retention team cares about. Accuracy would hide a model that quietly misses most churners.',
    complexity: 'O(n)', capstone: false },

  { topic: 'capstone', id: 'capstone-07', title: 'ROC AUC from predicted probabilities',
    idea: 'roc_auc_score(y_test, proba) needs probabilities, not labels: pipe.predict_proba(X_test)[:, 1] is the churn probability of each row. AUC is 0.5 for random guessing and 1.0 for a perfect ranking, and it does not depend on any threshold.',
    brief: 'Fit make_pipe(LogisticRegression(max_iter=1000)) on the training data. Return the ROC AUC on the test rows, rounded to 3 places (a float).',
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
    hint: 'Column 1 of predict_proba is the probability of class 1; pass it as the second argument of roc_auc_score.',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    pipe = make_pipe(LogisticRegression(max_iter=1000))\n    pipe.fit(X_train, y_train)\n    proba = pipe.predict_proba(X_test)[:, 1]\n    return round(float(roc_auc_score(y_test, proba)), 3)\n',
    walk: 'AUC asks: if I pick a random churner and a random non-churner, how often does the model give the churner the higher probability? 0.923 means almost always. Because it only looks at the ordering, flipping the labels gives exactly 1 - 0.923. AUC is the metric we will use to compare models.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'capstone', id: 'capstone-08', title: 'Compare models in a loop',
    idea: 'Keep candidate models in a dict and loop over it: for name, model in models.items(): fit make_pipe(model), compute the test AUC, store it under name. max(aucs, key=aucs.get) returns the key with the highest value.',
    brief: 'Compare three pipelines on the test rows by ROC AUC: "logreg" = LogisticRegression(max_iter=1000), "forest" = RandomForestClassifier(n_estimators=100, random_state=0), "boosting" = GradientBoostingClassifier(random_state=0). Return the name (a string) of the model with the highest AUC.',
    fn: 'solution', sig: SIG4,
    starter: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    # models = {"logreg": ..., "forest": ..., "boosting": ...}\n    pass\n',
    setup: PREP + '\nXh_train, Xh_test, yh_train, yh_test = train_test_split(X.iloc[:100], y.iloc[:100], test_size=0.25, random_state=0, stratify=y.iloc[:100])',
    examples: [{ in: 'solution(X_train, X_test, y_train, y_test)', out: '"boosting"' }],
    tests: [
      { call: 'solution(X_train, X_test, y_train, y_test)', expect: '"boosting"' },
      { call: 'solution(Xh_train, Xh_test, yh_train, yh_test)', expect: '"logreg"', name: 'first 100 customers' },
      { call: 'solution(X_train, X_test, y_train, y_test) in ["logreg", "forest", "boosting"]', expect: 'True', name: 'one of the three names' },
      { call: 'solution(X_tr2, X_te2, y_tr2, y_te2)', expect: '"boosting"', name: 'another split', hidden: true },
      { call: 'solution(X_test, X_train, y_test, y_train)', expect: '"logreg"', name: 'train on the small part', hidden: true }
    ],
    hint: 'Fill a dict aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1]) inside the loop, then return max(aucs, key=aucs.get).',
    solution: 'from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n\n' + SIG4 + ':\n    models = {\n        "logreg": LogisticRegression(max_iter=1000),\n        "forest": RandomForestClassifier(n_estimators=100, random_state=0),\n        "boosting": GradientBoostingClassifier(random_state=0),\n    }\n    aucs = {}\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        aucs[name] = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n    return max(aucs, key=aucs.get)\n',
    walk: 'Because every model sits in the same make_pipe wrapper, the loop body is identical for all three. On the main split boosting wins (0.96 against 0.95 for the forest and 0.92 for logistic regression); on the small 100-customer frame the simple model wins. The winner depends on the data, which is exactly why we compare instead of guessing.',
    complexity: 'O(n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-09', title: 'Cross-validated AUC',
    idea: 'One test split is one sample. cross_val_score(make_pipe(model), X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="roc_auc") fits the whole pipeline five times on fresh folds, so preprocessing never sees the held-out rows. The mean of the five scores is a steadier estimate.',
    brief: 'model is an unfitted classifier. Wrap it in make_pipe and return the mean 5-fold stratified ROC AUC on X and y (StratifiedKFold with shuffle=True and random_state=0), rounded to 3 places.',
    fn: 'solution', sig: 'def solution(X, y, model)',
    starter: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    # your code here\n    pass\n',
    setup: PREP + '\n' + S_MODELS,
    examples: [{ in: 'solution(X, y, GradientBoostingClassifier(random_state=0))', out: '0.914' }],
    tests: [
      { call: 'solution(X, y, GradientBoostingClassifier(random_state=0))', expect: '0.914' },
      { call: 'solution(X, y, LogisticRegression(max_iter=1000))', expect: '0.923', name: 'logistic regression' },
      { call: 'solution(X, y, DecisionTreeClassifier(max_depth=3, random_state=0))', expect: '0.789', name: 'a single tree' },
      { call: 'solution(X, y, RandomForestClassifier(n_estimators=50, random_state=0))', expect: '0.917', name: 'random forest', hidden: true }
    ],
    hint: 'cross_val_score returns an array of five scores; return round(float(scores.mean()), 3).',
    solution: 'from sklearn.model_selection import cross_val_score, StratifiedKFold\n\ndef solution(X, y, model):\n    cv = StratifiedKFold(5, shuffle=True, random_state=0)\n    scores = cross_val_score(make_pipe(model), X, y, cv=cv, scoring="roc_auc")\n    return round(float(scores.mean()), 3)\n',
    walk: 'Under cross-validation the three models are much closer (0.923, 0.917, 0.914) than on the single test split, where boosting looked clearly best. The split in step 08 was partly luck. Passing the pipeline, not the bare model, keeps the scaler inside each fold. StratifiedKFold keeps the churn rate equal in every fold.',
    complexity: 'O(k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-10', title: 'Tune the forest with GridSearchCV',
    idea: 'GridSearchCV(pipe, {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc") tries every value with cross-validation and refits the best one. Parameters of a pipeline step are written step__param, so "model__max_depth" reaches the forest inside the pipeline. .best_params_ is a dict.',
    brief: 'Build make_pipe(RandomForestClassifier(n_estimators=50, random_state=0)). Grid-search model__max_depth over [3, 6, None] with cv=3 and scoring="roc_auc" on the training data. Return best_params_ (a dict).',
    fn: 'solution', sig: 'def solution(X_train, y_train)',
    starter: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    # the step is named "model", so the key is "model__max_depth"\n    pass\n',
    setup: PREP + '\n' + S_MODELS,
    examples: [{ in: 'solution(X_train, y_train)', out: '{"model__max_depth": None}' }],
    tests: [
      { call: 'solution(X_train, y_train)', expect: '{"model__max_depth": None}' },
      { call: 'list(solution(X_train, y_train))', expect: '["model__max_depth"]', name: 'the key names the step' },
      { call: 'solution(X, y)', expect: '{"model__max_depth": None}', name: 'all rows' },
      { call: 'solution(X_tr2, y_tr2)', expect: '{"model__max_depth": None}', name: 'another split', hidden: true }
    ],
    hint: 'grid = GridSearchCV(make_pipe(forest), {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc"); grid.fit(X_train, y_train); grid.best_params_.',
    solution: 'from sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\ndef solution(X_train, y_train):\n    pipe = make_pipe(RandomForestClassifier(n_estimators=50, random_state=0))\n    grid = GridSearchCV(pipe, {"model__max_depth": [3, 6, None]}, cv=3, scoring="roc_auc")\n    grid.fit(X_train, y_train)\n    return grid.best_params_\n',
    walk: 'Three depths times three folds is nine fits, then one refit on all training rows. The double underscore is the rule for reaching inside a pipeline: step name, two underscores, parameter name. Here unlimited depth (None) wins, so the tuned forest is RandomForestClassifier(n_estimators=100, max_depth=None, random_state=0); the next steps call it TUNED.',
    complexity: 'O(grid * k * n * trees)', capstone: false },

  { topic: 'capstone', id: 'capstone-11', title: 'Feature importance with real names',
    idea: 'A fitted pipeline exposes its steps through pipe.named_steps. pipe.named_steps["prep"].get_feature_names_out() gives the column names after preprocessing; pipe.named_steps["model"].feature_importances_ gives one number per column in the same order. Put them in a Series and sort.',
    brief: 'pipe is a fitted pipeline whose model has feature_importances_ (TUNED is the tuned forest from the last step, fitted on the training data). Build a Series of importances indexed by the output feature names, sort it from largest to smallest, and return the top 3 names as a list of strings.',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'import pandas as pd\n\ndef solution(pipe):\n    # names = pipe.named_steps["prep"].get_feature_names_out()\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED)', out: '["tenure_months", "monthly_spend", "support_calls"]' }],
    tests: [
      { call: 'solution(TUNED)', expect: '["tenure_months", "monthly_spend", "support_calls"]' },
      { call: 'solution(TUNED2)', expect: '["tenure_months", "monthly_spend", "age"]', name: 'forest on another split' },
      { call: 'solution(TREE)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'a single tree' },
      { call: 'len(solution(TUNED))', expect: '3', name: 'exactly three names' },
      { call: 'solution(BOOST)', expect: '["tenure_months", "support_calls", "plan_basic"]', name: 'gradient boosting', hidden: true }
    ],
    hint: 'pd.Series(importances, index=names).sort_values(ascending=False).index[:3] gives the names; wrap in list().',
    solution: 'import pandas as pd\n\ndef solution(pipe):\n    names = pipe.named_steps["prep"].get_feature_names_out()\n    imp = pipe.named_steps["model"].feature_importances_\n    table = pd.Series(imp, index=names).sort_values(ascending=False)\n    return list(table.index[:3])\n',
    walk: 'Because the ColumnTransformer was built with verbose_feature_names_out=False, the names are clean: tenure_months, plan_basic and so on. Tenure is by far the strongest signal, which matches how the data was made. Trees and boosting rank support_calls higher than the forest does, so importances describe the model, not only the data.',
    complexity: 'O(p log p)', capstone: false },

  { topic: 'capstone', id: 'capstone-12', title: 'Pick a threshold for recall',
    idea: 'predict uses a 0.5 cut on the churn probability. Any other cut works too: (proba >= t).astype(int). A lower t catches more churners (higher recall) but flags more loyal customers (lower precision). Try thresholds from high to low and stop at the first one that meets the recall target.',
    brief: 'pipe is a fitted pipeline. Get the churn probabilities for X_test. Try the thresholds 0.95, 0.90, ..., 0.05 (step 0.05) from high to low; at each one, label rows with probability >= t as churners. Return a tuple (t, precision) for the first t whose recall is at least 0.75, with t and precision rounded to 2 places.',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test)',
    starter: 'import numpy as np\nfrom sklearn.metrics import recall_score, precision_score\n\ndef solution(pipe, X_test, y_test):\n    # proba = pipe.predict_proba(X_test)[:, 1]\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(TUNED, X_test, y_test)', out: '(0.5, 0.9)' }],
    tests: [
      { call: 'solution(TUNED, X_test, y_test)', expect: '(0.5, 0.9)' },
      { call: 'solution(LOGREG, X_test, y_test)', expect: '(0.6, 0.9)', name: 'logistic regression' },
      { call: 'solution(LOGREG, X_te2, y_te2)', expect: '(0.5, 0.82)', name: 'another split' },
      { call: 'solution(LOGREG, X, y)', expect: '(0.5, 0.87)', name: 'all rows' },
      { call: 'solution(BOOST, X_test, y_test)', expect: '(0.4, 0.9)', name: 'gradient boosting', hidden: true },
      { call: 'solution(TUNED, X_te2, y_te2)', expect: '(0.75, 1.0)', name: 'forest on another split', hidden: true }
    ],
    hint: 'for k in range(19, 0, -1): t = k / 20; pred = (proba >= t).astype(int); check recall_score(y_test, pred) >= 0.75.',
    solution: 'import numpy as np\nfrom sklearn.metrics import recall_score, precision_score\n\ndef solution(pipe, X_test, y_test):\n    proba = pipe.predict_proba(X_test)[:, 1]\n    for k in range(19, 0, -1):\n        t = k / 20\n        pred = (proba >= t).astype(int)\n        if recall_score(y_test, pred) >= 0.75:\n            return (round(t, 2), round(float(precision_score(y_test, pred)), 2))\n',
    walk: 'Going from high to low, the first threshold that reaches the recall target is the strictest one that does, so it keeps precision as high as possible. Using k / 20 instead of adding 0.05 in a loop avoids float drift. The forest needs t = 0.5, logistic regression can stay at 0.6, and boosting must drop to 0.4: the right cut belongs to the model, not to the problem.',
    complexity: 'O(t * n)', capstone: false },

  { topic: 'capstone', id: 'capstone-13', title: 'A predictions table for the business',
    idea: 'The output of a churn project is a table people can act on. Build a DataFrame indexed like X_new with churn_prob = pipe.predict_proba(X_new)[:, 1].round(3) and predicted = pipe.predict(X_new). frame.nlargest(5, "churn_prob") returns the five rows with the highest probability, highest first.',
    brief: 'pipe is a fitted pipeline and X_new a feature frame. Return a DataFrame with the same index as X_new (the customer ids) and two columns: churn_prob (the churn probability rounded to 3 places) and predicted (the 0/1 label from pipe.predict). Keep only the 5 riskiest rows, highest churn_prob first.',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    # pd.DataFrame({...}, index=X_new.index)\n    pass\n',
    setup: FULL,
    examples: [{ in: 'solution(LOGREG, X_test)', out: 'pd.DataFrame({"churn_prob": [0.918, 0.892, 0.865, 0.787, 0.697], "predicted": [1, 1, 1, 1, 1]}, index=[1000, 1064, 1107, 1096, 1073])' }],
    tests: [
      { call: 'solution(LOGREG, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.918, 0.892, 0.865, 0.787, 0.697], "predicted": [1, 1, 1, 1, 1]}, index=[1000, 1064, 1107, 1096, 1073])' },
      { call: 'solution(TUNED, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.89, 0.86, 0.79, 0.76, 0.7], "predicted": [1, 1, 1, 1, 1]}, index=[1096, 1000, 1102, 1043, 1107])', name: 'tuned forest' },
      { call: 'list(solution(LOGREG, X_test).columns)', expect: '["churn_prob", "predicted"]', name: 'column names' },
      { call: 'list(solution(LOGREG, X_test).index)', expect: '[1000, 1064, 1107, 1096, 1073]', name: 'customer ids as the index' },
      { call: 'solution(BOOST, X_test)', expect: 'pd.DataFrame({"churn_prob": [0.991, 0.987, 0.981, 0.979, 0.961], "predicted": [1, 1, 1, 1, 1]}, index=[1107, 1096, 1043, 1064, 1102])', name: 'gradient boosting', hidden: true },
      { call: 'solution(LOGREG, X)', expect: 'pd.DataFrame({"churn_prob": [0.963, 0.946, 0.941, 0.928, 0.918], "predicted": [1, 1, 1, 1, 1]}, index=[1104, 1100, 1038, 1023, 1000])', name: 'every customer', hidden: true }
    ],
    hint: 'Build the frame with index=X_new.index, then return frame.nlargest(5, "churn_prob").',
    solution: 'import pandas as pd\n\ndef solution(pipe, X_new):\n    proba = pipe.predict_proba(X_new)[:, 1]\n    out = pd.DataFrame({"churn_prob": proba.round(3), "predicted": pipe.predict(X_new)}, index=X_new.index)\n    return out.nlargest(5, "churn_prob")\n',
    walk: 'Passing index=X_new.index keeps the customer ids attached to the scores, so the table can be handed to the retention team as is. nlargest sorts by churn_prob and keeps the top 5, highest first. Customer 1000 is at the top for logistic regression, and 1096 and 1107 appear in every list: the models agree on who is most at risk.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'capstone', id: 'capstone-14', title: 'Capstone: the whole churn project in one function',
    idea: 'Everything in one place: split X and y, stratified train/test split, loop over three pipelines, keep the one with the best test AUC, then report recall and precision of its default predictions. Return a dict so every number has a name.',
    brief: 'df is the customer frame. Split off churned as y; split into train and test (test_size=0.25, random_state=0, stratify=y); fit make_pipe for "logreg" (LogisticRegression(max_iter=1000)), "forest" (RandomForestClassifier(n_estimators=100, random_state=0)) and "boosting" (GradientBoostingClassifier(random_state=0)); keep the one with the highest test ROC AUC. Return {"auc": its AUC rounded to 3, "recall": recall rounded to 2, "precision": precision rounded to 2, "best_model": its name}, where recall and precision come from the best pipeline predict on the test rows.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score, recall_score, precision_score\n\ndef solution(df):\n    # split, loop over the three pipelines, keep the best by AUC\n    pass\n',
    setup: PREP + '\n' + S_MODELS,
    examples: [{ in: 'solution(df)', out: '{"auc": 0.96, "recall": 0.55, "precision": 0.86, "best_model": "boosting"}' }],
    tests: [
      { call: 'solution(df)', expect: '{"auc": 0.96, "recall": 0.55, "precision": 0.86, "best_model": "boosting"}' },
      { call: 'sorted(solution(df))', expect: '["auc", "best_model", "precision", "recall"]', name: 'the four keys' },
      { call: 'solution(df.sort_values("age"))', expect: '{"auc": 0.973, "recall": 0.82, "precision": 0.9, "best_model": "logreg"}', name: 'rows in another order' },
      { call: 'solution(df.iloc[:100])', expect: '{"auc": 1.0, "recall": 1.0, "precision": 1.0, "best_model": "logreg"}', name: 'first 100 customers' },
      { call: 'solution(df.iloc[-80:])', expect: '{"auc": 0.881, "recall": 0.67, "precision": 1.0, "best_model": "boosting"}', name: 'last 80 customers', hidden: true }
    ],
    hint: 'Keep the best (auc, name, pipe) while looping; after the loop call pipe.predict(X_test) once for recall and precision.',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score, recall_score, precision_score\n\ndef solution(df):\n    X = df.drop(columns="churned")\n    y = df["churned"]\n    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    models = {\n        "logreg": LogisticRegression(max_iter=1000),\n        "forest": RandomForestClassifier(n_estimators=100, random_state=0),\n        "boosting": GradientBoostingClassifier(random_state=0),\n    }\n    best_auc, best_name, best_pipe = -1.0, None, None\n    for name, model in models.items():\n        pipe = make_pipe(model)\n        pipe.fit(X_train, y_train)\n        auc = roc_auc_score(y_test, pipe.predict_proba(X_test)[:, 1])\n        if auc > best_auc:\n            best_auc, best_name, best_pipe = auc, name, pipe\n    pred = best_pipe.predict(X_test)\n    return {\n        "auc": round(float(best_auc), 3),\n        "recall": round(float(recall_score(y_test, pred)), 2),\n        "precision": round(float(precision_score(y_test, pred)), 2),\n        "best_model": best_name,\n    }\n',
    walk: 'This is steps 01, 02, 05, 06, 07 and 08 glued together. Note the twist: boosting has the best AUC (0.96) but at the default 0.5 cut its recall is only 0.55, worse than logistic regression in step 06. AUC ranks customers well; which threshold you then use is a separate decision, which is why step 12 exists. A real project would end with step 12 and the table from step 13.',
    complexity: 'O(n * trees)', capstone: true }

  );
})();
