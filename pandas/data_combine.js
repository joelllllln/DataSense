/* pandas Trainer — topic "combine": merge, join, concat. 16 lessons, combine-01 … combine-16. */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Small related frames shared by every lesson: customers (4), orders (6), products (4).
     Dee (cust_id 4) has no orders; order 105 belongs to an unknown customer 5; the mug (prod_id 40) was never ordered. */
  var BASE = 'customers = pd.DataFrame({"cust_id": [1, 2, 3, 4], "name": ["Ann", "Bob", "Cid", "Dee"], "city": ["Oslo", "Rome", "Oslo", "Lima"]})\n' +
    'orders = pd.DataFrame({"order_id": [101, 102, 103, 104, 105, 106], "cust_id": [1, 2, 1, 3, 5, 2], "prod_id": [10, 20, 30, 10, 20, 10], "qty": [2, 1, 3, 1, 4, 2]})\n' +
    'products = pd.DataFrame({"prod_id": [10, 20, 30, 40], "product": ["pen", "book", "lamp", "mug"], "price": [2.5, 12.0, 30.0, 6.0]})\n' +
    'no_orders = orders.iloc[0:0]\n';

  window.LESSONS.push(

  { topic: 'combine', id: 'combine-01', title: 'Inner merge on a shared key',
    idea: 'pd.merge(left, right, on=key) joins two DataFrames on a column they both have. The default how="inner" keeps only the keys that appear in both frames.',
    brief: 'left and right are DataFrames that share the column key. Return their inner merge on key as a DataFrame. Keep the columns in the order pd.merge gives them.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id").shape', out: '(5, 6)' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: 'pd.merge(customers, orders, on="cust_id")' },
      { call: 'list(solution(customers, orders, "cust_id").columns)', expect: '["cust_id", "name", "city", "order_id", "prod_id", "qty"]', name: 'column order' },
      { call: 'solution(customers, orders, "cust_id")["name"].tolist()', expect: '["Ann", "Ann", "Bob", "Bob", "Cid"]', name: 'Dee and order 105 are dropped' },
      { call: 'solution(orders, products, "prod_id").shape', expect: '(6, 6)', name: 'orders with products', hidden: true },
      { call: 'solution(customers, no_orders, "cust_id").shape', expect: '(0, 6)', name: 'empty right frame', hidden: true }
    ],
    hint: 'pd.merge takes the two frames first, then on=key.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge(left, right, on=key)\n',
    walk: 'pd.merge lines up rows where left[key] equals right[key] and glues their columns together. With the default inner join, a customer with no orders (Dee) and an order with no customer (105) both disappear. A key that matches two rows on the other side gives two output rows.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-02', title: 'Left merge keeps every left row',
    idea: 'how="left" keeps every row of the left frame. Where the right frame has no match, the right columns are filled with NaN.',
    brief: 'Return the left merge of left and right on key as a DataFrame. Every left row must appear; unmatched right columns are NaN.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # pd.merge(..., on=key) was the inner merge\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id").shape', out: '(6, 6)' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: 'pd.merge(customers, orders, on="cust_id", how="left")' },
      { call: 'int(solution(customers, orders, "cust_id")["order_id"].isna().sum())', expect: '1', name: 'Dee has NaN order columns' },
      { call: 'solution(customers, orders, "cust_id")["name"].tolist()', expect: '["Ann", "Ann", "Bob", "Bob", "Cid", "Dee"]', name: 'all four customers present' },
      { call: 'solution(products, orders, "prod_id").shape', expect: '(7, 6)', name: 'products left orders', hidden: true },
      { call: 'solution(customers, no_orders, "cust_id").shape', expect: '(4, 6)', name: 'empty right frame keeps left rows', hidden: true }
    ],
    hint: 'Add how="left" to the merge call.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge(left, right, on=key, how="left")\n',
    walk: 'A left merge is "keep all my rows, add what you can from the other frame". Dee has no orders, so her row survives with NaN in order_id, prod_id and qty. Order 105 still vanishes because its customer is not in the left frame. Remember: left means the first frame you pass.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-03', title: 'Right and outer merges',
    idea: 'how can also be "right" (keep every right row) or "outer" (keep every row from both sides). Missing values on either side become NaN.',
    brief: 'how is one of "inner", "left", "right" or "outer". Return the merge of left and right on key with that how, as a DataFrame.',
    fn: 'solution', sig: 'def solution(left, right, key, how)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key, how):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id", "outer").shape', out: '(7, 6)' }, { in: 'solution(customers, orders, "cust_id", "right").shape', out: '(6, 6)' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id", "outer")', expect: 'pd.merge(customers, orders, on="cust_id", how="outer")', name: 'outer' },
      { call: 'solution(customers, orders, "cust_id", "right")', expect: 'pd.merge(customers, orders, on="cust_id", how="right")', name: 'right' },
      { call: 'int(solution(customers, orders, "cust_id", "right")["name"].isna().sum())', expect: '1', name: 'order 105 has no name' },
      { call: 'int(solution(customers, orders, "cust_id", "outer").isna().any(axis=1).sum())', expect: '2', name: 'outer has two incomplete rows' },
      { call: 'solution(customers, orders, "cust_id", "inner").shape', expect: '(5, 6)', name: 'inner still works', hidden: true },
      { call: 'solution(products, no_orders, "prod_id", "outer").shape', expect: '(4, 6)', name: 'outer with empty right', hidden: true }
    ],
    hint: 'Pass the how argument straight through: how=how.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key, how):\n    return pd.merge(left, right, on=key, how=how)\n',
    walk: 'The four joins differ only in which unmatched rows survive. inner: none. left: unmatched left rows. right: unmatched right rows. outer: both, so here the row count is 5 matched + 1 (Dee) + 1 (order 105) = 7. Outer is the one to use when you want to see everything.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-04', title: 'Different key names: left_on and right_on',
    idea: 'When the key column has a different name in each frame, use left_on="a", right_on="b" instead of on. Both key columns are kept in the result.',
    brief: 'left has the key column left_key; right has the same values under the name right_key. Return the inner merge as a DataFrame.',
    fn: 'solution', sig: 'def solution(left, right, left_key, right_key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, left_key, right_key):\n    # your code here\n    pass\n',
    setup: BASE + 'orders2 = orders.rename(columns={"cust_id": "customer"})\n',
    examples: [{ in: 'list(solution(customers, orders2, "cust_id", "customer").columns)', out: '["cust_id", "name", "city", "order_id", "customer", "prod_id", "qty"]' }],
    tests: [
      { call: 'solution(customers, orders2, "cust_id", "customer")', expect: 'pd.merge(customers, orders2, left_on="cust_id", right_on="customer")' },
      { call: 'solution(customers, orders2, "cust_id", "customer").shape', expect: '(5, 7)', name: 'both key columns kept' },
      { call: 'solution(customers, orders2, "cust_id", "customer")["customer"].tolist()', expect: '[1, 1, 2, 2, 3]', name: 'key values' },
      { call: 'solution(orders2, customers, "customer", "cust_id").shape', expect: '(5, 7)', name: 'swapped sides', hidden: true },
      { call: 'solution(customers, orders2.iloc[0:0], "cust_id", "customer").shape', expect: '(0, 7)', name: 'empty right', hidden: true }
    ],
    hint: 'Replace on=... with left_on=left_key, right_on=right_key.',
    solution: 'import pandas as pd\n\ndef solution(left, right, left_key, right_key):\n    return pd.merge(left, right, left_on=left_key, right_on=right_key)\n',
    walk: 'on= only works when the column name is identical on both sides. left_on and right_on name the two columns separately. pandas keeps both, so the result has one more column than a merge with on=; drop one afterwards if you do not want it.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-05', title: 'Merge on two keys',
    idea: 'on can be a list of column names. Rows match only when every listed column is equal, for example the same store AND the same month.',
    brief: 'keys is a list of column names that both frames have. Return the inner merge of left and right on all of them, as a DataFrame.',
    fn: 'solution', sig: 'def solution(left, right, keys)',
    starter: 'import pandas as pd\n\ndef solution(left, right, keys):\n    # your code here\n    pass\n',
    setup: BASE + 'sales = pd.DataFrame({"store": ["A", "A", "B", "B"], "month": [1, 2, 1, 2], "sales": [10, 12, 7, 9]})\n' +
      'targets = pd.DataFrame({"store": ["A", "A", "B", "C"], "month": [1, 2, 2, 1], "target": [9, 13, 8, 5]})\n' +
      'targets_q2 = targets.assign(month=targets["month"] + 3)\n',
    examples: [{ in: 'solution(sales, targets, ["store", "month"]).shape', out: '(3, 4)' }],
    tests: [
      { call: 'solution(sales, targets, ["store", "month"])', expect: 'pd.merge(sales, targets, on=["store", "month"])' },
      { call: 'solution(sales, targets, ["store", "month"])["target"].tolist()', expect: '[9, 13, 8]', name: 'B month 1 and C month 1 do not match' },
      { call: 'solution(sales, targets, ["store"]).shape', expect: '(6, 5)', name: 'one key in a list matches more rows' },
      { call: 'solution(targets, sales, ["store", "month"]).shape', expect: '(3, 4)', name: 'swapped sides', hidden: true },
      { call: 'solution(sales, targets_q2, ["store", "month"]).shape', expect: '(0, 4)', name: 'no pair matches', hidden: true }
    ],
    hint: 'on accepts a list: on=keys.',
    solution: 'import pandas as pd\n\ndef solution(left, right, keys):\n    return pd.merge(left, right, on=keys)\n',
    walk: 'With on=["store", "month"] a row pair matches only when both values agree. Store B month 1 is in sales but targets only has B month 2, so it is dropped. Merging on store alone matches every A row with every A row, which is why that result is bigger (6 rows) and usually not what you want.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-06', title: 'Where did each row come from? indicator=True',
    idea: 'indicator=True adds a column _merge whose values are "both", "left_only" or "right_only". It is a categorical column, so .value_counts() always lists all three labels, even with a count of 0.',
    brief: 'Do an outer merge of left and right on key with indicator=True. Return the value counts of the _merge column as a dict with the three keys "both", "left_only" and "right_only" (a key with no rows has the value 0).',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # how="outer" keeps every row from both sides\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id")', out: '{"both": 5, "left_only": 1, "right_only": 1}' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: '{"both": 5, "left_only": 1, "right_only": 1}' },
      { call: 'solution(orders, customers, "cust_id")', expect: '{"both": 5, "left_only": 1, "right_only": 1}', name: 'swapped sides' },
      { call: 'solution(products, orders, "prod_id")', expect: '{"both": 6, "left_only": 1, "right_only": 0}', name: 'a zero count is still a key' },
      { call: 'solution(customers, customers[["cust_id"]], "cust_id")', expect: '{"both": 4, "left_only": 0, "right_only": 0}', name: 'everything matches', hidden: true },
      { call: 'solution(customers, no_orders, "cust_id")', expect: '{"both": 0, "left_only": 4, "right_only": 0}', name: 'empty right', hidden: true }
    ],
    hint: 'merged["_merge"].value_counts().to_dict() after an outer merge with indicator=True.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    m = pd.merge(left, right, on=key, how="outer", indicator=True)\n    return m["_merge"].value_counts().to_dict()\n',
    walk: 'indicator=True is the quickest way to audit a merge: how many rows matched, and how many were orphans on each side. The _merge column is categorical, so value_counts keeps every category and .to_dict() gives the three counts. Do this check once before you trust any join.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-07', title: 'Same column name on both sides: suffixes',
    idea: 'When both frames have a non-key column with the same name, pandas adds suffixes to tell them apart. The default is ("_x", "_y"); suffixes=("_a", "_b") lets you choose better names.',
    brief: 'left and right share the key column and also a column with the same name (here price). suffixes is a 2-tuple of strings. Return the inner merge on key with those suffixes, as a DataFrame.',
    fn: 'solution', sig: 'def solution(left, right, key, suffixes)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key, suffixes):\n    # your code here\n    pass\n',
    setup: BASE + 'jan = pd.DataFrame({"prod_id": [10, 20, 30], "price": [2.0, 11.0, 28.0]})\n' +
      'feb = pd.DataFrame({"prod_id": [10, 20, 40], "price": [2.5, 12.0, 6.0]})\n',
    examples: [{ in: 'list(solution(jan, feb, "prod_id", ("_jan", "_feb")).columns)', out: '["prod_id", "price_jan", "price_feb"]' }],
    tests: [
      { call: 'solution(jan, feb, "prod_id", ("_jan", "_feb"))', expect: 'pd.merge(jan, feb, on="prod_id", suffixes=("_jan", "_feb"))' },
      { call: 'list(solution(jan, feb, "prod_id", ("_jan", "_feb")).columns)', expect: '["prod_id", "price_jan", "price_feb"]', name: 'suffixed names' },
      { call: 'solution(jan, feb, "prod_id", ("_jan", "_feb"))["price_feb"].tolist()', expect: '[2.5, 12.0]', name: 'right values under the right suffix' },
      { call: 'list(solution(jan, feb, "prod_id", ("_old", "_new")).columns)', expect: '["prod_id", "price_old", "price_new"]', name: 'other suffixes', hidden: true },
      { call: 'list(solution(products, feb, "prod_id", ("_list", "_feb")).columns)', expect: '["prod_id", "product", "price_list", "price_feb"]', name: 'unshared columns keep their names', hidden: true }
    ],
    hint: 'Pass suffixes=suffixes to pd.merge.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key, suffixes):\n    return pd.merge(left, right, on=key, suffixes=suffixes)\n',
    walk: 'Only columns that clash get a suffix; the key column and unique columns keep their names. The first suffix goes to the left frame, the second to the right. Naming them ("_jan", "_feb") instead of the default ("_x", "_y") makes the next line of code readable.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-08', title: 'Rows that did not match (anti-join)',
    idea: 'An anti-join finds left rows with no partner on the right. pandas has no how="anti", so do a left merge with indicator=True and keep the rows where _merge == "left_only".',
    brief: 'Return the number of rows of left whose key has no match in right, as an int.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # left merge + indicator=True, then look at _merge\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id")', out: '1' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: '1', name: 'Dee has no orders' },
      { call: 'solution(orders, customers, "cust_id")', expect: '1', name: 'order 105 has no customer' },
      { call: 'solution(products, orders, "prod_id")', expect: '1', name: 'the mug was never ordered' },
      { call: 'solution(orders, products, "prod_id")', expect: '0', name: 'every order has a product' },
      { call: 'solution(customers, no_orders, "cust_id")', expect: '4', name: 'empty right: nothing matches', hidden: true },
      { call: 'solution(orders, customers[["cust_id"]], "cust_id")', expect: '1', name: 'right with only the key column', hidden: true }
    ],
    hint: 'Count how many _merge values equal "left_only" after a left merge with indicator=True.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    m = pd.merge(left, right, on=key, how="left", indicator=True)\n    return int((m["_merge"] == "left_only").sum())\n',
    walk: 'A left merge keeps every left row, and the indicator says which ones found a partner. Unmatched rows are tagged "left_only" and appear exactly once each, so counting them counts the unmatched left rows even when the right frame has duplicate keys. Filter with m[m["_merge"] == "left_only"] when you want the rows themselves.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-09', title: 'Duplicate keys multiply rows; validate=',
    idea: 'If a key appears 2 times on the left and 3 times on the right, the merge gives 2 x 3 = 6 rows for it. validate="one_to_one" or "many_to_one" makes pd.merge raise a MergeError when a side has duplicates it should not have.',
    brief: 'left and right may both repeat keys. Return the number of rows of their inner merge on key, as an int. Count, do not loop: do the merge and measure its length.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # len(merged) counts the rows\n    # your code here\n    pass\n',
    setup: BASE + 'L = pd.DataFrame({"k": [1, 1, 2], "x": [1, 2, 3]})\n' +
      'R = pd.DataFrame({"k": [1, 1, 1, 2, 3], "y": [1, 2, 3, 4, 5]})\n',
    examples: [{ in: 'solution(L, R, "k")', out: '7' }],
    tests: [
      { call: 'solution(L, R, "k")', expect: '7', name: 'many-to-many: 2 x 3 + 1 x 1' },
      { call: 'solution(orders, customers, "cust_id")', expect: '5', name: 'many-to-one does not multiply' },
      { call: 'solution(customers, customers, "cust_id")', expect: '4', name: 'one-to-one' },
      { call: 'solution(L, L, "k")', expect: '5', name: 'frame with itself: 2 x 2 + 1', hidden: true },
      { call: 'solution(L, R.iloc[0:0], "k")', expect: '0', name: 'empty right', hidden: true }
    ],
    hint: 'len(pd.merge(left, right, on=key)).',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return len(pd.merge(left, right, on=key))\n',
    walk: 'Every left row pairs with every right row that has the same key, so duplicates on both sides multiply: key 1 gives 2 x 3 = 6 rows and key 2 gives 1. This is the usual cause of a merge that suddenly has more rows than you expected. When you believe the right side has unique keys, say so with validate="many_to_one": pandas then raises MergeError instead of silently exploding the table.',
    complexity: 'O(n + m + output rows)' },

  { topic: 'combine', id: 'combine-10', title: 'Stack rows with pd.concat',
    idea: 'pd.concat([a, b]) stacks frames on top of each other, matching columns by name. ignore_index=True throws away the old row labels and numbers the result 0, 1, 2, ...',
    brief: 'a and b are DataFrames with the same columns. Return one DataFrame with the rows of a followed by the rows of b, with a fresh index 0 to n-1.',
    fn: 'solution', sig: 'def solution(a, b)',
    starter: 'import pandas as pd\n\ndef solution(a, b):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers.iloc[:2], customers.iloc[2:]).index.tolist()', out: '[0, 1, 2, 3]' }],
    tests: [
      { call: 'solution(customers.iloc[:2], customers.iloc[2:])', expect: 'customers' },
      { call: 'solution(customers.iloc[2:], customers.iloc[:2]).index.tolist()', expect: '[0, 1, 2, 3]', name: 'index is renumbered' },
      { call: 'solution(customers.iloc[2:], customers.iloc[:2])["name"].tolist()', expect: '["Cid", "Dee", "Ann", "Bob"]', name: 'a first, then b' },
      { call: 'solution(customers, customers).shape', expect: '(8, 3)', name: 'duplicates are kept' },
      { call: 'solution(customers.iloc[0:0], customers)', expect: 'customers', name: 'empty a', hidden: true },
      { call: 'solution(orders, no_orders).index.tolist()', expect: '[0, 1, 2, 3, 4, 5]', name: 'empty b', hidden: true }
    ],
    hint: 'pd.concat takes a list of frames; add ignore_index=True.',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b], ignore_index=True)\n',
    walk: 'concat is for frames that hold the same kind of rows (two months of the same report), while merge is for frames that describe the same things from different angles. Without ignore_index=True the result keeps both old indexes, so labels repeat (0, 1, 0, 1); ignore_index=True gives a clean 0..n-1.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-11', title: 'Side by side with axis=1',
    idea: 'pd.concat([a, b], axis=1) puts frames next to each other, matching rows by index label instead of columns by name.',
    brief: 'a and b have the same index and different columns. Return one DataFrame with the columns of a followed by the columns of b.',
    fn: 'solution', sig: 'def solution(a, b)',
    starter: 'import pandas as pd\n\ndef solution(a, b):\n    # your code here\n    pass\n',
    setup: BASE + 'names = pd.DataFrame({"name": ["Ann", "Bob", "Cid"]})\n' +
      'scores = pd.DataFrame({"score": [80, 95, 70]})\n',
    examples: [{ in: 'list(solution(names, scores).columns)', out: '["name", "score"]' }],
    tests: [
      { call: 'solution(names, scores)', expect: 'pd.DataFrame({"name": ["Ann", "Bob", "Cid"], "score": [80, 95, 70]})' },
      { call: 'solution(names, scores).shape', expect: '(3, 2)', name: 'rows stay, columns add up' },
      { call: 'list(solution(scores, names).columns)', expect: '["score", "name"]', name: 'a first, then b' },
      { call: 'solution(customers[["name"]], customers[["city"]])', expect: 'customers[["name", "city"]]', name: 'slices of one frame', hidden: true },
      { call: 'int(solution(names, scores.iloc[:2])["score"].isna().sum())', expect: '1', name: 'missing index label gives NaN', hidden: true }
    ],
    hint: 'Same call as before with axis=1 (and no ignore_index).',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b], axis=1)\n',
    walk: 'axis=0 (the default) grows the frame downwards; axis=1 grows it sideways. With axis=1 pandas aligns on the index: row 0 of a sits next to row 0 of b. If a label exists in only one frame, the other side is NaN, so check your indexes match before you concat sideways.',
    complexity: 'O(n)' },

  { topic: 'combine', id: 'combine-12', title: 'Different columns: NaN fill and reindex',
    idea: 'When concatenated frames have different columns, pd.concat keeps the union of the columns and fills the gaps with NaN. df.reindex(columns=cols) then puts the columns in the order you want (a missing name becomes an all-NaN column).',
    brief: 'a and b may have different columns. Stack their rows with a fresh index, then return a DataFrame whose columns are exactly cols, in that order.',
    fn: 'solution', sig: 'def solution(a, b, cols)',
    starter: 'import pandas as pd\n\ndef solution(a, b, cols):\n    # pd.concat([a, b], ignore_index=True) first\n    # your code here\n    pass\n',
    setup: BASE + 'x = pd.DataFrame({"a": [1, 2], "b": [3, 4]})\n' +
      'y = pd.DataFrame({"b": [5], "c": [6]})\n' +
      'xy_abc = pd.DataFrame({"a": [1.0, 2.0, float("nan")], "b": [3, 4, 5], "c": [float("nan"), float("nan"), 6.0]})\n',
    examples: [{ in: 'list(solution(x, y, ["a", "b", "c"]).columns)', out: '["a", "b", "c"]' }],
    tests: [
      { call: 'solution(x, y, ["a", "b", "c"])', expect: 'xy_abc' },
      { call: 'int(solution(x, y, ["a", "b", "c"]).isna().sum().sum())', expect: '3', name: 'three gaps become NaN' },
      { call: 'list(solution(x, y, ["c", "b", "a"]).columns)', expect: '["c", "b", "a"]', name: 'reindex sets the order' },
      { call: 'solution(x, y, ["b"])', expect: 'pd.DataFrame({"b": [3, 4, 5]})', name: 'reindex can drop columns', hidden: true },
      { call: 'int(solution(x, y, ["a", "d"])["d"].isna().sum())', expect: '3', name: 'unknown column is all NaN', hidden: true }
    ],
    hint: 'Chain .reindex(columns=cols) onto the concat result.',
    solution: 'import pandas as pd\n\ndef solution(a, b, cols):\n    return pd.concat([a, b], ignore_index=True).reindex(columns=cols)\n',
    walk: 'concat never drops data: a column that only one frame has is kept, with NaN where the other frame had no value. That also means the column order depends on which frame came first, so finish with reindex(columns=cols) to force a known layout. Note that a column that gained NaN turns from int to float.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-13', title: 'join: merge on the index',
    idea: 'df.join(other) merges on the index labels instead of a column, and defaults to how="left". Call .set_index(key) on both frames first, and the key becomes the index of the result.',
    brief: 'Set key as the index of both left and right, then join them so that every left row is kept. Return the joined DataFrame (its index is key).',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # your code here\n    pass\n',
    setup: BASE + 'loyalty = pd.DataFrame({"cust_id": [1, 2, 3], "points": [120, 40, 300]})\n',
    examples: [{ in: 'solution(customers, loyalty, "cust_id").shape', out: '(4, 3)' }],
    tests: [
      { call: 'solution(customers, loyalty, "cust_id")', expect: 'customers.set_index("cust_id").join(loyalty.set_index("cust_id"))' },
      { call: 'solution(customers, loyalty, "cust_id").index.tolist()', expect: '[1, 2, 3, 4]', name: 'key is the index' },
      { call: 'list(solution(customers, loyalty, "cust_id").columns)', expect: '["name", "city", "points"]', name: 'key is not a column any more' },
      { call: 'int(solution(customers, loyalty, "cust_id")["points"].isna().sum())', expect: '1', name: 'Dee has NaN points (left join)' },
      { call: 'solution(products, orders[["prod_id", "qty"]], "prod_id").shape', expect: '(7, 3)', name: 'duplicate keys on the right', hidden: true },
      { call: 'solution(loyalty, customers, "cust_id").shape', expect: '(3, 3)', name: 'swapped sides keeps three rows', hidden: true }
    ],
    hint: 'left.set_index(key).join(right.set_index(key)).',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return left.set_index(key).join(right.set_index(key))\n',
    walk: 'join is merge for index-aligned frames: it is convenient when the key is already the index, for example after a groupby. Two things differ from pd.merge: the default is a left join, and the key stays in the index rather than becoming a column. Use .reset_index() if you want it back as a column.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-14', title: 'Merge, then aggregate',
    idea: 'A merge is often step one of a question: bring the label you need onto each row, then groupby that label. Here: put the customer name on each invoice, then sum the amount per name.',
    brief: 'invoices has cust_id and amount; customers has cust_id and name. Merge them on cust_id (inner), then return the total amount per customer name as a Series indexed by name, in the sorted name order that groupby gives.',
    fn: 'solution', sig: 'def solution(invoices, customers)',
    starter: 'import pandas as pd\n\ndef solution(invoices, customers):\n    # merge first, then .groupby("name")["amount"].sum()\n    # your code here\n    pass\n',
    setup: BASE + 'invoices = pd.DataFrame({"inv_id": [1, 2, 3, 4, 5], "cust_id": [1, 2, 1, 3, 5], "amount": [20.0, 15.5, 30.0, 7.25, 99.0]})\n' +
      'spend = pd.Series([50.0, 15.5, 7.25], index=pd.Index(["Ann", "Bob", "Cid"], name="name"), name="amount")\n',
    examples: [{ in: 'solution(invoices, customers).to_dict()', out: '{"Ann": 50.0, "Bob": 15.5, "Cid": 7.25}' }],
    tests: [
      { call: 'solution(invoices, customers)', expect: 'spend' },
      { call: 'solution(invoices, customers).index.tolist()', expect: '["Ann", "Bob", "Cid"]', name: 'indexed by name, Dee absent' },
      { call: 'float(solution(invoices, customers)["Ann"])', expect: '50.0', name: 'two invoices add up' },
      { call: 'len(solution(invoices, customers))', expect: '3', name: 'unknown customer 5 is dropped' },
      { call: 'len(solution(invoices.iloc[0:0], customers))', expect: '0', name: 'no invoices', hidden: true },
      { call: 'solution(invoices.iloc[:1], customers).to_dict()', expect: '{"Ann": 20.0}', name: 'one invoice', hidden: true }
    ],
    hint: 'pd.merge(invoices, customers, on="cust_id") gives a frame with both amount and name.',
    solution: 'import pandas as pd\n\ndef solution(invoices, customers):\n    m = pd.merge(invoices, customers, on="cust_id")\n    return m.groupby("name")["amount"].sum()\n',
    walk: 'Invoices only know a cust_id, so the merge borrows the name from customers and puts it on every invoice row. From there it is an ordinary groupby-sum. The inner merge silently drops invoice 5 (customer unknown) and Dee (no invoices); use how="left" from customers if a 0 for Dee matters.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-15', title: 'Nearest earlier match: pd.merge_asof',
    idea: 'pd.merge_asof(left, right, on=key) matches each left row with the right row whose key is the closest value that is less than or equal to it (the latest earlier one). Both frames must be sorted by key. A left row with nothing earlier gets NaN.',
    brief: 'left and right are both sorted by the column key (times). Return the merge_asof of left with right on key, as a DataFrame with all left rows.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # your code here\n    pass\n',
    setup: BASE + 'quotes = pd.DataFrame({"time": pd.to_datetime(["2024-01-01 09:00", "2024-01-01 09:05", "2024-01-01 09:10"]), "price": [10.0, 10.5, 11.0]})\n' +
      'trades = pd.DataFrame({"time": pd.to_datetime(["2024-01-01 08:59", "2024-01-01 09:03", "2024-01-01 09:05", "2024-01-01 09:12"]), "qty": [1, 2, 3, 4]})\n' +
      'ticks = pd.DataFrame({"t": [1, 5, 9], "v": [1, 2, 3]})\n' +
      'events = pd.DataFrame({"t": [0, 4, 5, 10]})\n',
    examples: [{ in: 'solution(trades, quotes, "time")["price"].tolist()', out: '[float("nan"), 10.0, 10.5, 11.0]' }],
    tests: [
      { call: 'solution(trades, quotes, "time")', expect: 'pd.merge_asof(trades, quotes, on="time")' },
      { call: 'solution(trades, quotes, "time")["price"].tolist()', expect: '[float("nan"), 10.0, 10.5, 11.0]', name: 'latest earlier quote; equal time counts' },
      { call: 'solution(trades, quotes, "time").shape', expect: '(4, 3)', name: 'every trade kept' },
      { call: 'int(solution(trades, quotes, "time")["price"].isna().sum())', expect: '1', name: 'trade before the first quote', hidden: true },
      { call: 'solution(events, ticks, "t")["v"].tolist()', expect: '[float("nan"), 1, 2, 3]', name: 'integer key', hidden: true }
    ],
    hint: 'pd.merge_asof(left, right, on=key); the default direction="backward" is what you want.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge_asof(left, right, on=key)\n',
    walk: 'An ordinary merge needs exact equality, which rarely happens with timestamps. merge_asof instead asks "what was the last known value at this moment?", so each trade gets the most recent quote at or before its time. The 08:59 trade has no earlier quote and gets NaN. Sort both frames by the key first, or pandas raises an error.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-16', title: 'Capstone: top customers by order value',
    idea: 'Chain the ideas: merge orders with customers (name) and with products (price), compute a value column, aggregate per customer, and pick the top rows. Use pandas, not Python loops.',
    brief: 'customers has cust_id and name; orders has order_id, cust_id, prod_id and qty; products has prod_id and price. Each order is worth qty * price. Return a DataFrame with columns name and total (the summed order value per customer), holding the top 3 customers by total, highest first, with index 0, 1, 2. If there are fewer than 3 customers with orders, return all of them. Use inner merges so orders without a known customer or product are ignored.',
    fn: 'solution', sig: 'def solution(customers, orders, products)',
    starter: 'import pandas as pd\n\ndef solution(customers, orders, products):\n    # merge orders with customers and products, then value = qty * price\n    # your code here\n    pass\n',
    setup: BASE + 'top3 = pd.DataFrame({"name": ["Ann", "Bob", "Cid"], "total": [95.0, 17.0, 2.5]})\n' +
      'rng = np.random.default_rng(0)\n' +
      'BIGC = pd.DataFrame({"cust_id": np.arange(1, 21), "name": ["C%02d" % i for i in range(1, 21)], "city": ["X"] * 20})\n' +
      'BIGO = pd.DataFrame({"order_id": np.arange(1000, 1200), "cust_id": rng.integers(1, 23, 200), "prod_id": rng.integers(10, 50, 200) // 10 * 10, "qty": rng.integers(1, 6, 200)})\n' +
      '_m = pd.merge(pd.merge(BIGO, BIGC, on="cust_id"), products, on="prod_id")\n' +
      '_t = (_m["qty"] * _m["price"]).groupby(_m["name"]).sum().sort_values(ascending=False).head(3)\n' +
      'BIGTOP = pd.DataFrame({"name": _t.index.tolist(), "total": _t.values})\n',
    examples: [{ in: 'solution(customers, orders, products)["name"].tolist()', out: '["Ann", "Bob", "Cid"]' }],
    tests: [
      { call: 'solution(customers, orders, products)', expect: 'top3' },
      { call: 'list(solution(customers, orders, products).columns)', expect: '["name", "total"]', name: 'column names' },
      { call: 'solution(customers, orders, products)["total"].tolist()', expect: '[95.0, 17.0, 2.5]', name: 'Ann: 2 x 2.5 + 3 x 30' },
      { call: 'solution(customers, orders, products).index.tolist()', expect: '[0, 1, 2]', name: 'fresh index' },
      { call: 'solution(customers.iloc[:1], orders, products)', expect: 'top3.iloc[:1]', name: 'only one customer known', hidden: true },
      { call: 'solution(BIGC, BIGO, products)', expect: 'BIGTOP', name: '20 customers, 200 orders', hidden: true },
      { call: 'len(solution(customers, no_orders, products))', expect: '0', name: 'no orders at all', hidden: true }
    ],
    hint: 'After the two merges, m["value"] = m["qty"] * m["price"], then groupby("name", as_index=False)["value"].sum() and .nlargest(3, ...).',
    solution: 'import pandas as pd\n\ndef solution(customers, orders, products):\n    m = pd.merge(orders, customers, on="cust_id")\n    m = pd.merge(m, products, on="prod_id")\n    m["value"] = m["qty"] * m["price"]\n    t = m.groupby("name", as_index=False)["value"].sum()\n    t = t.rename(columns={"value": "total"})\n    return t.nlargest(3, "total").reset_index(drop=True)\n',
    walk: 'Two merges bring every fact onto one row per order: who bought it (name) and what it costs (price). A single column multiply gives the order value, and groupby with as_index=False keeps name as a column. nlargest(3, "total") sorts and trims in one step; reset_index(drop=True) gives the tidy 0, 1, 2 index. Inner merges drop order 105, whose customer does not exist.',
    complexity: 'O(n + m)', capstone: true }

  );
})();
