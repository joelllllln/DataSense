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

  var PAY = 'PAY = pd.DataFrame({"name": list("ABCDEFGHIJKLM"), "dept": ["IT"] * 13,\n' +
    '                    "salary": [42, 45, 47, 49, 51, 55, 58, 61, 64, 67, 72, 150, 5]})\n' +
    'TAME = PAY.iloc[:11]\n' +
    'HOURS = pd.DataFrame({"h": [38, 40, 40, 41, 39, 40, 42, 80, 38, 40, 0]})\n';

  var WEB = 'rng = np.random.default_rng(0)\n' +
    'days = pd.date_range("2024-01-01", periods=35)\n' +
    'vis = 100 + 5 * np.arange(35) + rng.integers(-10, 10, 35)\n' +
    'vis[14:21] += 150\n' +
    'WEB = pd.DataFrame({"date": days, "visits": vis})\n' +
    'TEXT = pd.DataFrame({"date": days.strftime("%Y-%m-%d"), "visits": vis})\n' +
    'SHUF = WEB.sample(frac=1, random_state=0)\n' +
    'DROP = pd.DataFrame({"date": pd.date_range("2024-03-04", periods=21),\n' +
    '                     "visits": [50] * 7 + [10] * 7 + [40] * 7})\n';

  var RAW = 'PROD = pd.DataFrame({"product_id": [1, 2, 3, 4], "product": ["Pen", "Desk", "Lamp", "Chair"]})\n' +
    'RAW = pd.DataFrame({\n' +
    '    "order_id": [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10],\n' +
    '    "date": ["2024-01-05", "2024-01-20", "2024-01-20", "2024-02-02", "2024-02-14", "2024-02-28",\n' +
    '             "2024-03-03", "2024-03-15", "2024-03-29", "2024-01-11", "2024-03-30"],\n' +
    '    "product_id": [1, 2, 2, 3, 1, 2, 3, 1, 2, 9, 3],\n' +
    '    "units": [10, 1, 1, 2, np.nan, 2, 4, 30, 1, 5, 1],\n' +
    '    "price": [2.5, 180.0, 180.0, 35.0, 2.5, 180.0, 35.0, 2.5, 180.0, 1.0, 35.0]})\n' +
    'SMALL = pd.DataFrame({"order_id": [1, 2], "date": ["2024-05-01", "2024-05-09"], "product_id": [4, 4],\n' +
    '                      "units": [2.0, 1.0], "price": [50.0, 50.0]})\n' +
    'def _clean(orders, products):\n' +
    '    o = orders.drop_duplicates().dropna(subset=["units"]).copy()\n' +
    '    o["date"] = pd.to_datetime(o["date"])\n' +
    '    o = o.merge(products, on="product_id")\n' +
    '    o["revenue"] = o["units"] * o["price"]\n' +
    '    return o\n' +
    'CLEAN = _clean(RAW, PROD)\n' +
    'CLEAN_SMALL = _clean(SMALL, PROD)\n';

  window.LESSONS.push(

  { topic: 'analysis', id: 'analysis-01', title: 'Quick numeric summary',
    idea: 'df.describe() gives count, mean, std, min, 25%, 50%, 75% and max for every number column, in one table.',
    brief: 'df is an HR frame with text and number columns. Return df.describe() rounded to 2 decimals. That is a DataFrame with the eight statistics as rows and the number columns of df as columns.',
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
    hint: 'describe() returns a DataFrame, so .round(2) can go right after it.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return df.describe().round(2)\n',
    walk: 'describe() looks only at number columns and works out eight statistics for each. The result is a normal DataFrame, so round(2) works on it. Missing values are skipped, so count can be smaller than the number of rows.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-02', title: 'Correlation between two columns',
    idea: 's1.corr(s2) gives the correlation between two Series: a number from -1 to 1 that says how much they move together.',
    brief: 'df is an HR frame; a and b are column names. Return the correlation between df[a] and df[b] as a plain float rounded to 3 decimals.',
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
    hint: 'df[a].corr(df[b]) is the whole sum; then float() and round(..., 3).',
    solution: 'import pandas as pd\n\ndef solution(df, a, b):\n    return round(float(df[a].corr(df[b])), 3)\n',
    walk: 'Series.corr pairs the two columns row by row, drops rows where either is NaN, and gives one number. It comes back as a numpy float, so float() makes it a plain float. round(x, 3) trims it.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-03', title: 'Top three rows, chosen columns',
    idea: 'df.nlargest(3, col) returns the three rows with the biggest values in col, biggest first.',
    brief: 'df is a sales frame. Return the 3 rows with the largest values in column col, keeping only the columns in the list cols, in that order. Keep the original row index; if df has fewer than 3 rows, return them all.',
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
    hint: 'nlargest first, then pick the columns with [cols].',
    solution: 'import pandas as pd\n\ndef solution(df, col, cols):\n    return df.nlargest(3, col)[cols]\n',
    walk: 'nlargest(3, col) is a short way to write sort_values(col, ascending=False).head(3). Ties keep their original order. The result is a normal frame, so [cols] picks the columns and the index labels stay.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-04', title: 'Share of the total',
    idea: 'df[col] / df[col].sum() divides every value by the column total. The results are shares that add up to 1.',
    brief: 'df is a sales frame. Return a Series with the share of the grand total that each row of column col holds, rounded to 3 decimals. Keep the index of df.',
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
    hint: 'A Series divided by one number divides every element.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    return (df[col] / df[col].sum()).round(3)\n',
    walk: 'df[col].sum() is one number. Dividing the whole column by it divides every row, and the index comes along. Rounding to 3 decimals keeps shares like 0.245 easy to read.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-05', title: 'Percent of the total per group',
    idea: 'df.groupby(key)[col].sum() / df[col].sum() * 100 gives each group\'s percent of the grand total, one number per group.',
    brief: 'df is a sales frame. Return a Series indexed by key (sorted, as groupby leaves it) with each group\'s percent of the grand total of col, rounded to 1 decimal.',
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
    hint: 'The top of the fraction is a groupby sum; the bottom is the plain column sum.',
    solution: 'import pandas as pd\n\ndef solution(df, key, col):\n    return (df.groupby(key)[col].sum() / df[col].sum() * 100).round(1)\n',
    walk: 'groupby(key)[col].sum() gives one total per group, with the group name as the index. Dividing by the whole column\'s sum and multiplying by 100 makes each a percent. groupby sorts the keys for you.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-06', title: 'Rank inside each group',
    idea: 'df.groupby(key)[col].rank() ranks every row against the other rows of its own group. It returns a Series lined up with df.',
    brief: 'df is a sales frame. Return a Series, lined up with the index of df, with each row\'s rank of col inside its key group. Use 1 for the biggest value, and let ties share the lowest rank (method="min").',
    fn: 'solution', sig: 'def solution(df, key, col)',
    starter: 'import pandas as pd\n\ndef solution(df, key, col):\n    # your code here\n    pass\n',
    setup: SALES + 'TIES = pd.DataFrame({"g": ["a", "a", "a", "b"], "v": [5, 5, 1, 7]})\n',
    examples: [{ in: 'solution(SALES, "region", "revenue").head(4)', out: 'pd.Series([4.0, 1.0, 3.0, 3.0])' }],
    tests: [
      { call: 'solution(SALES, "region", "revenue")', expect: 'pd.Series([4.0, 1.0, 3.0, 3.0, 2.0, 1.0, 1.0, 2.0, 3.0, 2.0, 1.0, 2.0])' },
      { call: 'solution(SALES, "product", "units")', expect: 'SALES.groupby("product")["units"].rank(ascending=False, method="min")', name: 'units within product' },
      { call: 'int((solution(SALES, "region", "revenue") == 1).sum())', expect: '4', name: 'one leader per region' },
      { call: 'list(solution(SALES, "region", "revenue").index)', expect: 'list(range(12))', name: 'lined up with df' },
      { call: 'solution(TIES, "g", "v")', expect: 'pd.Series([1.0, 1.0, 3.0, 1.0])', name: 'ties share the rank', hidden: true },
      { call: 'solution(SALES, "region", "revenue")[0]', expect: '4.0', name: 'smallest North order is 4th', hidden: true }
    ],
    hint: 'groupby(key)[col].rank(ascending=False, method="min") does it in one call.',
    solution: 'import pandas as pd\n\ndef solution(df, key, col):\n    return df.groupby(key)[col].rank(ascending=False, method="min")\n',
    walk: 'rank on a groupby keeps one value per original row, not one per group, so the result lines up with df. ascending=False counts from the top. method="min" means two rows tied for first both get 1, and the next gets 3.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-07', title: 'Running share, biggest first',
    idea: '.cumsum() gives a running total. On shares sorted biggest first, it shows how much the top rows cover together.',
    brief: 'df is a sales frame. Sort col from biggest to smallest, divide by the column total to get shares, then take the running total with cumsum. Return that Series rounded to 3 decimals, keeping the original index labels in the sorted order.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # share = df[col].sort_values(ascending=False) / df[col].sum()\n    # your code here\n    pass\n',
    setup: SALES + 'ONE = SALES.head(1)\n' +
      'SKEW = pd.DataFrame({"v": [90, 3, 3, 2, 1, 1]})\n' +
      'EXP = (SALES["revenue"].sort_values(ascending=False) / SALES["revenue"].sum()).cumsum().round(3)\n',
    examples: [{ in: 'solution(SALES, "revenue").head(3).tolist()', out: '[0.245, 0.408, 0.571]' }],
    tests: [
      { call: 'solution(SALES, "revenue")', expect: 'EXP' },
      { call: 'solution(SALES, "revenue").tolist()', expect: '[0.245, 0.408, 0.571, 0.666, 0.747, 0.827, 0.89, 0.938, 0.966, 0.98, 0.991, 1.0]', name: 'values' },
      { call: 'list(solution(SALES, "revenue").index)', expect: '[6, 1, 10, 11, 5, 9, 2, 4, 3, 7, 0, 8]', name: 'index follows the sort' },
      { call: 'solution(SKEW, "v").tolist()', expect: '[0.9, 0.93, 0.96, 0.98, 0.99, 1.0]', name: 'one giant item' },
      { call: 'solution(ONE, "revenue").tolist()', expect: '[1.0]', name: 'one row', hidden: true },
      { call: 'round(float(solution(SALES, "units").iloc[-1]), 3)', expect: '1.0', name: 'last value is 1', hidden: true }
    ],
    hint: 'Sort, divide by the sum, then call .cumsum() and .round(3).',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    share = df[col].sort_values(ascending=False) / df[col].sum()\n    return share.cumsum().round(3)\n',
    walk: 'After the sort, the first share is the biggest row. cumsum() adds as it goes: the second value is the top two together, and so on. The last value is always 1.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-08', title: 'How many rows make 80 percent',
    idea: '(cum < 0.8).sum() counts the running shares still below 0.8. Add 1 to get the first row that reaches it.',
    brief: 'df is a sales frame. Sort col biggest first, work out the running share as in the last lesson, and return, as an int, the smallest number of rows whose running share reaches at least 0.8.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # cum = (df[col].sort_values(ascending=False) / df[col].sum()).cumsum()\n    # your code here\n    pass\n',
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
    hint: 'Count how many running shares are below 0.8, then add one.',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    cum = (df[col].sort_values(ascending=False) / df[col].sum()).cumsum()\n    return int((cum < 0.8).sum() + 1)\n',
    walk: 'Every position still below 0.8 is not yet enough. cum < 0.8 gives True for those, and sum() counts them. The next position is the first one that reaches 80 percent, so add 1 and wrap in int().',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-09', title: 'Year-over-year change per region',
    idea: '.pct_change() on a pivot table works down each column: it compares each year with the year above it.',
    brief: 'df has columns year, region and revenue, with several rows per year and region. Make a pivot_table of total revenue with years as rows and regions as columns. Return its pct_change() rounded to 3 decimals; the first row is all NaN.',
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
    walk: 'The pivot gives a year-by-region table of totals, with years sorted. pct_change() goes down each column and gives (this - previous) / previous, which is the growth from one year to the next. The first year has nothing above it, so it is NaN.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-10', title: 'Percent missing per column',
    idea: 'df.isna().mean() * 100 gives the percent of missing values in each column. The mean of True/False is the share of True.',
    brief: 'df is a web-traffic frame. Return a Series, indexed by column name, with the percent of rows that are missing in each column, rounded to 1 decimal.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # your code here\n    pass\n',
    setup: 'WEB = pd.DataFrame({"page": ["/", "/about", None, "/blog", "/"],\n' +
      '                    "visits": [120, np.nan, 80, np.nan, 95],\n' +
      '                    "bounce": [0.4, 0.5, np.nan, 0.3, 0.2],\n' +
      '                    "ref": [None] * 5})\n' +
      'CLEAN = pd.DataFrame({"a": [1, 2, 3], "b": ["x", "y", "z"]})\n' +
      'THIRDS = pd.DataFrame({"v": [1.0, np.nan, 3.0]})\n',
    examples: [{ in: 'solution(WEB)', out: 'pd.Series([20.0, 40.0, 20.0, 100.0], index=["page", "visits", "bounce", "ref"])' }],
    tests: [
      { call: 'solution(WEB)', expect: 'pd.Series([20.0, 40.0, 20.0, 100.0], index=["page", "visits", "bounce", "ref"])' },
      { call: 'list(solution(WEB).index)', expect: '["page", "visits", "bounce", "ref"]', name: 'one value per column, in order' },
      { call: 'solution(WEB)["ref"]', expect: '100.0', name: 'all missing is 100' },
      { call: 'solution(CLEAN)', expect: 'pd.Series([0.0, 0.0], index=["a", "b"])', name: 'nothing missing' },
      { call: 'solution(THIRDS)["v"]', expect: '33.3', name: 'rounded to 1 dp', hidden: true },
      { call: 'len(solution(WEB))', expect: '4', name: 'four columns', hidden: true }
    ],
    hint: 'isna() gives True/False; mean() of that is the share, times 100 is the percent.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    return (df.isna().mean() * 100).round(1)\n',
    walk: 'isna() gives a True/False frame of the same shape. True counts as 1, so mean() per column is the share of missing values. Times 100 and round(1) gives a percent like 33.3.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-11', title: 'A missing-value report',
    idea: 'pd.DataFrame({"column": df.columns, "missing": s1.values, "percent": s2.values}) builds a report with one row per column. .values drops the index so the rows line up by position.',
    brief: 'df is a web-traffic frame. Return a DataFrame with columns column, missing and percent: one row per column of df in order, the number of missing values, and the percent of missing rows rounded to 1 decimal. Use a default 0..n-1 index.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # miss = df.isna().sum()\n    # pct = (df.isna().mean() * 100).round(1)\n    # your code here\n    pass\n',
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
    hint: 'Put df.columns and the two Series (with .values) into one pd.DataFrame({...}).',
    solution: 'import pandas as pd\n\ndef solution(df):\n    miss = df.isna().sum()\n    pct = (df.isna().mean() * 100).round(1)\n    return pd.DataFrame({"column": df.columns, "missing": miss.values, "percent": pct.values})\n',
    walk: 'isna().sum() counts the missing values per column; isna().mean() * 100 is the percent from the last lesson. Both are indexed by column name. Taking .values and pairing them with df.columns in a new frame gives a plain report with a 0..n-1 index.',
    complexity: 'O(n)', capstone: false },

  { topic: 'analysis', id: 'analysis-12', title: 'The IQR of a column',
    idea: 's.quantile([0.25, 0.75]) gives Q1 and Q3: the values a quarter and three quarters of the way up. IQR is Q3 - Q1.',
    brief: 'df is an HR frame. Return the IQR of column col as a plain float: Q3 minus Q1, using quantile with the default method.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # q1, q3 = df[col].quantile([0.25, 0.75])\n    # your code here\n    pass\n',
    setup: HR + PAY,
    examples: [{ in: 'solution(PAY, "salary")', out: '17.0' }],
    tests: [
      { call: 'solution(PAY, "salary")', expect: '17.0' },
      { call: 'solution(HOURS, "h")', expect: '2.0', name: 'hours frame' },
      { call: 'solution(HR, "salary")', expect: '16250.0', name: 'HR salaries' },
      { call: 'solution(HR, "age")', expect: '15.25', name: 'quantile can fall between values' },
      { call: 'type(solution(PAY, "salary")).__name__', expect: '"float"', name: 'plain float', hidden: true },
      { call: 'solution(TAME, "salary")', expect: '14.5', name: 'without the two extreme rows', hidden: true }
    ],
    hint: 'Unpack the two-value Series into q1 and q3, then return float(q3 - q1).',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    q1, q3 = df[col].quantile([0.25, 0.75])\n    return float(q3 - q1)\n',
    walk: 'quantile([0.25, 0.75]) returns a Series with two values, so q1, q3 = ... unpacks it. Q1 is the value a quarter of the way up the sorted column, Q3 three quarters. Their gap, the IQR, says how spread out the middle half is.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-13', title: 'Outliers by the IQR rule',
    idea: 'Values below Q1 - 1.5 * IQR or above Q3 + 1.5 * IQR count as outliers. Two comparisons joined with | pick those rows.',
    brief: 'df is an HR frame. Using the IQR of column col, return the rows of df whose col value is below Q1 - 1.5 * IQR or above Q3 + 1.5 * IQR. Keep all columns and the original index; return an empty frame if there are none.',
    fn: 'solution', sig: 'def solution(df, col)',
    starter: 'import pandas as pd\n\ndef solution(df, col):\n    # q1, q3 = df[col].quantile([0.25, 0.75])\n    # low = q1 - 1.5 * iqr, high = q3 + 1.5 * iqr\n    # your code here\n    pass\n',
    setup: PAY,
    examples: [{ in: 'list(solution(PAY, "salary")["name"])', out: '["L", "M"]' }],
    tests: [
      { call: 'solution(PAY, "salary")', expect: 'PAY.iloc[[11, 12]]' },
      { call: 'list(solution(PAY, "salary").index)', expect: '[11, 12]', name: 'original index kept' },
      { call: 'solution(PAY, "salary").shape', expect: '(2, 3)', name: 'all columns kept' },
      { call: 'solution(TAME, "salary").shape', expect: '(0, 3)', name: 'no outliers gives an empty frame' },
      { call: 'list(solution(HOURS, "h")["h"])', expect: '[80, 0]', name: 'both fences', hidden: true },
      { call: 'solution(HOURS, "h")', expect: 'HOURS.iloc[[7, 10]]', name: 'hours frame', hidden: true }
    ],
    hint: 'Build the mask (df[col] < low) | (df[col] > high) and put it inside df[...].',
    solution: 'import pandas as pd\n\ndef solution(df, col):\n    q1, q3 = df[col].quantile([0.25, 0.75])\n    iqr = q3 - q1\n    low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n    return df[(df[col] < low) | (df[col] > high)]\n',
    walk: 'The two fences sit 1.5 IQRs below Q1 and above Q3. df[col] < low and df[col] > high are two True/False masks, and | joins them with "or". df[mask] keeps only the rows where the mask is True.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-14', title: 'Average salary per age band',
    idea: 'df.groupby(bands) can take a Series as the key, not just a column name. pd.cut gives such a Series of bands.',
    brief: 'df is an HR frame; bins is a list of bin edges and labels the matching band names. Cut df["age"] into bands with pd.cut and return a Series of the mean salary per band, rounded to 1 decimal, indexed by band. Pass observed=True to groupby.',
    fn: 'solution', sig: 'def solution(df, bins, labels)',
    starter: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    # bands = pd.cut(df["age"], bins=bins, labels=labels)\n    # your code here\n    pass\n',
    setup: HR + 'BINS = [0, 30, 40, 50, 100]\nLABELS = ["<30", "30s", "40s", "50+"]\n' +
      'EXP = HR.groupby(pd.cut(HR["age"], bins=BINS, labels=LABELS), observed=True)["salary"].mean().round(1)\n' +
      'EXP_TWO = HR.groupby(pd.cut(HR["age"], bins=[0, 40, 100], labels=["junior", "senior"]), observed=True)["salary"].mean().round(1)\n',
    examples: [{ in: 'solution(HR, BINS, LABELS).tolist()', out: '[48000.0, 54750.0, 64000.0, 73000.0]' }],
    tests: [
      { call: 'solution(HR, BINS, LABELS)', expect: 'EXP' },
      { call: 'list(solution(HR, BINS, LABELS).index.astype(str))', expect: '["<30", "30s", "40s", "50+"]', name: 'bands are the index' },
      { call: 'solution(HR, BINS, LABELS).tolist()', expect: '[48000.0, 54750.0, 64000.0, 73000.0]', name: 'values' },
      { call: 'solution(HR, [0, 40, 100], ["junior", "senior"])', expect: 'EXP_TWO', name: 'two bands' },
      { call: 'len(solution(HR, BINS, LABELS))', expect: '4', name: 'four bands', hidden: true },
      { call: 'solution(HR, [0, 40, 100], ["junior", "senior"]).tolist()', expect: '[51857.1, 67600.0]', name: 'two band values', hidden: true }
    ],
    hint: 'df.groupby(bands, observed=True)["salary"].mean().round(1), where bands comes from pd.cut.',
    solution: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    bands = pd.cut(df["age"], bins=bins, labels=labels)\n    return df.groupby(bands, observed=True)["salary"].mean().round(1)\n',
    walk: 'pd.cut puts each age in its band and gives a Series lined up with df. groupby does not need a column name: any lined-up Series works as the key. The band labels become the index of the result.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-15', title: 'Leave out empty bands',
    idea: 'observed=True in groupby keeps only the bands that have rows. Without it, empty bands show up with NaN.',
    brief: 'Same task as the last lesson: mean salary per age band, rounded to 1 decimal, indexed by band. Bands with nobody in them must not appear.',
    fn: 'solution', sig: 'def solution(df, bins, labels)',
    starter: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    # bands = pd.cut(df["age"], bins=bins, labels=labels)\n    # your code here\n    pass\n',
    setup: HR + 'BINS = [0, 30, 40, 50, 100]\nLABELS = ["<30", "30s", "40s", "50+"]\n' +
      'YOUNG = HR[HR["age"] < 40]\n' +
      'OLD = HR[HR["age"] >= 50]\n' +
      'EXP_YOUNG = YOUNG.groupby(pd.cut(YOUNG["age"], bins=BINS, labels=LABELS), observed=True)["salary"].mean().round(1)\n' +
      'EXP_ALL = HR.groupby(pd.cut(HR["age"], bins=BINS, labels=LABELS), observed=True)["salary"].mean().round(1)\n',
    examples: [{ in: 'len(solution(YOUNG, BINS, LABELS))', out: '2' }],
    tests: [
      { call: 'solution(YOUNG, BINS, LABELS)', expect: 'EXP_YOUNG' },
      { call: 'len(solution(YOUNG, BINS, LABELS))', expect: '2', name: 'only two bands present' },
      { call: 'list(solution(YOUNG, BINS, LABELS).index.astype(str))', expect: '["<30", "30s"]', name: 'empty bands are gone' },
      { call: 'solution(HR, BINS, LABELS)', expect: 'EXP_ALL', name: 'all bands present' },
      { call: 'list(solution(OLD, BINS, LABELS).index.astype(str))', expect: '["50+"]', name: 'one band left', hidden: true },
      { call: 'int(solution(YOUNG, BINS, LABELS).isna().sum())', expect: '0', name: 'no NaN rows', hidden: true }
    ],
    hint: 'Pass observed=True to groupby.',
    solution: 'import pandas as pd\n\ndef solution(df, bins, labels):\n    bands = pd.cut(df["age"], bins=bins, labels=labels)\n    return df.groupby(bands, observed=True)["salary"].mean().round(1)\n',
    walk: 'A band from pd.cut is a category, and a category knows all its labels even when no row uses one. groupby would list those empty bands with NaN. observed=True says: only bands that were actually seen.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-16', title: 'Top product per region',
    idea: '.idxmax(axis=1) names the column with the biggest value in each row. On a pivot of totals, that is the best product per region.',
    brief: 'df is a sales frame; key, cat and col are column names. Make a pivot_table of total col with key as rows and cat as columns (fill_value=0). Return a Series indexed by key (sorted) whose values are the cat with the largest total in that row.',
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
    walk: 'The pivot sums col for every key and cat pair; fill_value=0 fills pairs that never happen. idxmax(axis=1) walks along each row and returns the column label where the biggest value sits. So you get one cat name per key.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-17', title: 'Revenue per region from two tables',
    idea: 'When the group key lives in another table, merge first and group second. The merge brings region onto every order.',
    brief: 'orders has columns order_id, customer_id, units and price; customers has customer_id and region. Return a Series indexed by region (sorted) with the total revenue (units * price) of that region\'s orders. Use an inner merge, so orders with an unknown customer and customers with no orders are left out.',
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
    hint: 'After the merge, add a revenue column (units * price), then groupby("region")["revenue"].sum().',
    solution: 'import pandas as pd\n\ndef solution(orders, customers):\n    m = orders.merge(customers, on="customer_id")\n    m["revenue"] = m["units"] * m["price"]\n    return m.groupby("region")["revenue"].sum()\n',
    walk: 'merge with the default how="inner" keeps only orders whose customer_id is in customers, and adds that customer\'s region. Revenue is a plain column product. groupby("region") and sum() give one total per region, sorted by name.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-18', title: 'Visits per week',
    idea: 'set_index("date")["visits"].resample("W").sum() turns daily counts into one total per week. Weeks are labelled by their Sunday.',
    brief: 'df is a web-traffic frame with a date column (dates or text) and a visits column, one row per day. Convert date with pd.to_datetime, make it the index, and return a Series with the total visits per week (resample "W"), indexed by the week\'s Sunday.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # s = df.assign(date=pd.to_datetime(df["date"])).set_index("date")["visits"]\n    # your code here\n    pass\n',
    setup: WEB + 'EXP = WEB.set_index("date")["visits"].resample("W").sum()\n',
    examples: [{ in: 'solution(WEB).tolist()', out: '[786, 1051, 2364, 1534, 1781]' }],
    tests: [
      { call: 'solution(WEB)', expect: 'EXP' },
      { call: 'solution(WEB).tolist()', expect: '[786, 1051, 2364, 1534, 1781]', name: 'five weekly totals' },
      { call: 'solution(TEXT).tolist()', expect: '[786, 1051, 2364, 1534, 1781]', name: 'dates given as text' },
      { call: 'solution(SHUF).tolist()', expect: '[786, 1051, 2364, 1534, 1781]', name: 'rows out of order' },
      { call: 'solution(WEB).index[0]', expect: 'pd.Timestamp("2024-01-07")', name: 'first week ends on Sunday 7 Jan', hidden: true },
      { call: 'solution(DROP).tolist()', expect: '[350, 70, 280]', name: 'three weeks', hidden: true },
      { call: 'int(solution(WEB).sum())', expect: 'int(WEB["visits"].sum())', name: 'nothing is lost', hidden: true }
    ],
    hint: 'Convert the column, set it as the index, pick visits, then resample("W").sum().',
    solution: 'import pandas as pd\n\ndef solution(df):\n    s = df.assign(date=pd.to_datetime(df["date"])).set_index("date")["visits"]\n    return s.resample("W").sum()\n',
    walk: 'resample needs a datetime index, so the date column is converted and set as the index first. "W" puts the days into weeks that end on Sunday, and sum() totals each week. resample also sorts, so row order does not matter.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-19', title: 'The best week',
    idea: 'weekly.pct_change().idxmax() gives the label of the week that grew most over the week before.',
    brief: 'df is a web-traffic frame as in the last lesson. Total the visits per week (resample "W") and return the week label (a Timestamp) with the largest percent growth over the previous week.',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # weekly = df.assign(date=pd.to_datetime(df["date"])).set_index("date")["visits"].resample("W").sum()\n    # your code here\n    pass\n',
    setup: WEB,
    examples: [{ in: 'solution(WEB)', out: 'pd.Timestamp("2024-01-21")' }],
    tests: [
      { call: 'solution(WEB)', expect: 'pd.Timestamp("2024-01-21")' },
      { call: 'solution(TEXT)', expect: 'pd.Timestamp("2024-01-21")', name: 'dates given as text' },
      { call: 'solution(SHUF)', expect: 'pd.Timestamp("2024-01-21")', name: 'rows out of order' },
      { call: 'solution(DROP)', expect: 'pd.Timestamp("2024-03-24")', name: 'a dip then a rebound' },
      { call: 'solution(WEB).day_name()', expect: '"Sunday"', name: 'weeks end on Sunday', hidden: true },
      { call: 'solution(WEB.head(14))', expect: 'pd.Timestamp("2024-01-14")', name: 'only two weeks', hidden: true }
    ],
    hint: 'Build the weekly Series as before, then pct_change() and idxmax().',
    solution: 'import pandas as pd\n\ndef solution(df):\n    s = df.assign(date=pd.to_datetime(df["date"])).set_index("date")["visits"]\n    weekly = s.resample("W").sum()\n    return weekly.pct_change().idxmax()\n',
    walk: 'pct_change() compares each week with the one before; the first week is NaN. idxmax() skips NaN and returns the index label of the biggest value. That label is the Timestamp of the best week.',
    complexity: 'O(n log n)', capstone: false },

  { topic: 'analysis', id: 'analysis-20', title: 'A product summary table',
    idea: 'Named agg, .agg(orders=("order_id", "count"), ...), builds a report with the column names you choose, in one call.',
    brief: 'df is a sales frame with order_id, product, units, price and revenue. Return a DataFrame indexed by product with columns orders (number of orders), units (total units), revenue (total revenue) and avg_price (mean price), in that order. Sort it by revenue from biggest to smallest and round to 2 decimals.',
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
    walk: 'Named agg lets each output column take its own source column and function, and the keyword order sets the column order. The product names become the index. sort_values with ascending=False puts the best seller on top, and round(2) tidies the numbers.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'analysis', id: 'analysis-21', title: 'Capstone part 1: clean and merge the orders',
    idea: 'A real analysis starts by cleaning: drop_duplicates(), dropna(subset=[...]), to_datetime, then merge. Only clean rows reach the totals.',
    brief: 'orders has order_id, date (text), product_id, units and price; it may hold exact duplicate rows and rows where units is NaN. products has product_id and product. Return a DataFrame: orders with duplicate rows dropped, rows with missing units dropped, date converted with pd.to_datetime, product merged in (inner merge on product_id) and a new column revenue = units * price.',
    fn: 'solution', sig: 'def solution(orders, products)',
    starter: 'import pandas as pd\n\ndef solution(orders, products):\n    # 1 drop_duplicates(), dropna(subset=["units"])\n    # 2 pd.to_datetime on date\n    # 3 merge products, add revenue\n    # your code here\n    pass\n',
    setup: RAW,
    examples: [{ in: 'solution(RAW, PROD).shape', out: '(8, 7)' }, { in: 'solution(RAW, PROD)["order_id"].tolist()', out: '[1, 2, 3, 5, 6, 7, 8, 10]' }],
    tests: [
      { call: 'solution(RAW, PROD)', expect: 'CLEAN' },
      { call: 'solution(RAW, PROD).shape', expect: '(8, 7)', name: 'one duplicate, one NaN and one unknown product are gone' },
      { call: 'solution(RAW, PROD)["order_id"].tolist()', expect: '[1, 2, 3, 5, 6, 7, 8, 10]', name: 'orders kept, in order' },
      { call: 'list(solution(RAW, PROD).columns)', expect: '["order_id", "date", "product_id", "units", "price", "product", "revenue"]', name: 'columns' },
      { call: 'str(solution(RAW, PROD)["date"].dtype)', expect: '"datetime64[ns]"', name: 'date is a real date', hidden: true },
      { call: 'round(float(solution(RAW, PROD)["revenue"].sum()), 2)', expect: '1065.0', name: 'total revenue', hidden: true },
      { call: 'solution(SMALL, PROD)["product"].tolist()', expect: '["Chair", "Chair"]', name: 'small frame', hidden: true }
    ],
    hint: 'orders.drop_duplicates().dropna(subset=["units"]), convert date, .merge(products, on="product_id"), then add revenue.',
    solution: 'import pandas as pd\n\ndef solution(orders, products):\n    o = orders.drop_duplicates().dropna(subset=["units"]).copy()\n    o["date"] = pd.to_datetime(o["date"])\n    o = o.merge(products, on="product_id")\n    o["revenue"] = o["units"] * o["price"]\n    return o\n',
    walk: 'drop_duplicates removes the repeated order and dropna(subset=["units"]) removes the order with no units. to_datetime makes the date column real dates. The inner merge drops the order with an unknown product and brings in the product name; revenue is a plain column product.',
    complexity: 'O(n log n)', capstone: true },

  { topic: 'analysis', id: 'analysis-22', title: 'Capstone part 2: three figures in a dict',
    idea: 'Return several results together in a dict, {"total_revenue": ..., "best_product": ..., "by_month": ...}, so each can be checked on its own.',
    brief: 'df is a clean orders frame from part 1, with columns date (datetime), product and revenue. Return a dict with three keys: "total_revenue" (a float rounded to 2), "best_product" (a str: the product with the highest total revenue) and "by_month" (a Series of total revenue per month, index is the month as text like "2024-01", sorted).',
    fn: 'solution', sig: 'def solution(df)',
    starter: 'import pandas as pd\n\ndef solution(df):\n    # total: float(df["revenue"].sum())\n    # best: groupby("product")["revenue"].sum().idxmax()\n    # by_month: group on df["date"].dt.strftime("%Y-%m")\n    # your code here\n    pass\n',
    setup: RAW + 'EXP_MONTH = pd.Series([205.0, 430.0, 430.0], index=["2024-01", "2024-02", "2024-03"])\n',
    examples: [{ in: 'solution(CLEAN)["total_revenue"]', out: '1065.0' }, { in: 'solution(CLEAN)["best_product"]', out: '"Desk"' }],
    tests: [
      { call: 'solution(CLEAN)["total_revenue"]', expect: '1065.0', name: 'total revenue' },
      { call: 'solution(CLEAN)["best_product"]', expect: '"Desk"', name: 'best product' },
      { call: 'solution(CLEAN)["by_month"]', expect: 'EXP_MONTH', name: 'revenue by month' },
      { call: 'sorted(solution(CLEAN).keys())', expect: '["best_product", "by_month", "total_revenue"]', name: 'exactly three keys' },
      { call: 'type(solution(CLEAN)["total_revenue"]).__name__', expect: '"float"', name: 'total is a plain float', hidden: true },
      { call: 'list(solution(CLEAN)["by_month"].index)', expect: '["2024-01", "2024-02", "2024-03"]', name: 'months as text, sorted', hidden: true },
      { call: 'solution(CLEAN_SMALL)["best_product"]', expect: '"Chair"', name: 'small frame, one product', hidden: true },
      { call: 'solution(CLEAN_SMALL)["by_month"]', expect: 'pd.Series([150.0], index=["2024-05"])', name: 'small frame, one month', hidden: true }
    ],
    hint: 'Make a month column with df["date"].dt.strftime("%Y-%m"), then groupby("month")["revenue"].sum() for by_month.',
    solution: 'import pandas as pd\n\ndef solution(df):\n    total = round(float(df["revenue"].sum()), 2)\n    best = df.groupby("product")["revenue"].sum().idxmax()\n    month = df["date"].dt.strftime("%Y-%m")\n    by_month = df.groupby(month)["revenue"].sum()\n    return {"total_revenue": total, "best_product": str(best), "by_month": by_month}\n',
    walk: 'Three earlier ideas finish the job: a plain sum for the total, groupby + sum + idxmax for the best product, and a groupby on a text month column for the monthly Series. groupby sorts the months, so "2024-01" comes first. A dict with clear keys keeps the three results apart.',
    complexity: 'O(n log n)', capstone: true }

  );
})();
