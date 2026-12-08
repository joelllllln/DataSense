# ML Revision — content spec

One file per model: `mlrev/data_<id>.js`, pushing onto `window.ML`. The app shows each model in THREE stages,
card by card, and drills the recall cards until the learner can say them back. Audience: an apprenticeship
candidate sitting a technical ML test. Goal: condensed facts they must know and be able to regurgitate.

```js
(function () {
  window.ML = window.ML || [];
  window.ML.push({
    id: 'rf', name: 'Random Forest', group: 'Ensembles',
    oneLiner: 'Many deep decision trees on bootstrap samples, each split sees a random subset of features; average or vote.',
    stages: {
      setup: [ /* Stage 1: prerequisites, hyperparameters, technical details */ ],
      works: [ /* Stage 2: how it works step by step, the maths */ ],
      use:   [ /* Stage 3: when to use it, when not, limitations, comparisons */ ]
    }
  });
})();
```

## Card types (each stage is an ordered list of these)

```js
{ type: 'info', title: 'max_depth', body: 'Max 50 words. Short sentences. One fact per line is good.',
  code: 'optional: a formula or sklearn line, max 6 lines, max 48 chars per line',
  table: [['Hyperparameter', 'Default', 'Higher value means'], ['n_estimators', '100', 'more trees, slower, less variance']] }   // optional, max 8 rows x 3 cols
{ type: 'recall', q: 'Say back: the 4 steps of training a random forest.',
  a: 'The model answer, max 70 words, bullet lines with "\\n".',
  keywords: ['bootstrap', 'random subset of features', 'full depth', 'vote or average'] }   // 3-6 must-say phrases, shown after reveal
{ type: 'quiz', q: 'Question?', choices: ['correct', 'wrong', 'wrong'], why: 'One line.' }   // choices[0] correct, 3-4 choices
```

## What each stage must contain

**setup** (10–14 cards): what kind of model (task, parametric or not, output type); the inputs it needs (scaling? encoding?
missing values? linear? distances?); EVERY main sklearn hyperparameter as an info card or a shared table with
default + what raising it does + the overfit/underfit direction; the key attributes after fit (`coef_`, `feature_importances_`,
`n_support_`, `inertia_` …); training and prediction time complexity; the loss / objective it minimises, named;
3–4 recall cards (e.g. "Name the hyperparameters and what each does"); 1–2 quizzes.

**works** (10–14 cards): the algorithm as numbered steps in ONE card (max 8 steps, each ≤ 12 words); then one card per
step that needs maths, with the formula in `code` and every symbol defined in the body; the key equation(s)
(hypothesis, loss, update rule, split criterion, distance, kernel, probability rule …); a tiny worked number
example where it helps (3–5 data points); what changes for regression vs classification where relevant;
3–4 recall cards ("Write the logistic loss and define each symbol", "Explain how a split is chosen"); 1–2 quizzes.

**use** (8–12 cards): use it when (bullets); avoid it when (bullets); assumptions; strengths; limitations
(each with the one-line reason); common exam traps (scaling, leakage, imbalance, k choice, local minima …);
"compared with" cards against its nearest neighbours (e.g. RF vs gradient boosting, k-means vs DBSCAN);
the one-breath summary ("If asked to describe X in 20 seconds: …"); 3 recall cards; 1 quiz.

## Rules
- Plain English, short sentences, exact names (`n_neighbors`, not "k param"). Default values must be scikit-learn 1.4 defaults.
- Formulas in `code` as plain text / Unicode (ŷ, Σ, β, λ, ‖w‖, ∂), one per line, symbols defined in `body`.
- No filler. Every card is something the test could ask. Numbers and names over adjectives.
- Recall answers are the model answer the learner should reproduce: short, complete, in the order you would say it.
- `choices[0]` is always correct. Single-quoted JS strings, escape `'` as `\'` or use double quotes inside.
- Validate: `node mlrev/validate.js mlrev/data_<id>.js` until it prints OK.

## Models (ids fixed; group in brackets)
linreg Linear Regression (Supervised) · logreg Logistic Regression (Supervised) · knn k-Nearest Neighbours (Supervised) ·
bayes Naive Bayes (Supervised) · trees Decision Trees (Supervised) · svm Support Vector Machines (Supervised) ·
rf Random Forest & Bagging (Ensembles) · gboost Gradient Boosting (Ensembles) · xgb XGBoost (Ensembles) · stacking Stacking & Voting (Ensembles) ·
kmeans K-Means (Unsupervised) · hier Hierarchical Clustering (Unsupervised) · dbscan DBSCAN (Unsupervised) · pca PCA (Unsupervised) · tsne t-SNE (Unsupervised) ·
metrics Evaluation Metrics (Foundations) · valid Validation, Tuning & Model Selection (Foundations) ·
features Feature Engineering & Selection (Foundations) · biasvar Bias, Variance, Regularisation & Imbalance (Foundations)

For the four Foundations files the three stages are read as: setup = definitions, formulas and settings to know;
works = how each technique works step by step with the maths; use = when to use which, traps, comparisons.
