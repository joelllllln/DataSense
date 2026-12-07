/* pandas Trainer — app configuration (read by ../trainer/engine.js). */
window.TRAINER = {
  id: 'pandas', name: 'pandas Trainer', short: 'pandas', needs: ['pandas'], bigInputs: false, examMinutes: 45, budget: 15,
  preimport: 'import numpy as np\nimport pandas as pd',
  intro: 'One tiny pandas idea per lesson, in order. Write the code, run the tests. Works offline once Python and pandas have downloaded.',
  topics: [
    { id: 'basics', name: 'Series & DataFrames', blurb: 'Build a Series and a DataFrame, index, columns, dtypes, shape, head, rename, set and reset the index.' },
    { id: 'select', name: 'Selecting rows & columns', blurb: 'df[col], loc, iloc, boolean filters, & and |, isin, between, query, str.contains.' },
    { id: 'clean', name: 'Cleaning data', blurb: 'isna, dropna, fillna, astype, to_numeric, strip and lower, replace, drop_duplicates, to_datetime.' },
    { id: 'newcols', name: 'New columns & apply', blurb: 'Column maths, np.where, assign, map, apply, cut and qcut, rank, shift, diff, pct_change, cumsum.' },
    { id: 'group', name: 'GroupBy', blurb: 'groupby + agg, size vs count, several aggregations, named agg, transform, filter, two keys, top n per group.' },
    { id: 'combine', name: 'Merge, join, concat', blurb: 'merge inner/left/outer, different key names, indicator, suffixes, concat rows and columns, join on index.' },
    { id: 'reshape', name: 'Pivot & reshape', blurb: 'pivot_table, pivot, melt, stack, unstack, crosstab, wide to long and back, MultiIndex basics.' },
    { id: 'time', name: 'Dates & time series', blurb: 'to_datetime, the dt accessor, date filters, resample, rolling, shift and lag, date differences.' },
    { id: 'strings', name: 'Text & categories', blurb: 'str.split, extract, contains, replace, len, category dtype, get_dummies, value_counts.' },
    { id: 'analysis', name: 'Analysis pipelines', blurb: 'describe, corr, nlargest, shares of total, group percentages, join + group + pivot chains. Capstones.' }
  ],
  links: [{ href: '../numpy/', text: 'NumPy Trainer' }, { href: '../sklearn/', text: 'scikit-learn Trainer' }, { href: '../codility/', text: 'Codility Trainer' }]
};
