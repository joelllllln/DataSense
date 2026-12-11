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

**One card = one fact.** Short, simple words. If a card says two things, make it two cards.

```js
{ type: 'info', title: 'n_neighbors (k)', body: 'How many neighbours vote. Default 5.',
  code: 'optional: one formula or sklearn line, max 3 lines (hard max 4), max 48 chars per line',
  table: [['Hyperparameter', 'Default'], ['n_estimators', '100']] }   // optional, max 5 rows incl. header, cells max 6 words
{ type: 'recall', q: 'What does k = 1 do to kNN?',
  a: 'Overfits. Each point is its own neighbour, so training accuracy is 100% and the boundary is jagged.',
  keywords: ['overfits', '100%', 'jagged'] }   // 2-4 must-say phrases, each found word for word in a
{ type: 'quiz', q: 'Which k gives the smoothest boundary?', choices: ['Large k', 'k = 1', 'k = 3'], why: 'More neighbours vote, so the boundary is smoother.' }   // choices[0] correct, 3-4 choices
```

Limits (the validator enforces them):
- info: body aim for 22 words or fewer (hard max 30), ONE fact; title max 6 words and names that fact.
- recall: q asks ONE narrow thing (max 18 words); a max 35 words (aim 25); 2-4 keywords.
- quiz: q max 20 words; each choice max 10 words (aim 6); why max 20 words.
- oneLiner max 22 words.
- Never "Name all the hyperparameters and what each does": ask about one at a time.

## What each stage must contain

Order: 2-4 info cards, then a recall or quiz on what was just shown, and repeat.

**setup** (12-32 cards): what kind of model; each input need (scaling, encoding, missing values) as its own card;
each main sklearn hyperparameter as its own card (default + what raising it does), plus ONE short table of defaults;
key attributes after fit; time complexity; the loss it minimises; at least 3 recall and 1 quiz.

**works** (12-32 cards): the algorithm as numbered steps in ONE card (max 6 steps, each max 6 words);
then one card per step that needs maths, formula in `code`, symbols defined in the body; a tiny worked example
where it helps; regression vs classification where relevant; at least 3 recall and 1 quiz.

**use** (10-28 cards): use it when; avoid it when; each strength and each limitation as its own card with the
one-line reason; common exam traps; "compared with" cards; the 20-second summary; at least 3 recall and 1 quiz.

## Rules
- Plain English, short sentences, exact names (`n_neighbors`, not "k param"). Default values must be scikit-learn 1.4 defaults.
- Formulas in `code` as plain text / Unicode (ŷ, Σ, β, λ, ‖w‖, ∂), one per line, symbols defined in `body`.
- No filler. Every card is something the test could ask. Numbers and names over adjectives.
- Recall answers are the model answer the learner should reproduce: short, in the order you would say it.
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
