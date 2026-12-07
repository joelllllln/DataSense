/* NumPy Trainer — app configuration (read by ../trainer/engine.js). */
window.TRAINER = {
  id: 'numpy', name: 'NumPy Trainer', short: 'NumPy', needs: ['numpy'], bigInputs: true, examMinutes: 45, budget: 10,
  preimport: 'import numpy as np',
  intro: 'One tiny NumPy idea per lesson, in order. Write the code, run the tests. Works offline once Python and NumPy have downloaded.',
  topics: [
    { id: 'make', name: 'Making arrays', blurb: 'np.array, zeros, ones, arange, linspace, shape, dtype, reshape, random with a seed.' },
    { id: 'index', name: 'Indexing & slicing', blurb: 'One item, slices, rows and columns, boolean masks, fancy indexing, np.where, copies vs views.' },
    { id: 'math', name: 'Maths & broadcasting', blurb: 'Element-wise maths, scalar and row/column broadcasting, sqrt/exp/log, clip, round, comparisons.' },
    { id: 'agg', name: 'Aggregations & axes', blurb: 'sum, mean, min, max, argmax, cumsum, std, percentile, any/all, counting with masks, NaN-safe versions.' },
    { id: 'shape', name: 'Reshaping & combining', blurb: 'reshape(-1), ravel, transpose, concatenate, vstack, hstack, stack, split, newaxis, tile, repeat.' },
    { id: 'sortsearch', name: 'Sorting & searching', blurb: 'sort, argsort, sort a table by a column, top-k, searchsorted, unique with counts, isin, nonzero.' },
    { id: 'linalg', name: 'Linear algebra & stats', blurb: 'dot, @, norms, solve, inverse, correlation, covariance, z-scores, min-max scaling, one-hot, distances.' },
    { id: 'vector', name: 'Vectorising & speed', blurb: 'Replace the loop with array maths: where, diff, cumsum tricks, moving averages, pairwise distances. Capstones.' }
  ],
  links: [{ href: '../pandas/', text: 'pandas Trainer' }, { href: '../sklearn/', text: 'scikit-learn Trainer' }, { href: '../codility/', text: 'Codility Trainer' }]
};
