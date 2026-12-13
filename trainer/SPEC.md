# Trainer lesson spec (NumPy, pandas, scikit-learn apps)

Each topic is one file `<app>/data_<topic>.js` that pushes lessons onto `window.LESSONS`.
Lessons run in the browser with real CPython (Pyodide 0.26.4: numpy 1.26.4, pandas 2.2.0, scikit-learn 1.4.2,
scipy 1.12.0). The validator runs the same versions locally.

## Shape of one lesson

```js
(function () {
  window.LESSONS = window.LESSONS || [];
  window.LESSONS.push(

  { topic: 'agg',                       // topic id from <app>/config.js
    id: 'agg-01',                       // '<topic>-NN', two digits, in ladder order
    title: 'Sum of a whole array',
    idea: 'ONE new idea in plain English. 1–3 short sentences. Say what is new compared with the last lesson.',
    brief: 'The task. Plain English. Short sentences. Say what comes in and what to return (an int, a float, an array of shape (n,), a DataFrame with columns a and b, …).',
    fn: 'solution',
    sig: 'def solution(A)',
    starter: 'import numpy as np\n\ndef solution(A):\n    # your code here\n    pass\n',
    setup: 'A1 = np.array([[1, 2], [3, 4]])\nrng = np.random.default_rng(0)\nBIG = rng.integers(0, 100, size=1_000_000)',   // optional; see below
    examples: [ { in: 'solution(np.array([1, 2, 3]))', out: '6' } ],      // 1–3 shown to the learner
    tests: [
      { call: 'solution(np.array([1, 2, 3]))', expect: '6' },
      { call: 'solution(A1)', expect: '10', name: '2-D array' },
      { call: 'solution(np.array([]))', expect: '0', name: 'empty', hidden: true },
      { call: 'solution(BIG)', expect: 'int(BIG.sum())', name: 'big input', hidden: true }
    ],
    hint: 'One nudge. Not the answer.',
    solution: 'import numpy as np\n\ndef solution(A):\n    return int(np.sum(A))\n',
    walk: '2–4 short sentences: why the solution works, and the one thing to remember.',
    complexity: 'O(n)',
    capstone: false }                   // true on the 1–2 end-of-topic tasks the mock test may pick

  );
})();
```

Required: topic, id, title, idea, brief, fn, sig, starter, examples, tests, hint, solution, walk, complexity.
Optional: setup, capstone, unordered (list/frame order does not matter), tol (float tolerance, default 1e-6),
budget (seconds, default from config), needs (extra Pyodide packages; normally none).
Per test optional: name, hidden, unordered, tol.

## How tests run (read this, it decides what passes)

- `np` and `pd` are already imported before `setup` and before the tests (the app pre-imports them). In the
  scikit-learn app, `sklearn` and its common submodules are pre-imported too. `setup` runs ONCE before the
  learner's code, untraced, in the same namespace: build every input array/frame and every expected value there.
- `call` and `expect` are Python expressions evaluated in that namespace. Comparison rules:
  - numpy arrays: same shape, then `array_equal`; float arrays use `allclose(rtol=1e-5, atol=tol)`. numpy scalars
    compare like Python numbers.
  - pandas DataFrame / Series: `assert_frame_equal` / `assert_series_equal` with `check_dtype=False`, names not
    checked, floats with tolerance; row/column ORDER matters unless `unordered: true` (then `check_like`).
  - pandas Index: compared as lists. Everything else: ==, with float tolerance and bool strictness.
- Prefer **robust** expectations: shapes, `.round(2)`, `int(...)`, sorted lists, `len(...)`, booleans, `set(...)`.
  For fitted scikit-learn models never compare raw coefficients to many decimals: round to 2 dp, or test
  predictions/accuracy on small deterministic data, or test `.shape`, `.classes_`, `len(...)`.
- Everything must be deterministic: always `random_state=0` / `np.random.default_rng(0)`; no time, no network,
  no files. Small data: a few rows to a few hundred rows built in `setup` (lists, `np.arange`, `rng`).
- The learner's code runs under a tracer with a time budget (numpy 10 s, pandas 15 s, scikit-learn 25 s,
  Pyodide is 3–5× slower than desktop). Keep each lesson's whole test set under ~2 s locally.
- Speed lessons (NumPy only, `bigInputs: true`): the "big input" hidden test uses 1,000,000 elements so a Python
  loop times out and the vectorised answer does not. For pandas and scikit-learn a big input is not required.
- Return types matter: say in the brief whether to return an int, float, list, array, Series or DataFrame, and
  make the solution return exactly that (e.g. `int(np.sum(A))`, not a numpy int, when the brief says int).

## Short text (one idea, one ask)

Every lesson teaches ONE new thing and asks for ONE return value. If a lesson needs two new things or returns a
tuple/dict of separate results, split it into two lessons. Keep the words few (validator warns above the hard limit):

| field | aim | hard limit |
|---|---|---|
| title | 30 chars | 45 |
| idea | 1-2 short sentences, ~100 chars | 140 |
| brief | what to do + what to return (type), ~110 chars | 160 |
| hint | usually one line of code, ~60 chars | 90 |
| walk | 1-2 sentences: why, and the one thing to remember, ~120 chars | 170 |

## Ladder rules

- 16 lessons per topic (14–30 is fine; more, smaller lessons beat fewer, bigger ones). Lesson N adds exactly ONE new idea over lesson N−1. First lessons are tiny
  (one call). The last 1–2 lessons are realistic small tasks that combine the topic's ideas; mark them `capstone: true`.
- Plain English. Short words and sentences. The learner knows Python and is good at pandas basics; still teach every
  idea explicitly, name the function or method in the idea, and show its shape in the sig/brief.
- **Function name is always `solution`.** Arguments are named for what they are: `A` (array), `M` (2-D array/matrix),
  `df`, `s` (Series), `X`, `y`, `X_new`, `n`, `k`, `col`, `cols`, `left`/`right` (frames to merge).
- Starter: the needed import line(s) + the sig + `# your code here` + `pass`. Later starters may carry a comment
  reminding the previous idea, never the answer.
- Solution: the clean idiomatic one-liner or few lines using THIS lesson's idea (not a trick from a later lesson).
  Pass every test and example.
- Tests: 4–8 per lesson. The example, an edge case (empty, one row, NaN, duplicates, negative numbers, a single column),
  at least one `hidden: true`. Put inputs and expected values in `setup` when they are more than a short literal.
- Hint: one short line. Walk: one or two short sentences for someone who could not do it. complexity: O(…) or 'n/a'.
- Spelling and grammar correct. No emoji. JS strings single-quoted; escape `'` as `\'` or use "double quotes" inside
  Python strings. Code ASCII only.
- Run `node trainer/validate.js <app> <app>/data_<topic>.js` and fix everything it reports until it prints `OK`
  (a "no big input" warning is acceptable only on lessons where a big input makes no sense).

## Pyodide gotchas (the browser is 32-bit WebAssembly)

- Default integer dtype is **int32** in the browser but int64 on a desktop. Never test `str(A.dtype)` of a default
  int array; use an explicit dtype (`np.array(..., dtype=np.int64)`) or test `A.dtype.kind == 'i'`. Floats are
  float64 everywhere, so `str(A.dtype) == 'float64'` is fine.
- `np.arange`, `np.zeros` etc. follow the same rule. **Sums and products of big default-int arrays overflow in the browser** (int32 accumulator): any test whose expected value is above about 2 billion must build the array with `dtype=np.int64` or sum with `.sum(dtype=np.int64)`, in both `call` and `expect`.
- pandas integer columns: compare values, not dtype strings; `check_dtype=False` is already on for frames.

## scikit-learn app: library-only lessons (`pureLibrary: true`)

The scikit-learn app teaches **the library**, one small step per lesson: make a model, fit it, `.predict`,
save the result in a variable, read `coef_`, pass `n_neighbors=3`… It is NOT a NumPy, pandas or data-cleaning course.

- **One small library point per lesson**: one class, one method, one attribute, one parameter or one function.
  The title names it ("Guess with predict", "n_neighbors", "coef_ is the slope").
- **The learner writes 1-3 lines, all scikit-learn.** No `np.`/`pd.`, no reshape, indexing, rounding, `float()`,
  `int()`, `len()`, loops, `if`, list/dict building beyond a parameter grid. The validator rejects these in solutions.
- **The starter already holds the earlier steps.** The learner adds only the new line, guided by a comment:
  `model = LinearRegression()` is given, `# fit the model on X and y` marks the gap, `return model` is given.
  Fitted models can come in as arguments (built in `setup`), so a predict lesson is just `preds = model.predict(X_new)`.
- **Ask for a named variable** in the brief ("save it in a variable called preds") and return it.
- **Data is ready-made** in `setup` (hidden from the learner). Shown examples and shown tests only use short
  names (`solution(X, y)`, `solution(MODEL, X_new)`) and short expected values (`[10.0, 20.0]`, `0.95`,
  `LinearRegression()`). Never `np.array(...)` in anything the learner sees. Hidden tests may use other data and
  values computed in `setup` with the same library call.
- **Tests do any rounding/measuring**, not the learner: return the raw result; floats compare with tolerance; a
  test may call `len(...)`, `.mean()` or `[:, 1]` on what was returned.
- A model compares to its printed form: `expect: 'LinearRegression()'` or `'KNeighborsClassifier(n_neighbors=3)'`
  passes when the returned model prints the same (import the class in `setup` so the name exists).
- Text: idea ~80 chars, brief ~100, hint = the line itself (~50), walk ~100. complexity: `'n/a'` is fine.

Example lesson:

```js
{ topic: 'zero', id: 'zero-03', title: 'Guess with predict',
  idea: 'model.predict(X_new) gives one guess for each row of X_new.',
  brief: 'model is already fitted. Predict X_new and save it in a variable called preds. Return preds.',
  fn: 'solution', sig: 'def solution(model, X_new)',
  starter: 'def solution(model, X_new):\n    # preds = ...\n    return preds\n',
  setup: DATA,   // builds X, y, X_new, MODEL = LinearRegression().fit(X, y), ...
  examples: [{ in: 'solution(MODEL, X_new)', out: '[10.0, 20.0]' }],
  tests: [
    { call: 'solution(MODEL, X_new)', expect: '[10.0, 20.0]' },
    { call: 'solution(MODEL, X)', expect: '[2.0, 4.0, 6.0, 8.0]', name: 'the training rows' },
    { call: 'solution(MODEL2, X2[:3])', expect: 'MODEL2.predict(X2[:3])', name: 'other model', hidden: true },
    { call: 'len(solution(MODEL2, X2))', expect: '50', name: 'one guess per row', hidden: true } ],
  hint: 'preds = model.predict(X_new)',
  solution: 'def solution(model, X_new):\n    preds = model.predict(X_new)\n    return preds\n',
  walk: 'predict uses what fit learned. It gives back one number per row.',
  complexity: 'n/a' }
```
