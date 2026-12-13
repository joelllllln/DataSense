/* scikit-learn Trainer — app configuration (read by ../trainer/engine.js). */
window.TRAINER = {
  id: 'sklearn', name: 'scikit-learn Trainer', short: 'scikit-learn', needs: ['scikit-learn', 'pandas'], bigInputs: false, pureLibrary: true, examMinutes: 45, budget: 25,
  preimport: 'import numpy as np\nimport pandas as pd\nimport sklearn\nfrom sklearn import linear_model, tree, ensemble, neighbors, svm, naive_bayes, preprocessing, pipeline, compose, impute, model_selection, metrics, cluster, decomposition',
  intro: 'Learn the scikit-learn library one small step at a time: make a model, fit it, predict, score. The data is ready for you, so every line you write is scikit-learn. Works offline once the packages have downloaded (about 40 MB, one time).',
  topics: [
    { id: 'zero', name: 'scikit-learn from zero', blurb: 'Make a model, fit, predict, score. coef_, classes_, predict_proba, settings like n_neighbors.' },
    { id: 'flow', name: 'Train and test', blurb: 'train_test_split, test_size, random_state, stratify. Fit on train, score on test. Dummy baselines.' },
    { id: 'linreg', name: 'Linear regression', blurb: 'LinearRegression, coef_, intercept_, MSE, RMSE, MAE, R2, PolynomialFeatures, Ridge, Lasso, alpha.' },
    { id: 'logreg', name: 'Logistic regression & metrics', blurb: 'LogisticRegression, predict_proba, accuracy, precision, recall, F1, confusion_matrix, ROC AUC, C.' },
    { id: 'trees', name: 'Trees & ensembles', blurb: 'DecisionTree, max_depth, feature_importances_, RandomForest, n_estimators, GradientBoosting.' },
    { id: 'neighbours', name: 'KNN, SVM & Naive Bayes', blurb: 'KNeighborsClassifier, n_neighbors, kneighbors, SVC, kernel, C, gamma, GaussianNB, MultinomialNB.' },
    { id: 'prep', name: 'Scalers, encoders & pipelines', blurb: 'StandardScaler, MinMaxScaler, fit_transform, OneHotEncoder, LabelEncoder, Pipeline, make_pipeline.' },
    { id: 'cv', name: 'Cross-validation & tuning', blurb: 'cross_val_score, KFold, StratifiedKFold, cross_validate, GridSearchCV, best_params_, RandomizedSearchCV.' },
    { id: 'unsup', name: 'Clustering & PCA', blurb: 'KMeans, labels_, inertia_, silhouette_score, AgglomerativeClustering, DBSCAN, PCA.' },
    { id: 'capstone', name: 'Put it together', blurb: 'Short end-to-end flows with what you know: split, pipeline, cross-validate, tune, score.' }
  ],
  links: [{ href: '../numpy/', text: 'NumPy Trainer' }, { href: '../pandas/', text: 'pandas Trainer' }, { href: '../codility/', text: 'Codility Trainer' }]
};
