/* scikit-learn Trainer — topic "unsup": Clustering & PCA (23 lessons, one library point each). */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Data is built here and hidden from the learner. X is 3 clear pairs of points. */
  var KDATA = [
    'from sklearn.cluster import KMeans',
    'from sklearn.datasets import make_blobs',
    'X = np.array([[1, 1], [2, 1], [1, 5], [2, 5], [9, 9], [10, 9]])',
    'X_new = np.array([[0, 0], [9, 10]])',
    'XB, _ = make_blobs(n_samples=150, centers=3, random_state=0)',
    'XB_new = XB[:5] + 0.5',
    'KM = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)',
    'KMB = KMeans(n_clusters=3, n_init=10, random_state=0).fit(XB)'
  ].join('\n') + '\n';
  var SDATA = KDATA + [
    'from sklearn.metrics import silhouette_score',
    'LABELS = KM.labels_',
    'BAD = np.array([0, 1, 0, 1, 0, 1])',
    'LB = KMB.labels_',
    'SB = silhouette_score(XB, LB)'
  ].join('\n') + '\n';
  var ADATA = KDATA + [
    'from sklearn.cluster import AgglomerativeClustering',
    'L = np.array([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [3, 2.5]])',
    'AGB = AgglomerativeClustering(n_clusters=2).fit_predict(XB)',
    'SGB = AgglomerativeClustering(n_clusters=2, linkage="single").fit_predict(XB)'
  ].join('\n') + '\n';
  var DDATA = [
    'from sklearn.cluster import DBSCAN',
    'from sklearn.datasets import make_blobs',
    'D = np.array([[0, 0], [0, 1], [1, 0], [1, 1], [0.5, 0.5], [5, 5], [5, 6], [6, 5], [10, 0]])',
    'XD, _ = make_blobs(n_samples=100, centers=[[0, 0], [6, 6], [0, 8]], cluster_std=0.5, random_state=0)',
    'XD = np.vstack([XD, [[10, -5], [-6, 12], [12, 12]]])',
    'DBD = DBSCAN(eps=1.5).fit(XD)',
    'DB3 = DBSCAN(eps=1.5, min_samples=3).fit(XD)',
    'NOISE_D = int((DBD.labels_ == -1).sum())'
  ].join('\n') + '\n';
  var PDATA = [
    'from sklearn.decomposition import PCA',
    'P = np.array([[6, 0, 0, 0], [-6, 0, 0, 0], [0, 3, 0, 0], [0, -3, 0, 0], [0, 0, 2, 0], [0, 0, -2, 0], [0, 0, 0, 1], [0, 0, 0, -1]], dtype=float)',
    'rng = np.random.default_rng(0)',
    'W = rng.normal(size=(100, 4)) @ np.array([[3.0, 1, 0, 0], [0, 2, 1, 0], [0, 0, 1, 1], [0, 0, 0, 0.5]])',
    'PCA2 = PCA(n_components=2).fit(P)',
    'PW = PCA(n_components=2).fit(W)',
    'Z = PCA2.transform(P)',
    'ZW = PW.transform(W)',
    'BACKW = PW.inverse_transform(ZW)',
    'P95 = PCA(n_components=0.95).fit(P)',
    'P99 = PCA(n_components=0.99).fit(P)',
    'P95W = PCA(n_components=0.95).fit(W)'
  ].join('\n') + '\n';
  var CDATA = KDATA + [
    'from sklearn.pipeline import make_pipeline',
    'from sklearn.preprocessing import StandardScaler',
    'from sklearn.metrics import silhouette_score',
    'XS = XB * np.array([1, 50])',
    'def _pipe():',
    '    return make_pipeline(StandardScaler(), KMeans(n_clusters=3, n_init=10, random_state=0))',
    'LS = _pipe().fit_predict(XS)',
    'LB2 = _pipe().fit_predict(XB)',
    'SS = silhouette_score(XS, LS)',
    'SB2 = silhouette_score(XB, LB2)'
  ].join('\n') + '\n';

  var IMP_KM = 'from sklearn.cluster import KMeans\n\n';
  var MAKE_KM = '    model = KMeans(n_clusters=3, n_init=10, random_state=0)\n';
  var IMP_AG = 'from sklearn.cluster import AgglomerativeClustering\n\n';
  var IMP_DB = 'from sklearn.cluster import DBSCAN\n\n';
  var IMP_PCA = 'from sklearn.decomposition import PCA\n\n';
  var IMP_PIPE = 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\n';

  window.LESSONS.push(

  /* ---------- KMeans ---------- */

  { topic: 'unsup', id: 'unsup-01', title: 'Make a KMeans model',
    idea: 'KMeans finds groups of rows in X. KMeans(n_clusters=3) asks for 3 groups.',
    brief: 'Make KMeans(n_clusters=3) and save it in a variable called model. Return model.',
    fn: 'solution', sig: 'def solution()',
    starter: IMP_KM + 'def solution():\n    # model = ...\n    return model\n',
    setup: KDATA,
    examples: [{ in: 'solution()', out: 'KMeans(n_clusters=3)' }],
    tests: [
      { call: 'solution()', expect: 'KMeans(n_clusters=3)' },
      { call: 'solution().n_clusters', expect: '3', name: '3 groups' },
      { call: 'hasattr(solution(), "labels_")', expect: 'False', name: 'not fitted yet', hidden: true },
      { call: 'type(solution()).__name__', expect: '"KMeans"', name: 'the right class', hidden: true }
    ],
    hint: 'model = KMeans(n_clusters=3)',
    solution: IMP_KM + 'def solution():\n    model = KMeans(n_clusters=3)\n    return model\n',
    walk: 'n_clusters is how many groups to find. The model is empty until you fit it.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-02', title: 'Fit KMeans on X',
    idea: 'model.fit(X) finds the groups. There is no y: clustering has no answers to learn.',
    brief: 'The model is made for you. Fit it on X. Return model.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    # fit the model on X\n    return model\n',
    setup: KDATA,
    examples: [{ in: 'solution(X).labels_', out: '[2, 2, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(X).labels_', expect: '[2, 2, 0, 0, 1, 1]' },
      { call: 'solution(X).cluster_centers_.shape', expect: '(3, 2)', name: 'three centres' },
      { call: 'solution(XB).labels_', expect: 'KMB.labels_', name: 'other data', hidden: true },
      { call: 'solution(XB).inertia_', expect: 'KMB.inertia_', name: 'other data, inertia', hidden: true }
    ],
    hint: 'model.fit(X)',
    solution: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    model.fit(X)\n    return model\n',
    walk: 'fit takes only X. random_state=0 and n_init=10 make it find the same groups every run.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-03', title: 'labels_: the group of each row',
    idea: 'After fit, model.labels_ holds one group number per row: 0, 1 or 2.',
    brief: 'Read the labels of the fitted model. Save them in a variable called labels. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    model.fit(X)\n    # labels = ...\n    return labels\n',
    setup: KDATA,
    examples: [{ in: 'solution(X)', out: '[2, 2, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(X)', expect: '[2, 2, 0, 0, 1, 1]' },
      { call: 'len(solution(XB))', expect: '150', name: 'one label per row' },
      { call: 'solution(XB)', expect: 'KMB.labels_', name: 'other data', hidden: true },
      { call: 'set(solution(XB))', expect: '{0, 1, 2}', name: 'three group numbers', hidden: true }
    ],
    hint: 'labels = model.labels_',
    solution: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    model.fit(X)\n    labels = model.labels_\n    return labels\n',
    walk: 'Rows with the same number are in the same group. The numbers are names, not an order.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-04', title: 'cluster_centers_',
    idea: 'model.cluster_centers_ holds the middle point of each group, one row per group.',
    brief: 'Read the centres of the fitted model. Save them in a variable called centers. Return centers.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    model.fit(X)\n    # centers = ...\n    return centers\n',
    setup: KDATA,
    examples: [{ in: 'solution(X)', out: '[[1.5, 5.0], [9.5, 9.0], [1.5, 1.0]]' }],
    tests: [
      { call: 'solution(X)', expect: '[[1.5, 5.0], [9.5, 9.0], [1.5, 1.0]]' },
      { call: 'solution(X).shape', expect: '(3, 2)', name: 'one row per group' },
      { call: 'solution(XB)', expect: 'KMB.cluster_centers_', name: 'other data', hidden: true },
      { call: 'solution(XB).shape', expect: '(3, 2)', name: 'other data shape', hidden: true }
    ],
    hint: 'centers = model.cluster_centers_',
    solution: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    model.fit(X)\n    centers = model.cluster_centers_\n    return centers\n',
    walk: 'Each centre is the mean of the rows in its group. Row 0 is the centre of group 0.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-05', title: 'predict the group of new rows',
    idea: 'km.predict(X_new) puts each new row in the group with the nearest centre.',
    brief: 'km is already fitted. Predict X_new and save it in a variable called groups. Return groups.',
    fn: 'solution', sig: 'def solution(km, X_new)',
    starter: 'def solution(km, X_new):\n    # groups = ...\n    return groups\n',
    setup: KDATA,
    examples: [{ in: 'solution(KM, X_new)', out: '[2, 1]' }],
    tests: [
      { call: 'solution(KM, X_new)', expect: '[2, 1]' },
      { call: 'solution(KM, X)', expect: '[2, 2, 0, 0, 1, 1]', name: 'the training rows' },
      { call: 'solution(KMB, XB_new)', expect: 'KMB.predict(XB_new)', name: 'other model', hidden: true },
      { call: 'len(solution(KMB, XB))', expect: '150', name: 'one group per row', hidden: true }
    ],
    hint: 'groups = km.predict(X_new)',
    solution: 'def solution(km, X_new):\n    groups = km.predict(X_new)\n    return groups\n',
    walk: 'predict uses the centres that fit found. On the training rows it gives labels_ again.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-06', title: 'inertia_: how tight the groups are',
    idea: 'km.inertia_ adds up the squared distance from each row to its centre. Smaller is tighter.',
    brief: 'km is already fitted. Read its inertia and save it in a variable called inertia. Return inertia.',
    fn: 'solution', sig: 'def solution(km)',
    starter: 'def solution(km):\n    # inertia = ...\n    return inertia\n',
    setup: KDATA + 'KM6 = KMeans(n_clusters=6, n_init=10, random_state=0).fit(X)\nKM5B = KMeans(n_clusters=5, n_init=10, random_state=0).fit(XB)\n',
    examples: [{ in: 'solution(KM)', out: '1.5' }],
    tests: [
      { call: 'solution(KM)', expect: '1.5' },
      { call: 'solution(KM6)', expect: '0.0', name: 'one group per row' },
      { call: 'solution(KMB)', expect: 'KMB.inertia_', name: 'other model', hidden: true },
      { call: 'solution(KM5B) < solution(KMB)', expect: 'True', name: 'more groups, smaller inertia', hidden: true }
    ],
    hint: 'inertia = km.inertia_',
    solution: 'def solution(km):\n    inertia = km.inertia_\n    return inertia\n',
    walk: 'Each row in X is 0.5 from its centre, so inertia is 6 x 0.25 = 1.5.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-07', title: 'fit_predict in one step',
    idea: 'model.fit_predict(X) fits the model and gives back the labels in one call.',
    brief: 'The model is made for you. Fit it on X and get the labels in one line. Save them in labels. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    # labels = ...\n    return labels\n',
    setup: KDATA,
    examples: [{ in: 'solution(X)', out: '[2, 2, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(X)', expect: '[2, 2, 0, 0, 1, 1]' },
      { call: 'len(solution(XB))', expect: '150', name: 'one label per row' },
      { call: 'solution(XB)', expect: 'KMB.labels_', name: 'other data', hidden: true },
      { call: 'set(solution(XB))', expect: '{0, 1, 2}', name: 'three group numbers', hidden: true }
    ],
    hint: 'labels = model.fit_predict(X)',
    solution: IMP_KM + 'def solution(X):\n' + MAKE_KM + '    labels = model.fit_predict(X)\n    return labels\n',
    walk: 'fit_predict(X) gives the same as fit(X) and then labels_. It saves a line.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-08', title: 'silhouette_score',
    idea: 'silhouette_score(X, labels) rates groups from -1 to 1. Near 1 means clear groups.',
    brief: 'Score the labels on X with silhouette_score. Save it in a variable called score. Return score.',
    fn: 'solution', sig: 'def solution(X, labels)',
    starter: 'from sklearn.metrics import silhouette_score\n\ndef solution(X, labels):\n    # score = ...\n    return score\n',
    setup: SDATA, tol: 0.001,
    examples: [{ in: 'solution(X, LABELS)', out: '0.799' }],
    tests: [
      { call: 'solution(X, LABELS)', expect: '0.799' },
      { call: 'solution(X, BAD) < 0', expect: 'True', name: 'mixed-up groups score low' },
      { call: 'solution(XB, LB)', expect: 'SB', name: 'other data', hidden: true },
      { call: 'solution(X, LABELS) > solution(X, BAD)', expect: 'True', name: 'good beats bad', hidden: true }
    ],
    hint: 'score = silhouette_score(X, labels)',
    solution: 'from sklearn.metrics import silhouette_score\n\ndef solution(X, labels):\n    score = silhouette_score(X, labels)\n    return score\n',
    walk: 'It checks that each row is near its own group and far from the next one. Higher is better.',
    complexity: 'n/a' },

  /* ---------- AgglomerativeClustering ---------- */

  { topic: 'unsup', id: 'unsup-09', title: 'AgglomerativeClustering',
    idea: 'AgglomerativeClustering joins the closest groups, step by step, until n_clusters are left.',
    brief: 'Make AgglomerativeClustering(n_clusters=2) and save it in model. The starter does the rest. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_AG + 'def solution(X):\n    # model = ...\n    labels = model.fit_predict(X)\n    return labels\n',
    setup: ADATA,
    examples: [{ in: 'solution(X)', out: '[0, 0, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(X)', expect: '[0, 0, 0, 0, 1, 1]' },
      { call: 'len(set(solution(XB)))', expect: '2', name: 'two groups' },
      { call: 'solution(XB)', expect: 'AGB', name: 'other data', hidden: true },
      { call: 'len(solution(XB))', expect: '150', name: 'one label per row', hidden: true }
    ],
    hint: 'model = AgglomerativeClustering(n_clusters=2)',
    solution: IMP_AG + 'def solution(X):\n    model = AgglomerativeClustering(n_clusters=2)\n    labels = model.fit_predict(X)\n    return labels\n',
    walk: 'The two lower pairs are close, so they join. It has no predict, so use fit_predict.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-10', title: 'linkage="single"',
    idea: 'linkage="single" joins groups by their two nearest rows, so it can follow a long chain.',
    brief: 'Make AgglomerativeClustering with n_clusters=2 and linkage="single". Save it in model. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_AG + 'def solution(X):\n    # model = ...\n    labels = model.fit_predict(X)\n    return labels\n',
    setup: ADATA,
    examples: [{ in: 'solution(L)', out: '[0, 0, 0, 0, 0, 0, 0, 1]' }],
    tests: [
      { call: 'solution(L)', expect: '[0, 0, 0, 0, 0, 0, 0, 1]' },
      { call: 'solution(X)', expect: '[0, 0, 0, 0, 1, 1]', name: 'the three pairs' },
      { call: 'solution(XB)', expect: 'SGB', name: 'other data', hidden: true },
      { call: 'list(solution(L)).count(1)', expect: '1', name: 'only the far row is alone', hidden: true }
    ],
    hint: 'model = AgglomerativeClustering(n_clusters=2, linkage="single")',
    solution: IMP_AG + 'def solution(X):\n    model = AgglomerativeClustering(n_clusters=2, linkage="single")\n    labels = model.fit_predict(X)\n    return labels\n',
    walk: 'L is a line of rows 1 apart plus one row above it. "single" keeps the line whole; the default "ward" cuts it.',
    complexity: 'n/a' },

  /* ---------- DBSCAN ---------- */

  { topic: 'unsup', id: 'unsup-11', title: 'DBSCAN and eps',
    idea: 'DBSCAN finds groups of rows packed close together. eps is how near counts as close.',
    brief: 'Make DBSCAN(eps=1.5) and save it in model. The starter fits it. Return model.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_DB + 'def solution(X):\n    # model = ...\n    model.fit(X)\n    return model\n',
    setup: DDATA,
    examples: [{ in: 'solution(D)', out: 'DBSCAN(eps=1.5)' }],
    tests: [
      { call: 'solution(D)', expect: 'DBSCAN(eps=1.5)' },
      { call: 'solution(D).labels_', expect: '[0, 0, 0, 0, 0, -1, -1, -1, -1]', name: 'one group found' },
      { call: 'solution(XD).labels_', expect: 'DBD.labels_', name: 'other data', hidden: true },
      { call: 'solution(D).eps', expect: '1.5', name: 'eps is 1.5', hidden: true }
    ],
    hint: 'model = DBSCAN(eps=1.5)',
    solution: IMP_DB + 'def solution(X):\n    model = DBSCAN(eps=1.5)\n    model.fit(X)\n    return model\n',
    walk: 'You do not choose the number of groups. DBSCAN finds it from eps and the data.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-12', title: 'Noise is labelled -1',
    idea: 'DBSCAN gives the label -1 to rows that are in no group. These rows are noise.',
    brief: 'The model is made and fitted. Read its labels_ into a variable called labels. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_DB + 'def solution(X):\n    model = DBSCAN(eps=1.5)\n    model.fit(X)\n    # labels = ...\n    return labels\n',
    setup: DDATA,
    examples: [{ in: 'solution(D)', out: '[0, 0, 0, 0, 0, -1, -1, -1, -1]' }],
    tests: [
      { call: 'solution(D)', expect: '[0, 0, 0, 0, 0, -1, -1, -1, -1]' },
      { call: 'list(solution(D)).count(-1)', expect: '4', name: 'four noise rows' },
      { call: 'list(solution(XD)).count(-1)', expect: 'NOISE_D', name: 'noise in other data', hidden: true },
      { call: 'solution(XD)', expect: 'DBD.labels_', name: 'other data', hidden: true }
    ],
    hint: 'labels = model.labels_',
    solution: IMP_DB + 'def solution(X):\n    model = DBSCAN(eps=1.5)\n    model.fit(X)\n    labels = model.labels_\n    return labels\n',
    walk: 'The 5 packed rows make a group. The group of 3 is too small and the last row is alone: -1.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-13', title: 'min_samples',
    idea: 'min_samples is how many close rows it takes to start a group. The default is 5.',
    brief: 'Make DBSCAN with eps=1.5 and min_samples=3. Save it in model. The starter does the rest. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_DB + 'def solution(X):\n    # model = ...\n    model.fit(X)\n    labels = model.labels_\n    return labels\n',
    setup: DDATA,
    examples: [{ in: 'solution(D)', out: '[0, 0, 0, 0, 0, 1, 1, 1, -1]' }],
    tests: [
      { call: 'solution(D)', expect: '[0, 0, 0, 0, 0, 1, 1, 1, -1]' },
      { call: 'list(solution(D)).count(-1)', expect: '1', name: 'one noise row' },
      { call: 'solution(XD)', expect: 'DB3.labels_', name: 'other data', hidden: true },
      { call: 'list(solution(XD)).count(-1) <= NOISE_D', expect: 'True', name: 'less noise than with 5', hidden: true }
    ],
    hint: 'model = DBSCAN(eps=1.5, min_samples=3)',
    solution: IMP_DB + 'def solution(X):\n    model = DBSCAN(eps=1.5, min_samples=3)\n    model.fit(X)\n    labels = model.labels_\n    return labels\n',
    walk: 'Now 3 close rows are enough, so the small group of 3 is a group. Only the far row is noise.',
    complexity: 'n/a' },

  /* ---------- PCA ---------- */

  { topic: 'unsup', id: 'unsup-14', title: 'Make and fit a PCA',
    idea: 'PCA squeezes many columns into fewer. PCA(n_components=2) keeps 2.',
    brief: 'Make PCA(n_components=2), save it in a variable called pca, and fit it on X. Return pca.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_PCA + 'def solution(X):\n    # pca = ...\n    # fit pca on X\n    return pca\n',
    setup: PDATA,
    examples: [{ in: 'solution(P)', out: 'PCA(n_components=2)' }],
    tests: [
      { call: 'solution(P)', expect: 'PCA(n_components=2)' },
      { call: 'solution(P).transform(P).shape', expect: '(8, 2)', name: 'fitted: 2 columns out' },
      { call: 'solution(W).transform(W).shape', expect: '(100, 2)', name: 'other data', hidden: true },
      { call: 'hasattr(solution(W), "components_")', expect: 'True', name: 'it is fitted', hidden: true }
    ],
    hint: 'pca = PCA(n_components=2), then pca.fit(X)',
    solution: IMP_PCA + 'def solution(X):\n    pca = PCA(n_components=2)\n    pca.fit(X)\n    return pca\n',
    walk: 'Like KMeans, PCA learns from X alone, so fit takes no y.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-15', title: 'explained_variance_ratio_',
    idea: 'pca.explained_variance_ratio_ says how much of the spread each component keeps.',
    brief: 'pca is already fitted. Read its explained variance ratio into a variable called ratio. Return ratio.',
    fn: 'solution', sig: 'def solution(pca)',
    starter: 'def solution(pca):\n    # ratio = ...\n    return ratio\n',
    setup: PDATA,
    examples: [{ in: 'solution(PCA2)', out: '[0.72, 0.18]' }],
    tests: [
      { call: 'solution(PCA2)', expect: '[0.72, 0.18]' },
      { call: 'len(solution(PCA2))', expect: '2', name: 'one per component' },
      { call: 'solution(PW)', expect: 'PW.explained_variance_ratio_', name: 'other data', hidden: true },
      { call: 'solution(P95)', expect: '[0.72, 0.18, 0.08]', name: 'three components', hidden: true }
    ],
    hint: 'ratio = pca.explained_variance_ratio_',
    solution: 'def solution(pca):\n    ratio = pca.explained_variance_ratio_\n    return ratio\n',
    walk: 'Here 2 components keep 0.72 + 0.18 = 90% of the spread. The first always keeps the most.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-16', title: 'transform to fewer columns',
    idea: 'pca.transform(X) turns each row into its new, shorter form.',
    brief: 'pca is already fitted. Transform X and save it in a variable called Z. Return Z.',
    fn: 'solution', sig: 'def solution(pca, X)',
    starter: 'def solution(pca, X):\n    # Z = ...\n    return Z\n',
    setup: PDATA,
    examples: [{ in: 'solution(PCA2, P).shape', out: '(8, 2)' }],
    tests: [
      { call: 'solution(PCA2, P).shape', expect: '(8, 2)' },
      { call: 'solution(PCA2, P)[0]', expect: '[6.0, 0.0]', name: 'the first row' },
      { call: 'solution(PW, W)', expect: 'ZW', name: 'other data', hidden: true },
      { call: 'solution(PW, W).shape', expect: '(100, 2)', name: 'other data shape', hidden: true }
    ],
    hint: 'Z = pca.transform(X)',
    solution: 'def solution(pca, X):\n    Z = pca.transform(X)\n    return Z\n',
    walk: 'Each row of 4 numbers becomes 2. The row [6, 0, 0, 0] keeps its big first number.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-17', title: 'fit_transform in one step',
    idea: 'pca.fit_transform(X) fits the PCA and transforms X in one call.',
    brief: 'pca is made for you. Fit it and transform X in one line. Save it in a variable called Z. Return Z.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_PCA + 'def solution(X):\n    pca = PCA(n_components=2)\n    # Z = ...\n    return Z\n',
    setup: PDATA,
    examples: [{ in: 'solution(P).shape', out: '(8, 2)' }],
    tests: [
      { call: 'solution(P).shape', expect: '(8, 2)' },
      { call: 'solution(P)[2]', expect: '[0.0, 3.0]', name: 'the third row' },
      { call: 'solution(W)', expect: 'ZW', name: 'other data', hidden: true },
      { call: 'solution(W).shape', expect: '(100, 2)', name: 'other data shape', hidden: true }
    ],
    hint: 'Z = pca.fit_transform(X)',
    solution: IMP_PCA + 'def solution(X):\n    pca = PCA(n_components=2)\n    Z = pca.fit_transform(X)\n    return Z\n',
    walk: 'It gives the same as fit(X) and then transform(X). Use it on the data you fit on.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-18', title: 'components_',
    idea: 'pca.components_ holds the new directions: one row per component, one column per feature.',
    brief: 'pca is already fitted. Read its components into a variable called comps. Return comps.',
    fn: 'solution', sig: 'def solution(pca)',
    starter: 'def solution(pca):\n    # comps = ...\n    return comps\n',
    setup: PDATA,
    examples: [{ in: 'solution(PCA2).shape', out: '(2, 4)' }],
    tests: [
      { call: 'solution(PCA2).shape', expect: '(2, 4)' },
      { call: 'solution(PCA2)[0]', expect: '[1.0, 0.0, 0.0, 0.0]', name: 'the first direction' },
      { call: 'solution(PW)', expect: 'PW.components_', name: 'other data', hidden: true },
      { call: 'solution(PW).shape', expect: '(2, 4)', name: 'other data shape', hidden: true }
    ],
    hint: 'comps = pca.components_',
    solution: 'def solution(pca):\n    comps = pca.components_\n    return comps\n',
    walk: 'The first direction points along column 1, where P spreads the most.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-19', title: 'inverse_transform',
    idea: 'pca.inverse_transform(Z) maps the short rows back to the old columns.',
    brief: 'pca is fitted and Z came from pca.transform. Map Z back and save it in a variable called back. Return back.',
    fn: 'solution', sig: 'def solution(pca, Z)',
    starter: 'def solution(pca, Z):\n    # back = ...\n    return back\n',
    setup: PDATA,
    examples: [{ in: 'solution(PCA2, Z)[0]', out: '[6.0, 0.0, 0.0, 0.0]' }],
    tests: [
      { call: 'solution(PCA2, Z)[0]', expect: '[6.0, 0.0, 0.0, 0.0]' },
      { call: 'solution(PCA2, Z).shape', expect: '(8, 4)', name: '4 columns again' },
      { call: 'solution(PW, ZW)', expect: 'BACKW', name: 'other data', hidden: true },
      { call: 'solution(PCA2, Z)[4]', expect: '[0.0, 0.0, 0.0, 0.0]', name: 'dropped detail is lost', hidden: true }
    ],
    hint: 'back = pca.inverse_transform(Z)',
    solution: 'def solution(pca, Z):\n    back = pca.inverse_transform(Z)\n    return back\n',
    walk: 'What the kept components hold comes back. The rest is lost, so row 4 comes back as zeros.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-20', title: 'n_components=0.95',
    idea: 'A number below 1, like n_components=0.95, keeps enough components for 95% of the spread.',
    brief: 'Make PCA(n_components=0.95) and save it in pca. The starter fits it. Return pca.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_PCA + 'def solution(X):\n    # pca = ...\n    pca.fit(X)\n    return pca\n',
    setup: PDATA,
    examples: [{ in: 'solution(P)', out: 'PCA(n_components=0.95)' }],
    tests: [
      { call: 'solution(P)', expect: 'PCA(n_components=0.95)' },
      { call: 'solution(P).transform(P).shape', expect: '(8, 3)', name: 'P needs 3 components' },
      { call: 'solution(W).n_components_', expect: 'P95W.n_components_', name: 'other data', hidden: true },
      { call: 'solution(W).explained_variance_ratio_.sum() >= 0.95', expect: 'True', name: 'keeps 95%', hidden: true }
    ],
    hint: 'pca = PCA(n_components=0.95)',
    solution: IMP_PCA + 'def solution(X):\n    pca = PCA(n_components=0.95)\n    pca.fit(X)\n    return pca\n',
    walk: 'On P, 2 components keep 0.90: not enough. 3 keep 0.98, so PCA keeps 3.',
    complexity: 'n/a' },

  { topic: 'unsup', id: 'unsup-21', title: 'n_components_',
    idea: 'After fit, pca.n_components_ says how many components PCA kept.',
    brief: 'pca is already fitted. Read how many components it kept into a variable called k. Return k.',
    fn: 'solution', sig: 'def solution(pca)',
    starter: 'def solution(pca):\n    # k = ...\n    return k\n',
    setup: PDATA,
    examples: [{ in: 'solution(P95)', out: '3' }],
    tests: [
      { call: 'solution(P95)', expect: '3' },
      { call: 'solution(PCA2)', expect: '2', name: 'asked for 2' },
      { call: 'solution(P95W)', expect: 'P95W.n_components_', name: 'other data', hidden: true },
      { call: 'solution(P99)', expect: '4', name: '99% needs all 4', hidden: true }
    ],
    hint: 'k = pca.n_components_',
    solution: 'def solution(pca):\n    k = pca.n_components_\n    return k\n',
    walk: 'n_components is what you asked for. n_components_, with the _ at the end, is what fit chose.',
    complexity: 'n/a' },

  /* ---------- Put it together ---------- */

  { topic: 'unsup', id: 'unsup-22', title: 'Scale, then KMeans, in a pipeline',
    idea: 'make_pipeline(StandardScaler(), KMeans(...)) scales the columns, then finds the groups.',
    brief: 'Make a pipeline of StandardScaler() and KMeans(n_clusters=3, n_init=10, random_state=0). Save it in model. Return labels.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_PIPE + '\ndef solution(X):\n    # model = ...\n    labels = model.fit_predict(X)\n    return labels\n',
    setup: CDATA,
    examples: [{ in: 'solution(X)', out: '[2, 2, 0, 0, 1, 1]' }],
    tests: [
      { call: 'solution(X)', expect: '[2, 2, 0, 0, 1, 1]' },
      { call: 'len(solution(XS))', expect: '150', name: 'one label per row' },
      { call: 'solution(XS)', expect: 'LS', name: 'scaled first', hidden: true },
      { call: 'solution(XB)', expect: 'LB2', name: 'other data', hidden: true }
    ],
    hint: 'model = make_pipeline(StandardScaler(), KMeans(n_clusters=3, n_init=10, random_state=0))',
    solution: IMP_PIPE + '\ndef solution(X):\n    model = make_pipeline(StandardScaler(), KMeans(n_clusters=3, n_init=10, random_state=0))\n    labels = model.fit_predict(X)\n    return labels\n',
    walk: 'Scaling puts every column on the same size, so a big column cannot decide the groups alone.',
    complexity: 'n/a', capstone: true },

  { topic: 'unsup', id: 'unsup-23', title: 'Group, then score the groups',
    idea: 'Put it together: group the rows with the pipeline, then rate the groups with silhouette_score.',
    brief: 'Make the same pipeline, get labels with fit_predict, then score them on X with silhouette_score. Return score.',
    fn: 'solution', sig: 'def solution(X)',
    starter: IMP_PIPE + 'from sklearn.metrics import silhouette_score\n\ndef solution(X):\n    # model = ...\n    # labels = ...\n    # score = ...\n    return score\n',
    setup: CDATA, tol: 0.001,
    examples: [{ in: 'solution(X)', out: '0.799' }],
    tests: [
      { call: 'solution(X)', expect: '0.799' },
      { call: '-1 <= solution(XB) <= 1', expect: 'True', name: 'between -1 and 1' },
      { call: 'solution(XS)', expect: 'SS', name: 'scaled first', hidden: true },
      { call: 'solution(XB)', expect: 'SB2', name: 'other data', hidden: true }
    ],
    hint: 'score = silhouette_score(X, labels)',
    solution: IMP_PIPE + 'from sklearn.metrics import silhouette_score\n\ndef solution(X):\n    model = make_pipeline(StandardScaler(), KMeans(n_clusters=3, n_init=10, random_state=0))\n    labels = model.fit_predict(X)\n    score = silhouette_score(X, labels)\n    return score\n',
    walk: 'Three lines: make, fit_predict, score. The score is measured on X itself.',
    complexity: 'n/a', capstone: true }

  );
})();
