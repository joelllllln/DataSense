/* scikit-learn Trainer — topic "prep": Scalers, encoders & pipelines (24 lessons, one library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  // Numbers to scale. X: two rows, two columns (mean [2, 20], spread [1, 10]). XB: other data for hidden tests.
  var NUM = 'from sklearn.preprocessing import StandardScaler, MinMaxScaler\n' +
    'from sklearn.compose import ColumnTransformer\n' +
    'X = np.array([[1.0, 10.0], [3.0, 30.0]])\n' +
    'X_new = np.array([[5.0, 0.0]])\n' +
    'X_scaled = np.array([[-1.0, -1.0], [1.0, 1.0]])\n' +
    'ZERO = np.array([[0.0, 0.0]])\n' +
    'XS = np.array([[2.0], [6.0]])\n' +
    'X3 = np.array([[0.0], [5.0], [10.0]])\n' +
    'rng = np.random.default_rng(0)\n' +
    'XB = rng.normal(50, 10, size=(40, 3))\n' +
    'XB_new = rng.normal(50, 10, size=(5, 3))\n' +
    'SCALER = StandardScaler().fit(X)\n' +
    'SCALER_S = StandardScaler().fit(XS)\n' +
    'SCALER_B = StandardScaler().fit(XB)\n';

  // Columns of words, ready-made (each inner list is one row).
  var WORDS = 'from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder, LabelEncoder\n' +
    'colors = [["red"], ["blue"], ["red"]]\n' +
    'new_colors = [["green"], ["red"]]\n' +
    'sizes = [["small"], ["large"], ["medium"]]\n' +
    'pets = ["cat", "dog", "cat"]\n' +
    'WORDS = [["b"], ["a"], ["c"], ["a"]]\n' +
    'SHOP = [["red", "S"], ["blue", "M"], ["red", "M"]]\n' +
    'ENC = OneHotEncoder(sparse_output=False).fit(colors)\n' +
    'ENC_W = OneHotEncoder(sparse_output=False).fit(WORDS)\n' +
    'ENC_SHOP = OneHotEncoder(sparse_output=False).fit(SHOP)\n';

  // A tiny two-class problem (big numbers in column 1) plus a bigger one for hidden tests.
  var PIPE = 'from sklearn.preprocessing import StandardScaler, OneHotEncoder\n' +
    'from sklearn.pipeline import Pipeline, make_pipeline\n' +
    'from sklearn.linear_model import LogisticRegression\n' +
    'from sklearn.datasets import make_classification\n' +
    'from sklearn.model_selection import train_test_split\n' +
    'X = np.array([[1, 100], [2, 200], [3, 300], [10, 1000], [11, 1100], [12, 1200]], dtype=float)\n' +
    'y = np.array([0, 0, 0, 1, 1, 1])\n' +
    'X_new = np.array([[0.0, 0.0], [20.0, 2000.0]])\n' +
    'X_test = np.array([[2, 250], [5, 500], [8, 800], [11, 1000]], dtype=float)\n' +
    'y_test = np.array([0, 0, 0, 1])\n' +
    'XB, yB = make_classification(n_samples=100, n_features=4, random_state=0)\n' +
    'XB_train, XB_test, yB_train, yB_test = train_test_split(XB, yB, random_state=0)\n' +
    'PIPE = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]).fit(X, y)\n' +
    'PIPE_B = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())]).fit(XB_train, yB_train)\n';

  // Words in, words out: does the weather mean we play?
  var PLAY = 'from sklearn.preprocessing import OneHotEncoder\n' +
    'from sklearn.pipeline import make_pipeline\n' +
    'from sklearn.linear_model import LogisticRegression\n' +
    'weather = [["sun"], ["rain"], ["sun"], ["snow"], ["rain"], ["sun"]]\n' +
    'play = ["yes", "no", "yes", "no", "no", "yes"]\n' +
    'new_weather = [["rain"], ["sun"]]\n' +
    'PETS = [["cat"], ["dog"], ["fish"], ["cat"], ["dog"], ["fish"], ["cat"], ["dog"]]\n' +
    'PET_Y = [1, 0, 0, 1, 0, 0, 1, 0]\n' +
    'def REF(words, y, new_words):\n' +
    '    return make_pipeline(OneHotEncoder(handle_unknown="ignore"), LogisticRegression()).fit(words, y).predict(new_words)\n';

  var PIPE_IMPORTS = 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\n';
  var MAKE_IMPORTS = 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\n';
  var CT_IMPORTS = 'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler\n\n';

  window.LESSONS.push(

  { topic: 'prep', id: 'prep-01', title: 'StandardScaler',
    idea: 'StandardScaler is a tool that rescales numbers. You make it and fit it, just like a model.',
    brief: 'Make a StandardScaler called scaler and fit it on X. Return scaler.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    # scaler = ...\n    # fit it on X\n    return scaler\n',
    setup: NUM,
    examples: [{ in: 'solution(X)', out: 'StandardScaler()' }],
    tests: [
      { call: 'solution(X)', expect: 'StandardScaler()' },
      { call: 'hasattr(solution(X), "mean_")', expect: 'True', name: 'it is fitted' },
      { call: 'solution(X).n_features_in_', expect: '2', name: 'it saw 2 columns' },
      { call: 'solution(XB).mean_', expect: 'SCALER_B.mean_', name: 'other data', hidden: true },
      { call: 'solution(X3).n_features_in_', expect: '1', name: 'one column', hidden: true }
    ],
    hint: 'scaler = StandardScaler(), then scaler.fit(X)',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    scaler = StandardScaler()\n    scaler.fit(X)\n    return scaler\n',
    walk: 'fit looks at X and remembers the numbers it needs. X itself is not changed.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-02', title: 'mean_ holds the means',
    idea: 'After fit, scaler.mean_ holds the mean of each column: one number per column.',
    brief: 'scaler is already fitted. Save its column means in a variable called means. Return means.',
    fn: 'solution', sig: 'def solution(scaler)',
    starter: 'def solution(scaler):\n    # means = ...\n    return means\n',
    setup: NUM,
    examples: [{ in: 'solution(SCALER)', out: '[2.0, 20.0]' }],
    tests: [
      { call: 'solution(SCALER)', expect: '[2.0, 20.0]' },
      { call: 'solution(SCALER_S)', expect: '[4.0]', name: 'one column' },
      { call: 'solution(SCALER_B)', expect: 'SCALER_B.mean_', name: 'other data', hidden: true },
      { call: 'len(solution(SCALER_B))', expect: '3', name: 'one mean per column', hidden: true }
    ],
    hint: 'means = scaler.mean_',
    solution: 'def solution(scaler):\n    means = scaler.mean_\n    return means\n',
    walk: 'Names that end in _ are learned by fit. mean_ is what the scaler takes away.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-03', title: 'scale_ holds the spread',
    idea: 'scaler.scale_ holds the spread (standard deviation) of each column.',
    brief: 'scaler is already fitted. Save its spreads in a variable called spread. Return spread.',
    fn: 'solution', sig: 'def solution(scaler)',
    starter: 'def solution(scaler):\n    # spread = ...\n    return spread\n',
    setup: NUM,
    examples: [{ in: 'solution(SCALER)', out: '[1.0, 10.0]' }],
    tests: [
      { call: 'solution(SCALER)', expect: '[1.0, 10.0]' },
      { call: 'solution(SCALER_S)', expect: '[2.0]', name: 'one column' },
      { call: 'solution(SCALER_B)', expect: 'SCALER_B.scale_', name: 'other data', hidden: true },
      { call: 'len(solution(SCALER_B))', expect: '3', name: 'one spread per column', hidden: true }
    ],
    hint: 'spread = scaler.scale_',
    solution: 'def solution(scaler):\n    spread = scaler.scale_\n    return spread\n',
    walk: 'The scaler takes away mean_, then divides by scale_.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-04', title: 'transform rescales',
    idea: 'scaler.transform(X_new) rescales rows with the mean and spread that fit learned.',
    brief: 'scaler is already fitted. Transform X_new and save it as X_scaled. Return X_scaled.',
    fn: 'solution', sig: 'def solution(scaler, X_new)',
    starter: 'def solution(scaler, X_new):\n    # X_scaled = ...\n    return X_scaled\n',
    setup: NUM,
    examples: [{ in: 'solution(SCALER, X_new)', out: '[[3.0, -2.0]]' }],
    tests: [
      { call: 'solution(SCALER, X_new)', expect: '[[3.0, -2.0]]' },
      { call: 'solution(SCALER, X)', expect: '[[-1.0, -1.0], [1.0, 1.0]]', name: 'the rows it was fitted on' },
      { call: 'solution(SCALER_B, XB_new)', expect: 'SCALER_B.transform(XB_new)', name: 'other data', hidden: true },
      { call: 'solution(SCALER_B, XB_new).shape', expect: '(5, 3)', name: 'same shape as X_new', hidden: true }
    ],
    hint: 'X_scaled = scaler.transform(X_new)',
    solution: 'def solution(scaler, X_new):\n    X_scaled = scaler.transform(X_new)\n    return X_scaled\n',
    walk: 'Each value becomes (x - mean) / spread. New rows use the numbers from fit.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-05', title: 'fit_transform does both',
    idea: 'scaler.fit_transform(X) fits and transforms in one step. Use it on the training data.',
    brief: 'scaler is made for you. Use fit_transform on X and save the result as X_scaled. Return X_scaled.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    scaler = StandardScaler()\n    # X_scaled = ...\n    return X_scaled\n',
    setup: NUM,
    examples: [{ in: 'solution(X)', out: '[[-1.0, -1.0], [1.0, 1.0]]' }],
    tests: [
      { call: 'solution(X)', expect: '[[-1.0, -1.0], [1.0, 1.0]]' },
      { call: 'solution(XS)', expect: '[[-1.0], [1.0]]', name: 'one column' },
      { call: 'solution(XB)', expect: 'StandardScaler().fit_transform(XB)', name: 'other data', hidden: true },
      { call: 'solution(XB).shape', expect: '(40, 3)', name: 'same shape as X', hidden: true }
    ],
    hint: 'X_scaled = scaler.fit_transform(X)',
    solution: 'from sklearn.preprocessing import StandardScaler\n\ndef solution(X):\n    scaler = StandardScaler()\n    X_scaled = scaler.fit_transform(X)\n    return X_scaled\n',
    walk: 'It is fit, then transform, in one call. For test data use plain transform.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-06', title: 'inverse_transform goes back',
    idea: 'scaler.inverse_transform undoes the scaling and gives back the old numbers.',
    brief: 'scaler is already fitted. Undo the scaling of X_scaled and save it as X_back. Return X_back.',
    fn: 'solution', sig: 'def solution(scaler, X_scaled)',
    starter: 'def solution(scaler, X_scaled):\n    # X_back = ...\n    return X_back\n',
    setup: NUM,
    examples: [{ in: 'solution(SCALER, X_scaled)', out: '[[1.0, 10.0], [3.0, 30.0]]' }],
    tests: [
      { call: 'solution(SCALER, X_scaled)', expect: '[[1.0, 10.0], [3.0, 30.0]]' },
      { call: 'solution(SCALER, ZERO)', expect: '[[2.0, 20.0]]', name: '0 goes back to the mean' },
      { call: 'solution(SCALER_B, SCALER_B.transform(XB))', expect: 'XB', name: 'a round trip', hidden: true },
      { call: 'solution(SCALER_B, XB_new)', expect: 'SCALER_B.inverse_transform(XB_new)', name: 'other data', hidden: true }
    ],
    hint: 'X_back = scaler.inverse_transform(X_scaled)',
    solution: 'def solution(scaler, X_scaled):\n    X_back = scaler.inverse_transform(X_scaled)\n    return X_back\n',
    walk: 'It multiplies by scale_ and adds mean_. Handy to read results in the old units.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-07', title: 'MinMaxScaler: 0 to 1',
    idea: 'MinMaxScaler squeezes each column into 0 to 1. The smallest value becomes 0.',
    brief: 'Make a MinMaxScaler called scaler. The fit_transform line is given. Return X_scaled.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    # scaler = ...\n    X_scaled = scaler.fit_transform(X)\n    return X_scaled\n',
    setup: NUM,
    examples: [{ in: 'solution(X3)', out: '[[0.0], [0.5], [1.0]]' }],
    tests: [
      { call: 'solution(X3)', expect: '[[0.0], [0.5], [1.0]]' },
      { call: 'solution(X)', expect: '[[0.0, 0.0], [1.0, 1.0]]', name: 'two columns' },
      { call: 'solution(XB)', expect: 'MinMaxScaler().fit_transform(XB)', name: 'other data', hidden: true },
      { call: 'solution(XB).max()', expect: '1.0', name: 'top value is 1', hidden: true }
    ],
    hint: 'scaler = MinMaxScaler()',
    solution: 'from sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    scaler = MinMaxScaler()\n    X_scaled = scaler.fit_transform(X)\n    return X_scaled\n',
    walk: 'Each value becomes (x - min) / (max - min), so the biggest value becomes 1.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-08', title: 'feature_range',
    idea: 'MinMaxScaler(feature_range=(-1, 1)) squeezes values into -1 to 1 instead.',
    brief: 'Make a MinMaxScaler with feature_range=(-1, 1), called scaler. Return X_scaled.',
    fn: 'solution', sig: 'def solution(X)',
    starter: 'from sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    # scaler = ...\n    X_scaled = scaler.fit_transform(X)\n    return X_scaled\n',
    setup: NUM,
    examples: [{ in: 'solution(X3)', out: '[[-1.0], [0.0], [1.0]]' }],
    tests: [
      { call: 'solution(X3)', expect: '[[-1.0], [0.0], [1.0]]' },
      { call: 'solution(X)', expect: '[[-1.0, -1.0], [1.0, 1.0]]', name: 'two columns' },
      { call: 'solution(XB)', expect: 'MinMaxScaler(feature_range=(-1, 1)).fit_transform(XB)', name: 'other data', hidden: true },
      { call: 'solution(XB).min()', expect: '-1.0', name: 'lowest value is -1', hidden: true }
    ],
    hint: 'scaler = MinMaxScaler(feature_range=(-1, 1))',
    solution: 'from sklearn.preprocessing import MinMaxScaler\n\ndef solution(X):\n    scaler = MinMaxScaler(feature_range=(-1, 1))\n    X_scaled = scaler.fit_transform(X)\n    return X_scaled\n',
    walk: 'Settings go inside the brackets when you make the object. The rest stays the same.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-09', title: 'OneHotEncoder',
    idea: 'OneHotEncoder makes one 0/1 column per word. sparse_output=False gives a plain array.',
    brief: 'Make OneHotEncoder(sparse_output=False) and save it as enc. The fit_transform line is given. Return out.',
    fn: 'solution', sig: 'def solution(colors)',
    starter: 'from sklearn.preprocessing import OneHotEncoder\n\ndef solution(colors):\n    # enc = ...\n    out = enc.fit_transform(colors)\n    return out\n',
    setup: WORDS,
    examples: [{ in: 'solution(colors)', out: '[[0.0, 1.0], [1.0, 0.0], [0.0, 1.0]]' }],
    tests: [
      { call: 'solution(colors)', expect: '[[0.0, 1.0], [1.0, 0.0], [0.0, 1.0]]' },
      { call: 'solution(WORDS).shape', expect: '(4, 3)', name: '3 words, 3 columns' },
      { call: 'solution(WORDS)', expect: 'OneHotEncoder(sparse_output=False).fit_transform(WORDS)', name: 'other words', hidden: true },
      { call: 'type(solution(colors)).__name__', expect: '"ndarray"', name: 'a plain array', hidden: true }
    ],
    hint: 'enc = OneHotEncoder(sparse_output=False)',
    solution: 'from sklearn.preprocessing import OneHotEncoder\n\ndef solution(colors):\n    enc = OneHotEncoder(sparse_output=False)\n    out = enc.fit_transform(colors)\n    return out\n',
    walk: 'The columns are in A-Z order: blue, then red. A 1 marks the word in that row.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-10', title: 'categories_ lists the words',
    idea: 'After fit, enc.categories_ lists the words it found in each column, in A-Z order.',
    brief: 'enc is already fitted. Save its categories_ in a variable called cats. Return cats.',
    fn: 'solution', sig: 'def solution(enc)',
    starter: 'def solution(enc):\n    # cats = ...\n    return cats\n',
    setup: WORDS,
    examples: [{ in: 'solution(ENC)', out: '[["blue", "red"]]' }],
    tests: [
      { call: 'solution(ENC)', expect: '[["blue", "red"]]' },
      { call: 'solution(ENC_W)', expect: '[["a", "b", "c"]]', name: 'other words' },
      { call: 'len(solution(ENC_SHOP))', expect: '2', name: 'two columns, two lists', hidden: true },
      { call: 'solution(ENC_SHOP)[1]', expect: '["M", "S"]', name: 'the second column', hidden: true }
    ],
    hint: 'cats = enc.categories_',
    solution: 'def solution(enc):\n    cats = enc.categories_\n    return cats\n',
    walk: 'categories_ is a list with one entry per input column. It tells you the column order.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-11', title: 'get_feature_names_out',
    idea: 'enc.get_feature_names_out() names each new column, like x0_red: column 0, word red.',
    brief: 'enc is already fitted. Get the new column names and save them as names. Return names.',
    fn: 'solution', sig: 'def solution(enc)',
    starter: 'def solution(enc):\n    # names = ...\n    return names\n',
    setup: WORDS,
    examples: [{ in: 'solution(ENC)', out: '["x0_blue", "x0_red"]' }],
    tests: [
      { call: 'solution(ENC)', expect: '["x0_blue", "x0_red"]' },
      { call: 'solution(ENC_W)', expect: '["x0_a", "x0_b", "x0_c"]', name: 'other words' },
      { call: 'solution(ENC_SHOP)', expect: '["x0_blue", "x0_red", "x1_M", "x1_S"]', name: 'two columns', hidden: true },
      { call: 'len(solution(ENC_SHOP))', expect: '4', name: 'one name per new column', hidden: true }
    ],
    hint: 'names = enc.get_feature_names_out()',
    solution: 'def solution(enc):\n    names = enc.get_feature_names_out()\n    return names\n',
    walk: 'It is a method, so it needs brackets. The names match the order of the 0/1 columns.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-12', title: 'handle_unknown="ignore"',
    idea: 'A word not seen in fit makes transform fail. handle_unknown="ignore" gives all 0s instead.',
    brief: 'Make OneHotEncoder with sparse_output=False and handle_unknown="ignore", saved as enc. Return out.',
    fn: 'solution', sig: 'def solution(colors, new_colors)',
    starter: 'from sklearn.preprocessing import OneHotEncoder\n\ndef solution(colors, new_colors):\n    # enc = ...\n    enc.fit(colors)\n    out = enc.transform(new_colors)\n    return out\n',
    setup: WORDS,
    examples: [{ in: 'solution(colors, new_colors)', out: '[[0.0, 0.0], [0.0, 1.0]]' }],
    tests: [
      { call: 'solution(colors, new_colors)', expect: '[[0.0, 0.0], [0.0, 1.0]]' },
      { call: 'solution(colors, colors)', expect: '[[0.0, 1.0], [1.0, 0.0], [0.0, 1.0]]', name: 'known words' },
      { call: 'solution(WORDS, [["z"]])', expect: '[[0.0, 0.0, 0.0]]', name: 'an unknown word', hidden: true },
      { call: 'solution(WORDS, WORDS)', expect: 'ENC_W.transform(WORDS)', name: 'other words', hidden: true }
    ],
    hint: 'enc = OneHotEncoder(sparse_output=False, handle_unknown="ignore")',
    solution: 'from sklearn.preprocessing import OneHotEncoder\n\ndef solution(colors, new_colors):\n    enc = OneHotEncoder(sparse_output=False, handle_unknown="ignore")\n    enc.fit(colors)\n    out = enc.transform(new_colors)\n    return out\n',
    walk: 'green was never seen, so its row is all 0s. Real data often has new words.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-13', title: 'OrdinalEncoder',
    idea: 'OrdinalEncoder turns each word into one number: 0, 1, 2 in A-Z order.',
    brief: 'Make an OrdinalEncoder and save it as enc. The fit_transform line is given. Return out.',
    fn: 'solution', sig: 'def solution(sizes)',
    starter: 'from sklearn.preprocessing import OrdinalEncoder\n\ndef solution(sizes):\n    # enc = ...\n    out = enc.fit_transform(sizes)\n    return out\n',
    setup: WORDS,
    examples: [{ in: 'solution(sizes)', out: '[[2.0], [0.0], [1.0]]' }],
    tests: [
      { call: 'solution(sizes)', expect: '[[2.0], [0.0], [1.0]]' },
      { call: 'solution(colors)', expect: '[[1.0], [0.0], [1.0]]', name: 'colors' },
      { call: 'solution(WORDS)', expect: '[[1.0], [0.0], [2.0], [0.0]]', name: 'other words', hidden: true },
      { call: 'solution(SHOP)', expect: 'OrdinalEncoder().fit_transform(SHOP)', name: 'two columns', hidden: true }
    ],
    hint: 'enc = OrdinalEncoder()',
    solution: 'from sklearn.preprocessing import OrdinalEncoder\n\ndef solution(sizes):\n    enc = OrdinalEncoder()\n    out = enc.fit_transform(sizes)\n    return out\n',
    walk: 'large is 0, medium 1, small 2: A-Z order, not size order. One column stays one column.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-14', title: 'LabelEncoder for y',
    idea: 'LabelEncoder turns the answer words in y into numbers 0, 1, 2. y is a flat list.',
    brief: 'Make a LabelEncoder and save it as le. The fit_transform line is given. Return codes.',
    fn: 'solution', sig: 'def solution(y)',
    starter: 'from sklearn.preprocessing import LabelEncoder\n\ndef solution(y):\n    # le = ...\n    codes = le.fit_transform(y)\n    return codes\n',
    setup: WORDS,
    examples: [{ in: 'solution(pets)', out: '[0, 1, 0]' }],
    tests: [
      { call: 'solution(pets)', expect: '[0, 1, 0]' },
      { call: 'solution(["no", "yes", "yes"])', expect: '[0, 1, 1]', name: 'no and yes' },
      { call: 'solution(["b", "c", "a"])', expect: '[1, 2, 0]', name: 'three labels', hidden: true },
      { call: 'solution(["dog", "dog"])', expect: '[0, 0]', name: 'one label', hidden: true }
    ],
    hint: 'le = LabelEncoder()',
    solution: 'from sklearn.preprocessing import LabelEncoder\n\ndef solution(y):\n    le = LabelEncoder()\n    codes = le.fit_transform(y)\n    return codes\n',
    walk: 'cat is 0 and dog is 1, in A-Z order. le.classes_ remembers which word is which.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-15', title: 'Pipeline: steps in order',
    idea: 'A Pipeline chains steps. Each step is a ("name", object) pair, run in list order.',
    brief: 'Make a Pipeline: "scale" is StandardScaler(), then "model" is LogisticRegression(). Save it as pipe.',
    fn: 'solution', sig: 'def solution()',
    starter: PIPE_IMPORTS + 'def solution():\n    # pipe = Pipeline([...])\n    return pipe\n',
    setup: PIPE,
    examples: [{ in: 'solution()[0]', out: 'StandardScaler()' }],
    tests: [
      { call: 'solution()[0]', expect: 'StandardScaler()', name: 'step 0' },
      { call: 'solution()[1]', expect: 'LogisticRegression()', name: 'step 1' },
      { call: 'list(solution().named_steps)', expect: '["scale", "model"]', name: 'step names' },
      { call: 'solution()', expect: 'Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])', name: 'the whole pipeline', hidden: true },
      { call: 'hasattr(solution()[1], "coef_")', expect: 'False', name: 'not fitted yet', hidden: true }
    ],
    hint: 'pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])',
    solution: PIPE_IMPORTS + 'def solution():\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    return pipe\n',
    walk: 'The pipeline is one object. Data goes through "scale" first, then into "model".',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-16', title: 'Fit the whole pipeline',
    idea: 'pipe.fit(X, y) fits each step in turn: the scaler, then the model on scaled X.',
    brief: 'pipe is made for you. Fit it on X and y. Return pipe.',
    fn: 'solution', sig: 'def solution(X, y)',
    starter: PIPE_IMPORTS + 'def solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    # fit pipe on X and y\n    return pipe\n',
    setup: PIPE,
    examples: [{ in: 'solution(X, y).predict(X_new)', out: '[0, 1]' }],
    tests: [
      { call: 'solution(X, y).predict(X_new)', expect: '[0, 1]' },
      { call: 'solution(X, y)[0].mean_', expect: '[6.5, 650.0]', name: 'the scaler is fitted too' },
      { call: 'hasattr(solution(X, y)[1], "coef_")', expect: 'True', name: 'the model is fitted' },
      { call: 'solution(XB_train, yB_train).score(XB_test, yB_test)', expect: 'PIPE_B.score(XB_test, yB_test)', name: 'other data', hidden: true }
    ],
    hint: 'pipe.fit(X, y)',
    solution: PIPE_IMPORTS + 'def solution(X, y):\n    pipe = Pipeline([("scale", StandardScaler()), ("model", LogisticRegression())])\n    pipe.fit(X, y)\n    return pipe\n',
    walk: 'One fit call does it all. You never have to scale X yourself.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-17', title: 'pipe.predict',
    idea: 'pipe.predict(X_new) scales X_new with the fitted scaler, then the model guesses.',
    brief: 'pipe is already fitted. Predict X_new and save it as preds. Return preds.',
    fn: 'solution', sig: 'def solution(pipe, X_new)',
    starter: 'def solution(pipe, X_new):\n    # preds = ...\n    return preds\n',
    setup: PIPE,
    examples: [{ in: 'solution(PIPE, X_new)', out: '[0, 1]' }],
    tests: [
      { call: 'solution(PIPE, X_new)', expect: '[0, 1]' },
      { call: 'solution(PIPE, X_test)', expect: '[0, 0, 1, 1]', name: 'four rows' },
      { call: 'solution(PIPE_B, XB_test)', expect: 'PIPE_B.predict(XB_test)', name: 'other data', hidden: true },
      { call: 'len(solution(PIPE_B, XB_test))', expect: '25', name: 'one guess per row', hidden: true }
    ],
    hint: 'preds = pipe.predict(X_new)',
    solution: 'def solution(pipe, X_new):\n    preds = pipe.predict(X_new)\n    return preds\n',
    walk: 'Each step transforms the rows, then the last step predicts. Same call as a model.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-18', title: 'pipe.score',
    idea: 'pipe.score(X_test, y_test) gives the accuracy: the share of right guesses.',
    brief: 'pipe is already fitted. Score it on X_test and y_test and save it as acc. Return acc.',
    fn: 'solution', sig: 'def solution(pipe, X_test, y_test)',
    starter: 'def solution(pipe, X_test, y_test):\n    # acc = ...\n    return acc\n',
    setup: PIPE,
    examples: [{ in: 'solution(PIPE, X_test, y_test)', out: '0.75' }],
    tests: [
      { call: 'solution(PIPE, X_test, y_test)', expect: '0.75' },
      { call: 'solution(PIPE, X, y)', expect: '1.0', name: 'the training rows' },
      { call: 'solution(PIPE_B, XB_test, yB_test)', expect: 'PIPE_B.score(XB_test, yB_test)', name: 'other data', hidden: true },
      { call: 'solution(PIPE_B, XB_train, yB_train)', expect: 'PIPE_B.score(XB_train, yB_train)', name: 'other training rows', hidden: true }
    ],
    hint: 'acc = pipe.score(X_test, y_test)',
    solution: 'def solution(pipe, X_test, y_test):\n    acc = pipe.score(X_test, y_test)\n    return acc\n',
    walk: '3 of the 4 test rows are right, so the score is 0.75.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-19', title: 'make_pipeline',
    idea: 'make_pipeline(A, B) builds a Pipeline and names the steps for you, in lower case.',
    brief: 'Use make_pipeline with StandardScaler() and LogisticRegression(). Save it as pipe. Return pipe.',
    fn: 'solution', sig: 'def solution()',
    starter: MAKE_IMPORTS + 'def solution():\n    # pipe = ...\n    return pipe\n',
    setup: PIPE,
    examples: [{ in: 'solution()[0]', out: 'StandardScaler()' }],
    tests: [
      { call: 'solution()[0]', expect: 'StandardScaler()', name: 'step 0' },
      { call: 'list(solution().named_steps)', expect: '["standardscaler", "logisticregression"]', name: 'step names' },
      { call: 'solution()', expect: 'make_pipeline(StandardScaler(), LogisticRegression())', name: 'the whole pipeline', hidden: true },
      { call: 'len(solution().steps)', expect: '2', name: 'two steps', hidden: true }
    ],
    hint: 'pipe = make_pipeline(StandardScaler(), LogisticRegression())',
    solution: MAKE_IMPORTS + 'def solution():\n    pipe = make_pipeline(StandardScaler(), LogisticRegression())\n    return pipe\n',
    walk: 'No names to type. Each step is named after its class, in lower case.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-20', title: 'named_steps picks a step',
    idea: 'pipe.named_steps["scale"] gives back the step called "scale", already fitted.',
    brief: 'pipe is already fitted. Get its "scale" step and save it as scaler. Return scaler.',
    fn: 'solution', sig: 'def solution(pipe)',
    starter: 'def solution(pipe):\n    # scaler = ...\n    return scaler\n',
    setup: PIPE,
    examples: [{ in: 'solution(PIPE)', out: 'StandardScaler()' }],
    tests: [
      { call: 'solution(PIPE)', expect: 'StandardScaler()' },
      { call: 'solution(PIPE).mean_', expect: '[6.5, 650.0]', name: 'it is fitted' },
      { call: 'solution(PIPE_B) is PIPE_B[0]', expect: 'True', name: 'the step itself', hidden: true },
      { call: 'solution(PIPE_B).scale_', expect: 'PIPE_B[0].scale_', name: 'other pipeline', hidden: true }
    ],
    hint: 'scaler = pipe.named_steps["scale"]',
    solution: 'def solution(pipe):\n    scaler = pipe.named_steps["scale"]\n    return scaler\n',
    walk: 'Use it to look inside a fitted pipeline, for example at mean_ or coef_.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-21', title: 'ColumnTransformer',
    idea: 'ColumnTransformer runs a step on chosen columns only. Columns not listed are dropped.',
    brief: 'Make a ColumnTransformer called ct with one entry: "scale", StandardScaler(), column [0]. Return out.',
    fn: 'solution', sig: 'def solution(X)',
    starter: CT_IMPORTS + 'def solution(X):\n    # ct = ColumnTransformer([...])\n    out = ct.fit_transform(X)\n    return out\n',
    setup: NUM,
    examples: [{ in: 'solution(X)', out: '[[-1.0], [1.0]]' }],
    tests: [
      { call: 'solution(X)', expect: '[[-1.0], [1.0]]' },
      { call: 'solution(XS)', expect: '[[-1.0], [1.0]]', name: 'one column' },
      { call: 'solution(XB)', expect: 'StandardScaler().fit_transform(XB[:, :1])', name: 'other data', hidden: true },
      { call: 'solution(XB).shape', expect: '(40, 1)', name: 'only column 0 comes out', hidden: true }
    ],
    hint: 'ct = ColumnTransformer([("scale", StandardScaler(), [0])])',
    solution: CT_IMPORTS + 'def solution(X):\n    ct = ColumnTransformer([("scale", StandardScaler(), [0])])\n    out = ct.fit_transform(X)\n    return out\n',
    walk: 'Each entry is (name, step, columns). Only column 0 comes out, scaled.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-22', title: 'remainder="passthrough"',
    idea: 'remainder="passthrough" keeps the columns you did not list, unchanged, at the end.',
    brief: 'Make the same ct, but keep the other columns with remainder="passthrough". Return out.',
    fn: 'solution', sig: 'def solution(X)',
    starter: CT_IMPORTS + 'def solution(X):\n    # ct = ColumnTransformer([...], ...)\n    out = ct.fit_transform(X)\n    return out\n',
    setup: NUM,
    examples: [{ in: 'solution(X)', out: '[[-1.0, 10.0], [1.0, 30.0]]' }],
    tests: [
      { call: 'solution(X)', expect: '[[-1.0, 10.0], [1.0, 30.0]]' },
      { call: 'solution(XS)', expect: '[[-1.0], [1.0]]', name: 'nothing else to keep' },
      { call: 'solution(XB).shape', expect: '(40, 3)', name: 'all 3 columns come out', hidden: true },
      { call: 'solution(XB)', expect: 'ColumnTransformer([("scale", StandardScaler(), [0])], remainder="passthrough").fit_transform(XB)', name: 'other data', hidden: true }
    ],
    hint: 'ct = ColumnTransformer([("scale", StandardScaler(), [0])], remainder="passthrough")',
    solution: CT_IMPORTS + 'def solution(X):\n    ct = ColumnTransformer([("scale", StandardScaler(), [0])], remainder="passthrough")\n    out = ct.fit_transform(X)\n    return out\n',
    walk: 'Column 0 is scaled; column 1 is kept as it was. The default remainder="drop" loses it.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-23', title: 'Capstone: scale, fit, score', capstone: true,
    idea: 'Put it together: make a pipeline, fit it on the training rows, score it on the test rows.',
    brief: 'Make a StandardScaler + LogisticRegression pipeline, fit it on X and y, score it on X_test and y_test. Return acc.',
    fn: 'solution', sig: 'def solution(X, y, X_test, y_test)',
    starter: MAKE_IMPORTS + 'def solution(X, y, X_test, y_test):\n    # pipe = make_pipeline(...)\n    # fit pipe on X and y\n    # acc = score on X_test and y_test\n    return acc\n',
    setup: PIPE,
    examples: [{ in: 'solution(X, y, X_test, y_test)', out: '0.75' }],
    tests: [
      { call: 'solution(X, y, X_test, y_test)', expect: '0.75' },
      { call: 'solution(X, y, X, y)', expect: '1.0', name: 'score on the training rows' },
      { call: 'solution(XB_train, yB_train, XB_test, yB_test)', expect: 'PIPE_B.score(XB_test, yB_test)', name: 'other data', hidden: true },
      { call: 'solution(XB_test, yB_test, XB_train, yB_train)', expect: 'make_pipeline(StandardScaler(), LogisticRegression()).fit(XB_test, yB_test).score(XB_train, yB_train)', name: 'swapped rows', hidden: true }
    ],
    hint: 'pipe = make_pipeline(StandardScaler(), LogisticRegression())',
    solution: MAKE_IMPORTS + 'def solution(X, y, X_test, y_test):\n    pipe = make_pipeline(StandardScaler(), LogisticRegression())\n    pipe.fit(X, y)\n    acc = pipe.score(X_test, y_test)\n    return acc\n',
    walk: 'Fit on train, score on test. The pipeline scales the test rows with the train numbers.',
    complexity: 'n/a' },

  { topic: 'prep', id: 'prep-24', title: 'Capstone: words in a pipeline', capstone: true,
    idea: 'A pipeline can start with an encoder, so the model learns straight from words.',
    brief: 'Pipeline: OneHotEncoder(handle_unknown="ignore"), then LogisticRegression(). Fit on words, y. Predict new_words.',
    fn: 'solution', sig: 'def solution(words, y, new_words)',
    starter: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(words, y, new_words):\n    # pipe = make_pipeline(...)\n    # fit pipe on words and y\n    # preds = predict new_words\n    return preds\n',
    setup: PLAY,
    examples: [{ in: 'solution(weather, play, new_weather)', out: '["no", "yes"]' }],
    tests: [
      { call: 'solution(weather, play, new_weather)', expect: '["no", "yes"]' },
      { call: 'solution(weather, play, weather)', expect: '["yes", "no", "yes", "no", "no", "yes"]', name: 'the training rows' },
      { call: 'solution(weather, play, [["fog"]])', expect: 'REF(weather, play, [["fog"]])', name: 'an unknown word', hidden: true },
      { call: 'solution(PETS, PET_Y, PETS)', expect: 'REF(PETS, PET_Y, PETS)', name: 'other words', hidden: true }
    ],
    hint: 'pipe = make_pipeline(OneHotEncoder(handle_unknown="ignore"), LogisticRegression())',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\n\ndef solution(words, y, new_words):\n    pipe = make_pipeline(OneHotEncoder(handle_unknown="ignore"), LogisticRegression())\n    pipe.fit(words, y)\n    preds = pipe.predict(new_words)\n    return preds\n',
    walk: 'The encoder turns words into 0/1 columns inside the pipeline. The model never sees words.',
    complexity: 'n/a' }

  );
})();
