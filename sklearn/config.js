/* scikit-learn Trainer — app configuration (read by ../trainer/engine.js). */
window.TRAINER = {
  id: 'sklearn', name: 'scikit-learn Trainer', short: 'scikit-learn', needs: ['scikit-learn', 'pandas'], bigInputs: false, pureLibrary: true, examMinutes: 45, budget: 25,
  preimport: 'import numpy as np\nimport pandas as pd\nimport sklearn\nfrom sklearn import linear_model, tree, ensemble, neighbors, svm, naive_bayes, preprocessing, pipeline, compose, impute, model_selection, metrics, cluster, decomposition',
  intro: 'Start at zero: one tiny scikit-learn idea per lesson, in order, from making a model object to a full pipeline with cross-validation. Works offline once the packages have downloaded (about 40 MB, one time).',
  topics: [
    { id: 'zero', name: 'scikit-learn from zero', blurb: 'Assumes nothing. What a model object is, what X and y look like, fit, predict, score, one tiny step at a time.' },
    { id: 'flow', name: 'The fit / predict workflow', blurb: 'X and y shapes, train_test_split, fit, predict, score, random_state, stratify, fit on train only.' },
    { id: 'linreg', name: 'Linear regression', blurb: 'LinearRegression, coef_ and intercept_, MSE, RMSE, MAE, R², PolynomialFeatures, Ridge, Lasso, alpha.' },
    { id: 'logreg', name: 'Logistic regression & metrics', blurb: 'LogisticRegression, predict_proba, thresholds, accuracy, precision, recall, F1, confusion matrix, ROC AUC, class_weight.' },
    { id: 'trees', name: 'Trees & ensembles', blurb: 'DecisionTree max_depth, feature_importances_, RandomForest, GradientBoosting, regressors, bagging intuition.' },
    { id: 'neighbours', name: 'KNN, SVM & Naive Bayes', blurb: 'KNeighborsClassifier and k, weights, why scaling matters, SVC kernels C and gamma, GaussianNB, MultinomialNB.' },
    { id: 'prep', name: 'Preprocessing & pipelines', blurb: 'StandardScaler, MinMaxScaler, fit_transform vs transform, OneHotEncoder, SimpleImputer, ColumnTransformer, Pipeline.' },
    { id: 'cv', name: 'Validation & tuning', blurb: 'cross_val_score, KFold, StratifiedKFold, cross_validate, GridSearchCV, RandomizedSearchCV, best_params_.' },
    { id: 'unsup', name: 'Clustering & PCA', blurb: 'KMeans labels_ and inertia_, elbow, silhouette_score, AgglomerativeClustering, DBSCAN noise, PCA explained_variance_ratio_.' },
    { id: 'capstone', name: 'End-to-end projects', blurb: 'Preprocess + model + cross-validation + metrics on small synthetic datasets. Compare models, handle imbalance, output predictions.' }
  ],
  links: [{ href: '../numpy/', text: 'NumPy Trainer' }, { href: '../pandas/', text: 'pandas Trainer' }, { href: '../codility/', text: 'Codility Trainer' }]
};
