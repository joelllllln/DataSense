# scikit-learn trainer — MICRO lesson rules (these override trainer/SPEC.md where they differ)

Goal: a complete beginner learns scikit-learn in tiny bites. **One lesson = one scikit-learn call.**
The learner types ONE line (two at most). Everything else is already written in the starter.

## The one-line rule
- The new thing in a lesson is exactly one scikit-learn class, method, function, attribute or keyword
  (e.g. `LinearRegression()`, `.fit(X, y)`, `.predict(X_new)`, `.coef_`, `r2_score(y, pred)`, `max_depth=3`).
- The starter already contains every line the learner learned before. The learner fills in only the
  line(s) marked `# your code here` and returns the result. Example:

```python
from sklearn.linear_model import LinearRegression

def solution(X, y, X_new):
    model = LinearRegression()
    model.fit(X, y)
    # your code here: predict X_new and return the predictions
    pass
```
  Solution:
```python
from sklearn.linear_model import LinearRegression

def solution(X, y, X_new):
    model = LinearRegression()
    model.fit(X, y)
    return model.predict(X_new)
```
- If the learner would need several earlier steps, pass the finished objects IN as arguments instead:
  a fitted `model`, a `pred` array, a `pipe`, a fitted `scaler`, `X_train/X_test/y_train/y_test` already split.
  Build them in `setup`. The `sig` then looks like `def solution(model, X_test)` or `def solution(y_test, pred)`.
- No NumPy or pandas work inside a lesson: no reshape, no DataFrame building, no boolean masks, no `.round()`,
  no `float()`/`int()` wrapping, no loops. If a value must be rounded for display, the TEST does it:
  `call: 'round(float(solution(X, y)), 3)'`. Returns are raw scikit-learn results: a number, an array, a list,
  a dict, an attribute. (Exception: a `for` loop is allowed only in a lesson whose one idea is "try several k
  and keep the best", and the loop skeleton is given in the starter.)
- Starters never contain the answer. The validator checks the starter fails at least one test.

## Text
- `idea`: 1–2 sentences, max 20 words, plain English, names the one thing. "X is Y" style.
- `brief`: 1–2 sentences, max 25 words. Says what to type and what to return. Example:
  "model is already fitted. Return model.predict(X_new)."
- `hint`: one sentence that nearly gives the line. `walk`: 2 short sentences. `title`: max 6 words.
- No jargon without a 3-word gloss. Say "rows" and "columns", not "samples" and "features", the first time.

## Ladder
- 18–28 lessons per topic. First lesson of a topic: a single import + constructor call.
- Each lesson adds one line on top of the last. Capstones (1–2 per topic, `capstone: true`) may ask
  for 2–3 lines, but each line is something the learner already did.
- Keep every concept the topic covers now (see the current file); split, do not drop. Every lesson has
  4+ tests, at least one hidden. Expected values computed with the validator's Python
  (/home/user/.venv-py312/bin/python, OMP_NUM_THREADS=1). Deterministic: random_state=0, small data in `setup`.
- Keep Pyodide gotchas from trainer/SPEC.md (default int32, dtype checks via `.kind`).
- Validate: `OMP_NUM_THREADS=1 node /home/user/DataSense/trainer/validate.js sklearn <file>` must print OK.
