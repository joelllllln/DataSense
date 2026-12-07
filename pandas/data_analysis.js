/* pandas Trainer - topic: analysis (Analysis pipelines). Lessons chain ideas from earlier topics
   into small realistic analyses on sales, HR and web-traffic frames. */
(function () {
  window.LESSONS = window.LESSONS || [];

  var HR = 'HR = pd.DataFrame({\n' +
    '    "name": ["Ana", "Ben", "Cal", "Dee", "Eli", "Fay", "Gus", "Hal", "Ivy", "Jon", "Kim", "Lou"],\n' +
    '    "dept": ["Sales", "Sales", "Sales", "IT", "IT", "IT", "IT", "HR", "HR", "Ops", "Ops", "Ops"],\n' +
    '    "age": [24, 31, 45, 29, 38, 52, 41, 35, 27, 48, 33, 58],\n' +
    '    "salary": [42000, 51000, 67000, 58000, 72000, 91000, 64000, 49000, 44000, 61000, 47000, 55000]})\n';

  var SALES = 'SALES = pd.DataFrame({\n' +
    '    "order_id": range(101, 113),\n' +
    '    "region": ["North", "South", "North", "East", "South", "East", "North", "West", "South", "East", "West", "North"],\n' +
    '    "product": ["Pen", "Desk", "Lamp", "Pen", "Lamp", "Desk", "Desk", "Pen", "Pen", "Lamp", "Desk", "Lamp"],\n' +
    '    "units": [10, 2, 4, 25, 3, 1, 3, 12, 8, 5, 2, 6],\n' +
    '    "price": [2.5, 180.0, 35.0, 2.5, 35.0, 180.0, 180.0, 2.5, 2.5, 35.0, 180.0, 35.0]})\n' +
    'SALES["revenue"] = SALES["units"] * SALES["price"]\n';

  window.LESSONS.push(

  { topic: 'analysis', id: 'analysis-01', title: 'Quick numeric summary',
    idea: 'df.describe() gives count, mean, std, min, the quartiles and max for every numeric column in one table. Chain .round(2) so the report is readable.',
    brief: 'df is an HR frame with text and numeric columns. Return df.describe() rounded to 2 decimals: a DataFrame whose rows are count, mean, std, min, 25%, 50%, 75%, max and whose columns are the numeric columns of df.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: HR + 'ONE = pd.DataFrame({"team": ["A", "B", "C"], "score": [1.0, 2.0, 4.0]})\n' +
      'GAPS = pd.DataFrame({"x": [1.0, np.nan, 3.0, 5.0], "y": [2, 4, 6, 8]})\n',
    examples: [{ in: 'solution(HR).loc["mean", "salary"]', out: '58416.67' }, { in: 'solution(HR).shape', out: '(8, 2)' }],
    tests: [
      { call: 'solution(HR)', expect: 'HR.describe().round(2)' },
      { call: 'solution(HR).loc["mean", "salary"]', expect: '58416.67', name: 'mean salary' },
      { call: 'list(solution(HR).index)', expect: '["count", "mean", "std", "min", "25%", "50%", "75%", "max"]', name: 'row labels' },
      { call: 'list(solution(ONE).columns)', expect: '["score"]', name: 'text columns are left out' },
      { call: 'solution(GAPS).loc["count", "x"]', expect: '3.0', name: 'NaN is not counted', hidden: true },
      { call: 'solution(GAPS).loc["std", "y"]', expect: '2.58', name: 'rounded to 2 dp', hidden: true }
    ],
    hint: 'describe() already returns a DataFrame, so .round(2) can go straight after it.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return df.describe().round(2)\n',
    walk: 'describe() looks only at numeric columns and computes eight statistics for each. The result is a normal DataFrame, so round(2) works on it like on any other. Missing values are skipped, which is why count can be smaller than the number of rows.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-02', title: 'Correlation between two columns',
    idea: 's1.corr(s2) gives the Pearson correlation between two Series: a number from -1 to 1. Wrap it in float() and round() to hand back a plain Python float.',
    brief: 'df is an HR frame; a and b are column names. Return the correlation between df[a] and df[b] as a float rounded to 3 decimals.',
    fn: 'solution', sig: 'def solution(df, a, b)',
    starter: 'import pandas as pd\n\ndef solution(df, a, b):\n    # your code here\n    pass\n',
    setup: HR + 'HR["years"] = HR["age"] - 22\n' +
      'HR["bonus"] = [9.0, 8.5, 6.0, 8.0, 7.0, 4.0, 6.5, 7.5, 8.8, 5.0, 7.8, 3.0]\n' +
      'GAPS = pd.DataFrame({"x": [1.0, 2.0, np.nan, 4.0, 5.0], "y": [2.0, 4.0, 100.0, 8.0, 10.0]})\n',
    examples: [{ in: 'solution(HR, "age", "salary")', out: '0.631' }],
    tests: [
      { call: 'solution(HR, "age", "salary")', expect: '0.631' },
      { call: 'solution(HR, "age", "years")', expect: '1.0', name: 'a shifted copy correlates perfectly' },
      { call: 'solution(HR, "age", "bonus")', expect: 'round(float(HR["age"].corr(HR["bonus"])), 3)', name: 'negative correlation' },
      { call: 'solution(HR, "salary", "age")', expect: 'solution(HR, "age", "salary")', name: 'order does not matter' },
      { call: 'type(solution(HR, "age", "salary")).__name__', expect: '"float"', name: 'plain float', hidden: true },
      { call: 'solution(GAPS, "x", "y")', expect: '1.0', name: 'NaN rows are skipped', hidden: true }
    ],
    hint: 'df[a].corr(df[b]) is the whole calculation; the rest is float() and round(..., 3).',
    solution: 'import pandas as pd\n\ndef solution(df, a, b):\n    return round(float(df[a].corr(df[b])), 3)\n',
    walk: 'Series.corr pairs the two columns row by row, drops rows where either is NaN, and returns the Pearson coefficient. It comes back as a numpy float, so float() turns it into the plain float the brief asks for, and round(x, 3) trims it.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-03', title: 'Top three rows, chosen columns',
    idea: 'df.nlargest(3, col) returns the three rows with the biggest values in col, biggest first. Chaining [cols] keeps only the columns you want to show.',
    brief: 'df is a sales frame. Return the 3 rows with the largest values in column col, keeping only the columns listed in cols (in that order). Keep the original row index. If df has fewer than 3 rows, return all of them.',
    fn: 'solution', sig: 'def solution(df, col, cols)',
    starter: 'import pandas as pd\n\ndef solution(df, col, cols):\n    # your code here\n    pass\n',
    setup: SALES + 'TWO = SALES.head(2)\n',
    examples: [{ in: 'solution(SALES, "revenue", ["order_id", "revenue"])', out: 'pd.DataFrame({"order_id": [107, 102, 111], "revenue": [540.0, 360.0, 360.0]}, index=[6, 1, 10])' }],
    tests: [
      { call: 'solution(SALES, "revenue", ["order_id", "revenue"])', expect: 'pd.DataFrame({"order_id": [107, 102, 111], "revenue": [540.0, 360.0, 360.0]}, index=[6, 1, 10])' },
      { call: 'solution(SALES, "units", ["region", "units"])', expect: 'SALES.sort_values("units", ascending=False, kind="stable").head(3)[["region", "units"]]', name: 'another column' },
      { call: 'list(solution(SALES, "price", ["product"]).columns)', expect: '["product"]', name: 'one column kept' },
      { call: 'solution(SALES, "revenue", ["order_id", "revenue"]).shape', expect: '(3, 2)', name: 'shape' },
      { call: 'solution(TWO, "revenue", ["order_id"])', expect: 'TWO[["order_id"]].sort_values("order_id", ascending=False)', name: 'fewer than 3 rows', hidden: true },
      { call: 'list(solution(SALES, "revenue", ["order_id", "revenue"]).index)', expect: '[6, 1, 10]', name: 'index is kept', hidden: true }
    ],
    hint: 'nlargest first, then select the columns with a list in square brackets.',
    solution: 'import pandas as pd\n\ndef solution(df, col, cols):\n    return df.nlargest(3, col)[cols]\n',
    walk: 'nlargest(3, col) is a faster and clearer way to write sort_values(col, ascending=False).head(3). Ties keep their original order. The result is a normal frame, so [cols] picks the columns to show, and the original index labels stay so you can trace each row back.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-04', title: 'Share of the total',
    idea: 'Dividing a column by its own sum, df[col] / df[col].sum(), turns amounts into shares that add up to 1. Round the result so the report is tidy.',
    brief: 'df is a sales frame. Return a Series with the share of the grand total that each row of column col represents, rounded to 3 decimals. Keep the index of df.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # your code here\n    pass\n',
    setup: SALES + 'ONE = SALES.head(1)\n',
    examples: [{ in: 'solution(SALES, "revenue").head(3)', out: 'pd.Series([0.011, 0.163, 0.063])' }],
    tests: [
      { call: 'solution(SALES, "revenue")', expect: '(SALES["revenue"] / SALES["revenue"].sum()).round(3)' },
      { call: 'solution(SALES, "units")', expect: 'pd.Series([10, 2, 4, 25, 3, 1, 3, 12, 8, 5, 2, 6]).div(81).round(3)', name: 'units column' },
      { call: 'round(float(solution(SALES, "revenue").sum()), 2)', expect: '1.0', name: 'shares add to 1' },
      { call: 'solution(SALES, "revenue")[6]', expect: '0.245', name: 'biggest order' },
      { call: 'solution(ONE, "revenue")', expect: 'pd.Series([1.0])', name: 'one row is the whole total', hidden: true },
      { call: 'list(solution(SALES, "revenue").index)', expect: 'list(range(12))', name: 'index is kept', hidden: true }
    ],
    hint: 'A Series divided by a single number divides every element.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return (df[col] / df[col].sum()).round(3)\n',
    walk: 'df[col].sum() is one number; dividing the whole column by it broadcasts the division to every row. The index comes along untouched. Rounding to 3 decimals keeps shares like 0.245 readable, and they still add up to about 1.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-05', title: 'Percentage of the grand total per group',
    idea: 'Group sums divided by the overall sum give each group\'s percentage of the total: df.groupby(key)[col].sum() / df[col].sum() * 100. The result is one number per group.',
    brief: 'df is a sales frame. Return a Series indexed by key (sorted, as groupby leaves it) holding each group\'s percentage of the grand total of col, rounded to 1 decimal.',
    fn: 'solution', sig: 'def solution(df, key, col)',
    starter: 'import pandas as pd\n\ndef solution(df, key, col):\n    # your code here\n    pass\n',
    setup: SALES + 'ONE = SALES[SALES["region"] == "West"]\n',
    examples: [{ in: 'solution(SALES, "region", "revenue")', out: 'pd.Series([18.9, 41.4, 22.0, 17.7], index=["East", "North", "South", "West"])' }],
    tests: [
      { call: 'solution(SALES, "region", "revenue")', expect: 'pd.Series([18.9, 41.4, 22.0, 17.7], index=["East", "North", "South", "West"])' },
      { call: 'solution(SALES, "product", "units")', expect: '(SALES.groupby("product")["units"].sum() / 81 * 100).round(1)', name: 'product and units' },
      { call: 'round(float(solution(SALES, "region", "revenue").sum()), 0)', expect: '100.0', name: 'adds to 100' },
      { call: 'list(solution(SALES, "product", "revenue").index)', expect: '["Desk", "Lamp", "Pen"]', name: 'groups are the index' },
      { call: 'solution(ONE, "region", "revenue")', expect: 'pd.Series([100.0], index=["West"])', name: 'one group takes everything', hidden: true },
      { call: 'solution(SALES, "region", "units")["East"]', expect: '38.3', name: 'East units', hidden: true }
    ],
    hint: 'The numerator is a groupby sum; the denominator is the plain column sum.',
    solution: 'import pandas as pd\n\ndef solution(df, key, col):\n    return (df.groupby(key)[col].sum() / df[col].sum() * 100).round(1)\n',
    walk: 'groupby(key)[col].sum() gives one total per group, indexed by the group name. Dividing by the column\'s overall sum and multiplying by 100 turns each into a percentage. Sorting is free: groupby sorts the keys by default.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-06', title: 'Rank inside each group',
    idea: 'df.groupby(key)[col].rank() ranks every row against the other rows of its own group and returns a Series aligned with df. ascending=False makes 1 the biggest; method="min" gives tied rows the same rank.',
    brief: 'df is a sales frame. Return a Series, aligned with the index of df, giving each row\'s rank of col within its key group: 1 for the biggest value, ties share the lowest rank (method="min").',
    fn: 'solution', sig: 'def solution(df, key, col)',
    starter: 'import pandas as pd\n\ndef solution(df, key, col):\n    # your code here\n    pass\n',
    setup: SALES + 'TIES = pd.DataFrame({"g": ["a", "a", "a", "b"], "v": [5, 5, 1, 7]})\n',
    examples: [{ in: 'solution(SALES, "region", "revenue").head(4)', out: 'pd.Series([4.0, 1.0, 3.0, 3.0])' }],
    tests: [
      { call: 'solution(SALES, "region", "revenue")', expect: 'pd.Series([4.0, 1.0, 3.0, 3.0, 2.0, 1.0, 1.0, 2.0, 3.0, 2.0, 1.0, 2.0])' },
      { call: 'solution(SALES, "product", "units")', expect: 'SALES.groupby("product")["units"].rank(ascending=False, method="min")', name: 'units within product' },
      { call: 'int((solution(SALES, "region", "revenue") == 1).sum())', expect: '4', name: 'one leader per region' },
      { call: 'list(solution(SALES, "region", "revenue").index)', expect: 'list(range(12))', name: 'aligned with df' },
      { call: 'solution(TIES, "g", "v")', expect: 'pd.Series([1.0, 1.0, 3.0, 1.0])', name: 'ties share the rank', hidden: true },
      { call: 'solution(SALES, "region", "revenue")[0]', expect: '4.0', name: 'smallest North order is 4th', hidden: true }
    ],
    hint: 'groupby(key)[col].rank(ascending=False, method="min") does everything in one call.',
    solution: 'import pandas as pd\n\ndef solution(df, key, col):\n    return df.groupby(key)[col].rank(ascending=False, method="min")\n',
    walk: 'rank on a groupby is a transform: it keeps one value per original row instead of one per group, so the result lines up with df. ascending=False counts from the top, and method="min" means two rows tied for first both get 1 and the next row gets 3.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-07', title: 'How many items make 80 percent',
    idea: 'Sort the shares from biggest to smallest and take .cumsum(): the running total shows how much of the whole the top k items cover. Count how many are needed to pass a threshold.',
    brief: 'df is a sales frame. Sort col from biggest to smallest, compute each row\'s share of the total and the cumulative share. Return, as an int, the smallest number of rows whose cumulative share reaches at least 0.8.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # share = df[col] / df[col].sum()\n    # your code here\n    pass\n',
    setup: SALES + 'ONE = SALES.head(1)\n' +
      'SKEW = pd.DataFrame({"v": [90, 3, 3, 2, 1, 1]})\n' +
      'FLAT = pd.DataFrame({"v": [7, 7, 7, 7, 7, 7, 7]})\n',
    examples: [{ in: 'solution(SALES, "revenue")', out: '6' }],
    tests: [
      { call: 'solution(SALES, "revenue")', expect: '6' },
      { call: 'solution(SALES, "units")', expect: '6', name: 'units column' },
      { call: 'solution(SKEW, "v")', expect: '1', name: 'one giant item' },
      { call: 'solution(ONE, "revenue")', expect: '1', name: 'one row' },
      { call: 'solution(FLAT, "v")', expect: '6', name: 'all equal', hidden: true },
      { call: 'type(solution(SALES, "revenue")).__name__', expect: '"int"', name: 'plain int', hidden: true }
    ],
    hint: 'Count how many cumulative shares are still below 0.8, then add one.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    share = df[col].sort_values(ascending=False) / df[col].sum()\n    cum = share.cumsum()\n    return int((cum < 0.8).sum() + 1)\n',
    walk: 'After sorting, cumsum() of the shares gives the running total: the first value is the biggest share, the second is the top two together, and so on. Every position still below 0.8 is not yet enough, so the count of those positions plus one is the first position that reaches 80 percent. int() turns the numpy count into a Python int.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-08', title: 'Year-over-year change per region',
    idea: 'pivot_table puts years in rows and regions in columns; .pct_change() then compares each year with the one above it, column by column. The first year has nothing to compare with, so it is NaN.',
    brief: 'df has columns year, region and revenue (several rows per year and region). Return a DataFrame with one row per year (sorted) and one column per region holding the fractional change of total revenue versus the previous year, rounded to 3 decimals. The first row is all NaN.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # pivot_table(index=..., columns=..., values=..., aggfunc="sum")\n    # your code here\n    pass\n',
    setup: 'Y = pd.DataFrame({"year": [2022] * 4 + [2023] * 4 + [2024] * 4,\n' +
      '                  "region": ["North", "South", "East", "West"] * 3,\n' +
      '                  "revenue": [100, 80, 60, 40, 110, 72, 66, 50, 121, 90, 60, 45]})\n' +
      'SPLIT = pd.DataFrame({"year": [2023, 2023, 2024, 2024, 2024], "region": ["A", "A", "A", "A", "B"],\n' +
      '                      "revenue": [10, 10, 15, 15, 5]})\n' +
      'ONEYEAR = Y[Y["year"] == 2022]\n' +
      'EXP = pd.DataFrame({"East": [np.nan, 0.1, -0.091], "North": [np.nan, 0.1, 0.1], "South": [np.nan, -0.1, 0.25],\n' +
      '                    "West": [np.nan, 0.25, -0.1]}, index=[2022, 2023, 2024])\n',
    examples: [{ in: 'solution(Y).loc[2023, "West"]', out: '0.25' }, { in: 'solution(Y).shape', out: '(3, 4)' }],
    tests: [
      { call: 'solution(Y)', expect: 'EXP' },
      { call: 'solution(Y).loc[2024, "South"]', expect: '0.25', name: 'South grew 25 percent' },
      { call: 'list(solution(Y).columns)', expect: '["East", "North", "South", "West"]', name: 'regions are columns' },
      { call: 'bool(solution(Y).iloc[0].isna().all())', expect: 'True', name: 'first year is NaN' },
      { call: 'solution(SPLIT).loc[2024, "A"]', expect: '0.5', name: 'rows are summed before comparing', hidden: true },
      { call: 'solution(ONEYEAR).shape', expect: '(1, 4)', name: 'a single year', hidden: true }
    ],
    hint: 'pivot_table(index="year", columns="region", values="revenue", aggfunc="sum"), then pct_change(), then round(3).',
    solution: 'import pandas as pd\n\ndef solution(df):\n    wide = df.pivot_table(index="year", columns="region", values="revenue", aggfunc="sum")\n    return wide.pct_change().round(3)\n',
    walk: 'The pivot gives a year-by-region table of totals; because the index is sorted, each row is the year after the one above. pct_change() works down each column and returns (this - previous) / previous, which is exactly year-over-year growth. Rounding makes the numbers readable.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-09', title: 'A missing-value report',
    idea: 'df.isna().sum() counts missing values per column and df.isna().mean() * 100 gives the percentage. Put both into a new DataFrame to make a report with one row per column.',
    brief: 'df is a web-traffic frame. Return a DataFrame with columns column, missing and percent: one row per column of df (in the order of df.columns), the number of missing values, and the percentage of rows that are missing, rounded to 1 decimal. Use a default 0..n-1 index.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # df.isna().sum() and df.isna().mean()\n    # your code here\n    pass\n',
    setup: 'WEB = pd.DataFrame({"page": ["/", "/about", None, "/blog", "/"],\n' +
      '                    "visits": [120, np.nan, 80, np.nan, 95],\n' +
      '                    "bounce": [0.4, 0.5, np.nan, 0.3, 0.2],\n' +
      '                    "ref": [None] * 5})\n' +
      'EXP = pd.DataFrame({"column": ["page", "visits", "bounce", "ref"], "missing": [1, 2, 1, 5],\n' +
      '                    "percent": [20.0, 40.0, 20.0, 100.0]})\n' +
      'CLEAN = pd.DataFrame({"a": [1, 2, 3], "b": ["x", "y", "z"]})\n' +
      'THIRDS = pd.DataFrame({"v": [1.0, np.nan, 3.0]})\n',
    examples: [{ in: 'solution(WEB)', out: 'EXP' }],
    tests: [
      { call: 'solution(WEB)', expect: 'EXP' },
      { call: 'list(solution(WEB).columns)', expect: '["column", "missing", "percent"]', name: 'report columns' },
      { call: 'list(solution(WEB)["column"])', expect: '["page", "visits", "bounce", "ref"]', name: 'one row per column, in order' },
      { call: 'solution(CLEAN)', expect: 'pd.DataFrame({"column": ["a", "b"], "missing": [0, 0], "percent": [0.0, 0.0]})', name: 'nothing missing' },
      { call: 'solution(THIRDS)["percent"][0]', expect: '33.3', name: 'rounded to 1 dp', hidden: true },
      { call: 'list(solution(WEB).index)', expect: '[0, 1, 2, 3]', name: 'default index', hidden: true }
    ],
    hint: 'Build pd.DataFrame({"column": df.columns, "missing": ..., "percent": ...}); use .values on the two Series so their index is not used.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    miss = df.isna().sum()\n    pct = (df.isna().mean() * 100).round(1)\n    return pd.DataFrame({"column": df.columns, "missing": miss.values, "percent": pct.values})\n',
    walk: 'isna() gives a True/False frame; sum() counts the Trues per column and mean() gives the fraction, because True counts as 1. Both results are indexed by column name, so taking .values and pairing them with df.columns in a new frame gives a clean report with a 0..n-1 index.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-10', title: 'Outliers by the IQR rule',
    idea: 's.quantile([0.25, 0.75]) gives the first and third quartiles. Values below Q1 - 1.5 * IQR or above Q3 + 1.5 * IQR are outliers; a boolean filter with | picks those rows.',
    brief: 'df is an HR frame. Using the IQR rule on column col (IQR = Q3 - Q1, quantiles with the default method), return the rows of df whose col value lies outside the fences Q1 - 1.5 * IQR and Q3 + 1.5 * IQR. Keep all columns and the original index. Return an empty frame if there are none.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # q1, q3 = df[col].quantile([0.25, 0.75])\n    # your code here\n    pass\n',
    setup: 'PAY = pd.DataFrame({"name": list("ABCDEFGHIJKLM"), "dept": ["IT"] * 13,\n' +
      '                    "salary": [42, 45, 47, 49, 51, 55, 58, 61, 64, 67, 72, 150, 5]})\n' +
      'TAME = PAY.iloc[:11]\n' +
      'HOURS = pd.DataFrame({"h": [38, 40, 40, 41, 39, 40, 42, 80, 38, 40, 0]})\n',
    examples: [{ in: 'list(solution(PAY, "salary")["name"])', out: '["L", "M"]' }],
    tests: [
      { call: 'solution(PAY, "salary")', expect: 'PAY.iloc[[11, 12]]' },
      { call: 'list(solution(PAY, "salary").index)', expect: '[11, 12]', name: 'original index kept' },
      { call: 'solution(PAY, "salary").shape', expect: '(2, 3)', name: 'all columns kept' },
      { call: 'solution(TAME, "salary").shape', expect: '(0, 3)', name: 'no outliers gives an empty frame' },
      { call: 'list(solution(HOURS, "h")["h"])', expect: '[80, 0]', name: 'both fences', hidden: true },
      { call: 'solution(HOURS, "h")', expect: 'HOURS.iloc[[7, 10]]', name: 'hours frame', hidden: true }
    ],
    hint: 'Compute low = q1 - 1.5 * iqr and high = q3 + 1.5 * iqr, then filter with (df[col] < low) | (df[col] > high).',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    q1, q3 = df[col].quantile([0.25, 0.75])\n    iqr = q3 - q1\n    low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return df[(df[col] < low) | (df[col] > high)]\n',
    walk: 'quantile([0.25, 0.75]) returns a two-element Series, so q1, q3 = ... unpacks it. The fences sit 1.5 IQRs beyond the quartiles. Two comparisons joined with | give a boolean mask, and df[mask] keeps only the rows where it is True, index and all columns included.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-11', title: 'Average salary per age band',
    idea: 'pd.cut(df[col], bins, labels=...) turns ages into bands; passing that Series straight to groupby averages another column per band. Use observed=True so empty bands are left out.',
    brief: 'df is an HR frame; bins is a list of bin edges and labels the matching band names. Cut df["age"] into those bands and return a Series of the mean salary per band, rounded to 1 decimal, indexed by band. Bands with nobody in them must not appear.',
    fn: 'solution', sig: 'def solution(df, bins, labels)',
    starter: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    # bands = pd.cut(df["age"], bins=bins, labels=labels)\n    # your code here\n    pass\n',
    setup: HR + 'BINS = [0, 30, 40, 50, 100]\nLABELS = ["<30", "30s", "40s", "50+"]\n' +
      'EXP = HR.groupby(pd.cut(HR["age"], bins=BINS, labels=LABELS), observed=True)["salary"].mean().round(1)\n' +
      'YOUNG = HR[HR["age"] < 40]\n' +
      'EXP_YOUNG = YOUNG.groupby(pd.cut(YOUNG["age"], bins=BINS, labels=LABELS), observed=True)["salary"].mean().round(1)\n' +
      'EXP_TWO = HR.groupby(pd.cut(HR["age"], bins=[0, 40, 100], labels=["junior", "senior"]), observed=True)["salary"].mean().round(1)\n',
    examples: [{ in: 'solution(HR, BINS, LABELS).tolist()', out: '[48000.0, 54750.0, 64000.0, 73000.0]' }],
    tests: [
      { call: 'solution(HR, BINS, LABELS)', expect: 'EXP' },
      { call: 'list(solution(HR, BINS, LABELS).index.astype(str))', expect: '["<30", "30s", "40s", "50+"]', name: 'bands are the index' },
      { call: 'solution(HR, BINS, LABELS).tolist()', expect: '[48000.0, 54750.0, 64000.0, 73000.0]', name: 'values' },
      { call: 'solution(HR, [0, 40, 100], ["junior", "senior"])', expect: 'EXP_TWO', name: 'two bands' },
      { call: 'solution(YOUNG, BINS, LABELS)', expect: 'EXP_YOUNG', name: 'empty bands are dropped', hidden: true },
      { call: 'len(solution(YOUNG, BINS, LABELS))', expect: '2', name: 'only two bands present', hidden: true }
    ],
    hint: 'groupby accepts a Series as the key: df.groupby(bands, observed=True)["salary"].mean().',
    solution: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    bands = pd.cut(df["age"], bins=bins, labels=labels)\n    return df.groupby(bands, observed=True)["salary"].mean().round(1)\n',
    walk: 'pd.cut maps each age to the band it falls in and returns a categorical Series aligned with df. groupby does not need a column name: any aligned Series works as the key. The categories are the index of the result; observed=True keeps only bands that actually have rows.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-12', title: 'Top product per region',
    idea: 'A pivot_table of totals with regions as rows and products as columns, followed by .idxmax(axis=1), names the column with the biggest value in each row: the best product per region.',
    brief: 'df is a sales frame; key, cat and col are column names. Return a Series indexed by key (sorted) whose values are the cat with the largest total of col inside that key group. Combinations that never occur count as 0.',
    fn: 'solution', sig: 'def solution(df, key, cat, col)',
    starter: 'import pandas as pd\n\ndef solution(df, key, cat, col):\n    # pivot_table(..., aggfunc="sum", fill_value=0) then idxmax(axis=1)\n    # your code here\n    pass\n',
    setup: 'SH = pd.DataFrame({"region": ["North", "North", "North", "South", "South", "East", "East", "East", "West"],\n' +
      '                   "product": ["Pen", "Lamp", "Pen", "Desk", "Pen", "Lamp", "Lamp", "Desk", "Pen"],\n' +
      '                   "units": [10, 4, 15, 2, 8, 5, 6, 1, 12],\n' +
      '                   "revenue": [25.0, 140.0, 37.5, 360.0, 20.0, 175.0, 210.0, 180.0, 30.0]})\n' +
      'ONE = SH[SH["region"] == "West"]\n',
    examples: [{ in: 'solution(SH, "region", "product", "revenue")', out: 'pd.Series(["Lamp", "Lamp", "Desk", "Pen"], index=["East", "North", "South", "West"])' }],
    tests: [
      { call: 'solution(SH, "region", "product", "revenue")', expect: 'pd.Series(["Lamp", "Lamp", "Desk", "Pen"], index=["East", "North", "South", "West"])' },
      { call: 'solution(SH, "region", "product", "units")', expect: 'pd.Series(["Lamp", "Pen", "Pen", "Pen"], index=["East", "North", "South", "West"])', name: 'by units the answer changes' },
      { call: 'solution(SH, "product", "region", "revenue")', expect: 'pd.Series(["South", "East", "North"], index=["Desk", "Lamp", "Pen"])', name: 'swap the roles' },
      { call: 'list(solution(SH, "region", "product", "revenue").index)', expect: '["East", "North", "South", "West"]', name: 'sorted keys' },
      { call: 'solution(ONE, "region", "product", "revenue")', expect: 'pd.Series(["Pen"], index=["West"])', name: 'one region, one product', hidden: true },
      { call: 'solution(SH, "region", "product", "revenue")["North"]', expect: '"Lamp"', name: 'two Pen rows still lose to Lamp', hidden: true }
    ],
    hint: 'pivot_table(index=key, columns=cat, values=col, aggfunc="sum", fill_value=0).idxmax(axis=1).',
    solution: 'import pandas as pd\n\ndef solution(df, key, cat, col):\n    wide = df.pivot_table(index=key, columns=cat, values=col, aggfunc="sum", fill_value=0)\n    return wide.idxmax(axis=1)\n',
    walk: 'The pivot sums col for every key and cat pair, with fill_value=0 for pairs that never happen. idxmax(axis=1) walks along each row and returns the column label where the maximum sits, so the result is one category name per key, indexed by key.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-13', title: 'Revenue per region from two tables',
    idea: 'When the grouping key lives in another table, merge first and group second: orders.merge(customers, on="customer_id") brings region onto every order, then groupby("region") can sum.',
    brief: 'orders has columns order_id, customer_id, units and price; customers has customer_id and region. Return a Series indexed by region (sorted) with the total revenue (units * price) of that region\'s orders. Use an inner merge: orders whose customer is unknown and customers with no orders are left out.',
    fn: 'solution', sig: 'def solution(orders, customers)',
    starter: 'import pandas as pd\n\ndef solution(orders, customers):\n    # merged = orders.merge(customers, on="customer_id")\n    # your code here\n    pass\n',
    setup: 'CUST = pd.DataFrame({"customer_id": [1, 2, 3, 4, 5], "region": ["North", "South", "North", "East", "West"]})\n' +
      'ORD = pd.DataFrame({"order_id": [1, 2, 3, 4, 5, 6, 7], "customer_id": [1, 2, 1, 3, 4, 2, 9],\n' +
      '                    "units": [2, 1, 5, 3, 1, 4, 10], "price": [10.0, 25.0, 10.0, 4.0, 99.0, 25.0, 1.0]})\n' +
      'EXP = pd.Series([99.0, 82.0, 125.0], index=["East", "North", "South"])\n' +
      'NOMATCH = ORD[ORD["customer_id"] == 9]\n',
    examples: [{ in: 'solution(ORD, CUST)', out: 'pd.Series([99.0, 82.0, 125.0], index=["East", "North", "South"])' }],
    tests: [
      { call: 'solution(ORD, CUST)', expect: 'EXP' },
      { call: 'list(solution(ORD, CUST).index)', expect: '["East", "North", "South"]', name: 'West has no orders and is absent' },
      { call: 'solution(ORD, CUST)["North"]', expect: '82.0', name: 'North adds two customers' },
      { call: 'round(float(solution(ORD, CUST).sum()), 1)', expect: '306.0', name: 'order 7 (unknown customer) is dropped' },
      { call: 'solution(ORD.head(2), CUST)', expect: 'pd.Series([20.0, 25.0], index=["North", "South"])', name: 'two orders', hidden: true },
      { call: 'len(solution(NOMATCH, CUST))', expect: '0', name: 'nothing matches', hidden: true }
    ],
    hint: 'After the merge, add a revenue column with units * price, then groupby("region")["revenue"].sum().',
    solution: 'import pandas as pd\n\ndef solution(orders, customers):\n    m = orders.merge(customers, on="customer_id")\n    m["revenue"] = m["units"] * m["price"]\n    return m.groupby("region")["revenue"].sum()\n',
    walk: 'merge with the default how="inner" keeps only orders whose customer_id appears in customers, and attaches that customer\'s region. Revenue is a plain column product. Grouping the merged frame by region and summing revenue gives one total per region, sorted by name.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-14', title: 'The best week',
    idea: 'Daily counts become weekly totals with set_index("date")["visits"].resample("W").sum(). pct_change() then measures week-on-week growth and idxmax() names the week that grew most.',
    brief: 'df is a web-traffic frame with a date column (datetime or text) and a visits column, one row per day. Convert date with pd.to_datetime, total the visits per calendar week (resample "W", weeks labelled by their Sunday), and return the week label (a Timestamp) with the largest percentage growth over the previous week.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # weekly = df.set_index("date")["visits"].resample("W").sum()\n    # your code here\n    pass\n',
    setup: 'rng = np.random.default_rng(0)\n' +
      'days = pd.date_range("2024-01-01", periods=35)\n' +
      'vis = 100 + 5 * np.arange(35) + rng.integers(-10, 10, 35)\n' +
      'vis[14:21] += 150\n' +
      'WEB = pd.DataFrame({"date": days, "visits": vis})\n' +
      'TEXT = pd.DataFrame({"date": days.strftime("%Y-%m-%d"), "visits": vis})\n' +
      'SHUF = WEB.sample(frac=1, random_state=0)\n' +
      'DROP = pd.DataFrame({"date": pd.date_range("2024-03-04", periods=21),\n' +
      '                     "visits": [50] * 7 + [10] * 7 + [40] * 7})\n',
    examples: [{ in: 'solution(WEB)', out: 'pd.Timestamp("2024-01-21")' }],
    tests: [
      { call: 'solution(WEB)', expect: 'pd.Timestamp("2024-01-21")' },
      { call: 'solution(TEXT)', expect: 'pd.Timestamp("2024-01-21")', name: 'dates given as text' },
      { call: 'solution(SHUF)', expect: 'pd.Timestamp("2024-01-21")', name: 'rows out of order' },
      { call: 'solution(DROP)', expect: 'pd.Timestamp("2024-03-24")', name: 'a dip then a rebound' },
      { call: 'solution(WEB).day_name()', expect: '"Sunday"', name: 'weeks end on Sunday', hidden: true },
      { call: 'solution(WEB.head(14))', expect: 'pd.Timestamp("2024-01-14")', name: 'only two weeks', hidden: true }
    ],
    hint: 'Convert the column, set it as the index, resample("W").sum(), pct_change(), idxmax().',
    solution: 'import pandas as pd\n\ndef solution(df):\n    s = df.assign(date=pd.to_datetime(df["date"])).set_index("date")["visits"]\n    weekly = s.resample("W").sum()\n    return weekly.pct_change().idxmax()\n',
    walk: 'resample needs a datetime index, so the date column is converted and set as the index first; resample also sorts, so row order does not matter. "W" buckets the days into weeks ending on Sunday and sum() totals each bucket. pct_change() is NaN for the first week and idxmax() skips NaN, returning the Timestamp label of the biggest jump.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-15', title: 'A product summary table',
    idea: 'Named aggregations, .agg(orders=("order_id", "count"), revenue=("revenue", "sum"), ...), build a report with chosen column names in one call. Sort it by the key figure and round it to finish.',
    brief: 'df is a sales frame with order_id, product, units, price and revenue. Return a DataFrame indexed by product with columns orders (number of orders), units (total units), revenue (total revenue) and avg_price (mean price), in that order, sorted by revenue from biggest to smallest and rounded to 2 decimals.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # groupby("product").agg(name=(column, function), ...)\n    # your code here\n    pass\n',
    setup: SALES + 'EXP = pd.DataFrame({"orders": [4, 4, 4], "units": [8, 18, 55], "revenue": [1440.0, 630.0, 137.5],\n' +
      '                    "avg_price": [180.0, 35.0, 2.5]}, index=["Desk", "Lamp", "Pen"])\n' +
      'MIX = SALES.copy()\n' +
      'MIX.loc[MIX["product"] == "Pen", "price"] = [2.0, 3.0, 2.5, 2.25]\n' +
      'MIX["revenue"] = MIX["units"] * MIX["price"]\n' +
      'ONE = SALES[SALES["product"] == "Lamp"]\n',
    examples: [{ in: 'solution(SALES)', out: 'EXP' }],
    tests: [
      { call: 'solution(SALES)', expect: 'EXP' },
      { call: 'list(solution(SALES).columns)', expect: '["orders", "units", "revenue", "avg_price"]', name: 'column names and order' },
      { call: 'list(solution(SALES).index)', expect: '["Desk", "Lamp", "Pen"]', name: 'sorted by revenue, biggest first' },
      { call: 'solution(MIX).loc["Pen", "avg_price"]', expect: '2.44', name: 'mean price rounded to 2 dp' },
      { call: 'solution(MIX).loc["Pen", "revenue"]', expect: '143.0', name: 'revenue is summed', hidden: true },
      { call: 'solution(ONE)', expect: 'pd.DataFrame({"orders": [4], "units": [18], "revenue": [630.0], "avg_price": [35.0]}, index=["Lamp"])', name: 'a single product', hidden: true }
    ],
    hint: 'Each keyword in agg is new_name=(source_column, "function"); then sort_values("revenue", ascending=False).round(2).',
    solution: 'import pandas as pd\n\ndef solution(df):\n    out = df.groupby("product").agg(orders=("order_id", "count"), units=("units", "sum"),\n                                    revenue=("revenue", "sum"), avg_price=("price", "mean"))\n    return out.sort_values("revenue", ascending=False).round(2)\n',
    walk: 'Named aggregation lets each output column take its own source column and function, and the keyword order fixes the column order. The grouped product names become the index. sort_values on revenue with ascending=False puts the best seller on top, and round(2) tidies the money and average columns.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'analysis', id: 'analysis-16', title: 'Capstone: a mini sales report',
    idea: 'A real analysis is a chain: clean the raw orders, merge in the product names, then group and pivot for the figures. Return several results together in a dict so each can be checked on its own.',
    brief: 'orders has order_id, date (text), product_id, units and price; it may contain exact duplicate rows and rows where units is NaN. products has product_id and product. Clean orders: drop duplicate rows, drop rows with missing units, convert date with pd.to_datetime. Merge in product (inner merge on product_id) and compute revenue = units * price. Return a dict with three keys: "total_revenue" (a float, rounded to 2), "best_product" (a str: the product with the highest total revenue) and "by_month" (a Series of total revenue per month, index is the month as text like "2024-01", sorted).',
    fn: 'solution', sig: 'def solution(orders, products)',
    starter: 'import pandas as pd\n\ndef solution(orders, products):\n    # 1 clean: drop_duplicates, dropna(subset=...), to_datetime\n    # 2 merge products, add revenue\n    # 3 group / pivot for the three figures\n    # your code here\n    pass\n',
    setup: 'PROD = pd.DataFrame({"product_id": [1, 2, 3, 4], "product": ["Pen", "Desk", "Lamp", "Chair"]})\n' +
      'RAW = pd.DataFrame({\n' +
      '    "order_id": [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10],\n' +
      '    "date": ["2024-01-05", "2024-01-20", "2024-01-20", "2024-02-02", "2024-02-14", "2024-02-28",\n' +
      '             "2024-03-03", "2024-03-15", "2024-03-29", "2024-01-11", "2024-03-30"],\n' +
      '    "product_id": [1, 2, 2, 3, 1, 2, 3, 1, 2, 9, 3],\n' +
      '    "units": [10, 1, 1, 2, np.nan, 2, 4, 30, 1, 5, 1],\n' +
      '    "price": [2.5, 180.0, 180.0, 35.0, 2.5, 180.0, 35.0, 2.5, 180.0, 1.0, 35.0]})\n' +
      'EXP_MONTH = pd.Series([205.0, 430.0, 430.0], index=["2024-01", "2024-02", "2024-03"])\n' +
      'SMALL = pd.DataFrame({"order_id": [1, 2], "date": ["2024-05-01", "2024-05-09"], "product_id": [4, 4],\n' +
      '                      "units": [2.0, 1.0], "price": [50.0, 50.0]})\n',
    examples: [{ in: 'solution(RAW, PROD)["total_revenue"]', out: '1065.0' }, { in: 'solution(RAW, PROD)["best_product"]', out: '"Desk"' }],
    tests: [
      { call: 'solution(RAW, PROD)["total_revenue"]', expect: '1065.0', name: 'total revenue' },
      { call: 'solution(RAW, PROD)["best_product"]', expect: '"Desk"', name: 'best product' },
      { call: 'solution(RAW, PROD)["by_month"]', expect: 'EXP_MONTH', name: 'revenue by month' },
      { call: 'sorted(solution(RAW, PROD).keys())', expect: '["best_product", "by_month", "total_revenue"]', name: 'exactly three keys' },
      { call: 'type(solution(RAW, PROD)["total_revenue"]).__name__', expect: '"float"', name: 'total is a plain float', hidden: true },
      { call: 'list(solution(RAW, PROD)["by_month"].index)', expect: '["2024-01", "2024-02", "2024-03"]', name: 'months as text, sorted', hidden: true },
      { call: 'solution(SMALL, PROD)["best_product"]', expect: '"Chair"', name: 'small frame, one product', hidden: true },
      { call: 'solution(SMALL, PROD)["by_month"]', expect: 'pd.Series([150.0], index=["2024-05"])', name: 'small frame, one month', hidden: true }
    ],
    hint: 'Clean with drop_duplicates().dropna(subset=["units"]), merge, then groupby("product")["revenue"].sum().idxmax() and a pivot_table on a month column made with dt.strftime("%Y-%m").',
    solution: 'import pandas as pd\n\ndef solution(orders, products):\n    o = orders.drop_duplicates().dropna(subset=["units"]).copy()\n    o["date"] = pd.to_datetime(o["date"])\n    o = o.merge(products, on="product_id")\n    o["revenue"] = o["units"] * o["price"]\n    o["month"] = o["date"].dt.strftime("%Y-%m")\n    total = round(float(o["revenue"].sum()), 2)\n    best = o.groupby("product")["revenue"].sum().idxmax()\n    by_month = o.pivot_table(index="month", values="revenue", aggfunc="sum")["revenue"]\n    return {"total_revenue": total, "best_product": str(best), "by_month": by_month}\n',
    walk: 'Cleaning comes first so the duplicate order and the order with no units never reach the totals. The inner merge drops the order with an unknown product and brings in the product name. From the clean merged frame, three earlier ideas finish the job: a plain sum for the total, groupby + sum + idxmax for the best product, and a pivot_table on a text month column for the monthly series (its sorted index is the month). Packing the results in a dict with clear keys makes each one easy to test and reuse.',
    complexity: 'O(n log n)', capstone: true }

  );
})();
