(function () {
  window.LESSONS = window.LESSONS || [];
  window.LESSONS.push(
  { topic: 'flow', id: 'flow-01', title: 'Fit, then predict',
    idea: 'Every scikit-learn model works the same: make it, .fit(X, y), then .predict(X_new).',
    brief: 'Fit a LinearRegression on X and y, then return the predictions for X_new as a NumPy array.', fn: 'solution', sig: 'def solution(X, y, X_new)',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    # your code here\n    pass\n',
    setup: 'import numpy as np\nX = np.array([[1], [2], [3], [4]])\ny = np.array([2, 4, 6, 8])\nXn = np.array([[5], [10]])',
    examples: [{ in: 'solution(X, y, Xn).round(2)', out: 'np.array([10., 20.])' }],
    tests: [{ call: 'solution(X, y, Xn).round(2)', expect: 'np.array([10., 20.])' }, { call: 'solution(X, y, Xn).shape', expect: '(2,)' }, { call: 'solution(X, y, X).round(2)', expect: 'y.astype(float)' }, { call: 'solution(X * 2, y, np.array([[20]])).round(2)', expect: 'np.array([20.])', hidden: true }],
    hint: 'model = LinearRegression(); model.fit(X, y); return model.predict(X_new)', solution: 'from sklearn.linear_model import LinearRegression\n\ndef solution(X, y, X_new):\n    model = LinearRegression()\n    model.fit(X, y)\n    return model.predict(X_new)\n', walk: 'fit learns from X and y. predict applies what it learned to new rows.', complexity: 'O(n)' });
})();
