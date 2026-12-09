/* pandas Trainer — topic "combine": merge, join, concat. 20 lessons, combine-01 … combine-20. */
(function () {
  window.LESSONS = window.LESSONS || [];

  /* Small related frames shared by every lesson: customers (4), orders (6), products (4).
     Dee (cust_id 4) has no orders; order 105 belongs to an unknown customer 5; the mug (prod_id 40) was never ordered. */
  var BASE = 'customers = pd.DataFrame({"cust_id": [1, 2, 3, 4], "name": ["Ann", "Bob", "Cid", "Dee"], "city": ["Oslo", "Rome", "Oslo", "Lima"]})\n' +
    'orders = pd.DataFrame({"order_id": [101, 102, 103, 104, 105, 106], "cust_id": [1, 2, 1, 3, 5, 2], "prod_id": [10, 20, 30, 10, 20, 10], "qty": [2, 1, 3, 1, 4, 2]})\n' +
    'products = pd.DataFrame({"prod_id": [10, 20, 30, 40], "product": ["pen", "book", "lamp", "mug"], "price": [2.5, 12.0, 30.0, 6.0]})\n' +
    'no_orders = orders.iloc[0:0]\n';

  // Frames with repeated keys, used by the duplicate-key lessons.
  var DUP = 'L = pd.DataFrame({"k": [1, 1, 2], "x": [1, 2, 3]})\n' +
    'R = pd.DataFrame({"k": [1, 1, 1, 2, 3], "y": [1, 2, 3, 4, 5]})\n';

  // Frames with different columns, used by the concat lessons.
  var XY = 'x = pd.DataFrame({"a": [1, 2], "b": [3, 4]})\n' +
    'y = pd.DataFrame({"b": [5], "c": [6]})\n' +
    'xy_abc = pd.DataFrame({"a": [1.0, 2.0, float("nan")], "b": [3, 4, 5], "c": [float("nan"), float("nan"), 6.0]})\n';

  window.LESSONS.push(

  { topic: 'combine', id: 'combine-01', title: 'Inner merge on a shared key',
    idea: 'pd.merge(left, right, on=key) joins two DataFrames on a column they both have. It keeps only keys found in both.',
    brief: 'left and right are DataFrames that share the column key. Return their inner merge on key as a DataFrame. Keep the column order pd.merge gives.',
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
    walk: 'pd.merge lines up rows where left[key] equals right[key] and puts their columns side by side. A key found on one side only is dropped: Dee has no orders and order 105 has no customer. A key that matches two rows gives two rows.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-02', title: 'Left merge keeps every left row',
    idea: 'how="left" keeps every row of the left frame. Where right has no match, its columns are NaN.',
    brief: 'Return the left merge of left and right on key as a DataFrame. Every left row must appear. Right columns with no match are NaN.',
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
    walk: 'A left merge means: keep all my rows, add what you can from the other frame. Dee has no orders, so her row stays with NaN in the order columns. Order 105 is still dropped, because its customer is not in left.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-03', title: 'Right merge keeps every right row',
    idea: 'how="right" keeps every row of the right frame. Where left has no match, its columns are NaN.',
    brief: 'Return the right merge of left and right on key as a DataFrame. Every right row must appear. Left columns with no match are NaN.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # like how="left", but the other side\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id").shape', out: '(6, 6)' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: 'pd.merge(customers, orders, on="cust_id", how="right")' },
      { call: 'int(solution(customers, orders, "cust_id")["name"].isna().sum())', expect: '1', name: 'order 105 has no name' },
      { call: 'solution(customers, orders, "cust_id")["order_id"].tolist()', expect: '[101, 102, 103, 104, 105, 106]', name: 'all six orders present' },
      { call: 'solution(products, orders, "prod_id").shape', expect: '(6, 6)', name: 'products right orders', hidden: true },
      { call: 'solution(customers, no_orders, "cust_id").shape', expect: '(0, 6)', name: 'empty right frame gives no rows', hidden: true }
    ],
    hint: 'Add how="right" to the merge call.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge(left, right, on=key, how="right")\n',
    walk: 'right is the mirror of left: keep all rows of the second frame. Order 105 stays, with NaN for name and city. Dee is dropped because she has no order.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-04', title: 'Outer merge keeps every row',
    idea: 'how="outer" keeps every row from both frames. Missing values on either side are NaN.',
    brief: 'Return the outer merge of left and right on key as a DataFrame. Every row from both frames must appear.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers, orders, "cust_id").shape', out: '(7, 6)' }],
    tests: [
      { call: 'solution(customers, orders, "cust_id")', expect: 'pd.merge(customers, orders, on="cust_id", how="outer")' },
      { call: 'solution(customers, orders, "cust_id").shape', expect: '(7, 6)', name: '5 matched + Dee + order 105' },
      { call: 'int(solution(customers, orders, "cust_id").isna().any(axis=1).sum())', expect: '2', name: 'two rows have gaps' },
      { call: 'solution(products, orders, "prod_id").shape', expect: '(7, 6)', name: 'the mug stays', hidden: true },
      { call: 'solution(products, no_orders, "prod_id").shape', expect: '(4, 6)', name: 'outer with empty right', hidden: true }
    ],
    hint: 'Add how="outer" to the merge call.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge(left, right, on=key, how="outer")\n',
    walk: 'outer keeps everything: 5 matched rows, plus Dee, plus order 105, is 7 rows. Each unmatched row has NaN on the side with no match. Use outer when you want to see all the data.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-05', title: 'Different key names: left_on and right_on',
    idea: 'When the key has a different name on each side, use left_on="a", right_on="b" instead of on.',
    brief: 'left has the key column left_key. right has the same values under the name right_key. Return the inner merge as a DataFrame.',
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
    hint: 'Replace on=key with left_on=left_key, right_on=right_key.',
    solution: 'import pandas as pd\n\ndef solution(left, right, left_key, right_key):\n    return pd.merge(left, right, left_on=left_key, right_on=right_key)\n',
    walk: 'on= only works when the name is the same on both sides. left_on and right_on name the two columns one by one. Both key columns stay in the result, so it has one extra column.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-06', title: 'Merge on two keys',
    idea: 'on can be a list of columns, like on=["store", "month"]. Rows match only when every listed column is equal.',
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
    hint: 'on takes a list: on=keys.',
    solution: 'import pandas as pd\n\ndef solution(left, right, keys):\n    return pd.merge(left, right, on=keys)\n',
    walk: 'With two keys, a pair of rows matches only when both values agree. Store B month 1 is in sales but not in targets, so it is dropped. Merging on store alone matches more rows, which is usually wrong.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-07', title: 'Where did each row come from? indicator=True',
    idea: 'indicator=True adds a column _merge. It says "both", "left_only" or "right_only" for each row.',
    brief: 'Do an outer merge of left and right on key with indicator=True. Return the counts of the _merge column as a dict. It has the three keys "both", "left_only" and "right_only"; a key with no rows has the value 0.',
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
    hint: 'm["_merge"].value_counts().to_dict() after an outer merge with indicator=True.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    m = pd.merge(left, right, on=key, how="outer", indicator=True)\n    return m["_merge"].value_counts().to_dict()\n',
    walk: 'indicator=True tells you where each row came from. _merge is a category column, so value_counts lists all three labels, even with a count of 0. .to_dict() turns that into a dict.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-08', title: 'Same column name on both sides: suffixes',
    idea: 'When both frames have a non-key column with the same name, suffixes=("_a", "_b") sets the endings that tell them apart.',
    brief: 'left and right share the key column and also a column called price. suffixes is a 2-tuple of strings. Return the inner merge on key with those suffixes, as a DataFrame.',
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
    walk: 'Only columns with the same name on both sides get a suffix. The first suffix goes to left, the second to right. The default is ("_x", "_y"), which is hard to read.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-09', title: 'Rows that did not match (anti-join)',
    idea: 'An anti-join finds left rows with no match on the right. Use a left merge with indicator=True and keep the "left_only" rows.',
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
    hint: 'Count the rows where _merge equals "left_only" after a left merge with indicator=True.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    m = pd.merge(left, right, on=key, how="left", indicator=True)\n    return int((m["_merge"] == "left_only").sum())\n',
    walk: 'A left merge keeps every left row. The indicator marks the ones with no partner as "left_only". Count those with .sum() and wrap it in int().',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-10', title: 'Duplicate keys multiply rows',
    idea: 'A key that appears 2 times on the left and 3 times on the right gives 2 x 3 = 6 merged rows.',
    brief: 'left and right may both repeat keys. Return the number of rows of their inner merge on key, as an int.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # len(merged) counts the rows\n    # your code here\n    pass\n',
    setup: BASE + DUP,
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
    walk: 'Every left row pairs with every right row that has the same key. So key 1 gives 2 x 3 = 6 rows and key 2 gives 1 row. This is why a merge can have more rows than you expect.',
    complexity: 'O(n + m + output rows)' },

  { topic: 'combine', id: 'combine-11', title: 'Catch bad duplicates with validate',
    idea: 'validate="many_to_one" makes pd.merge raise an error when the right frame repeats a key.',
    brief: 'Return the inner merge of left and right on key, as a DataFrame. Pass validate="many_to_one" so pandas raises an error if right repeats a key.',
    fn: 'solution', sig: 'def solution(left, right, key)',
    starter: 'import pandas as pd\n\ndef solution(left, right, key):\n    # your code here\n    pass\n',
    setup: BASE + DUP +
      'def raises(f):\n    try:\n        f()\n        return False\n    except Exception:\n        return True\n',
    examples: [{ in: 'solution(orders, customers, "cust_id").shape', out: '(5, 6)' }, { in: 'raises(lambda: solution(L, R, "k"))', out: 'True' }],
    tests: [
      { call: 'solution(orders, customers, "cust_id")', expect: 'pd.merge(orders, customers, on="cust_id")', name: 'right keys are unique: normal merge' },
      { call: 'raises(lambda: solution(L, R, "k"))', expect: 'True', name: 'right repeats key 1: error' },
      { call: 'raises(lambda: solution(orders, customers, "cust_id"))', expect: 'False', name: 'no error when right is unique' },
      { call: 'solution(customers, customers, "cust_id").shape', expect: '(4, 5)', name: 'one-to-one is fine', hidden: true },
      { call: 'raises(lambda: solution(R, L, "k"))', expect: 'True', name: 'left may repeat, right may not', hidden: true }
    ],
    hint: 'Add validate="many_to_one" to pd.merge.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge(left, right, on=key, validate="many_to_one")\n',
    walk: 'many_to_one means: left may repeat keys, right may not. If right repeats a key, pandas stops with a MergeError instead of making extra rows. It is a cheap safety check.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-12', title: 'Stack rows with pd.concat',
    idea: 'pd.concat([a, b]) stacks the rows of b under the rows of a. Columns are matched by name.',
    brief: 'a and b are DataFrames with the same columns. Return one DataFrame with the rows of a followed by the rows of b. Keep the old row labels.',
    fn: 'solution', sig: 'def solution(a, b)',
    starter: 'import pandas as pd\n\ndef solution(a, b):\n    # your code here\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers.iloc[2:], customers.iloc[:2])["name"].tolist()', out: '["Cid", "Dee", "Ann", "Bob"]' }],
    tests: [
      { call: 'solution(customers.iloc[:2], customers.iloc[2:])', expect: 'customers' },
      { call: 'solution(customers.iloc[2:], customers.iloc[:2])["name"].tolist()', expect: '["Cid", "Dee", "Ann", "Bob"]', name: 'a first, then b' },
      { call: 'solution(customers.iloc[2:], customers.iloc[:2]).index.tolist()', expect: '[2, 3, 0, 1]', name: 'old labels are kept' },
      { call: 'solution(customers, customers).shape', expect: '(8, 3)', name: 'duplicates are kept' },
      { call: 'solution(customers.iloc[0:0], customers)', expect: 'customers', name: 'empty a', hidden: true },
      { call: 'solution(customers, customers).index.tolist()', expect: '[0, 1, 2, 3, 0, 1, 2, 3]', name: 'labels can repeat', hidden: true }
    ],
    hint: 'pd.concat takes a list of frames.',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b])\n',
    walk: 'concat is for frames that hold the same kind of rows, like two months of one report. The rows of a come first, then b. Each row keeps the label it had, so labels can repeat.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-13', title: 'Fresh row numbers with ignore_index',
    idea: 'ignore_index=True throws away the old row labels. The result is numbered 0, 1, 2, ...',
    brief: 'a and b are DataFrames with the same columns. Return the rows of a followed by the rows of b, with a fresh index 0 to n-1.',
    fn: 'solution', sig: 'def solution(a, b)',
    starter: 'import pandas as pd\n\ndef solution(a, b):\n    # pd.concat([a, b]) kept the old labels\n    pass\n',
    setup: BASE,
    examples: [{ in: 'solution(customers.iloc[2:], customers.iloc[:2]).index.tolist()', out: '[0, 1, 2, 3]' }],
    tests: [
      { call: 'solution(customers.iloc[2:], customers.iloc[:2]).index.tolist()', expect: '[0, 1, 2, 3]', name: 'index is renumbered' },
      { call: 'solution(customers.iloc[:2], customers.iloc[2:])', expect: 'customers' },
      { call: 'solution(customers, customers).index.tolist()', expect: '[0, 1, 2, 3, 4, 5, 6, 7]', name: 'no repeated labels' },
      { call: 'solution(customers.iloc[2:], customers.iloc[:2])["name"].tolist()', expect: '["Cid", "Dee", "Ann", "Bob"]', name: 'a first, then b', hidden: true },
      { call: 'solution(orders, no_orders).index.tolist()', expect: '[0, 1, 2, 3, 4, 5]', name: 'empty b', hidden: true }
    ],
    hint: 'Add ignore_index=True to pd.concat.',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b], ignore_index=True)\n',
    walk: 'Without ignore_index the labels 2, 3, 0, 1 come along. ignore_index=True drops them and counts from 0 again. Use it whenever the old labels mean nothing.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-14', title: 'Side by side with axis=1',
    idea: 'pd.concat([a, b], axis=1) puts frames side by side. Rows are matched by index label.',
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
    hint: 'Same call as before with axis=1 and no ignore_index.',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b], axis=1)\n',
    walk: 'axis=0, the default, grows the frame down. axis=1 grows it sideways: row 0 of a sits next to row 0 of b. A label found in only one frame gets NaN on the other side.',
    complexity: 'O(n)' },

  { topic: 'combine', id: 'combine-15', title: 'Different columns: gaps become NaN',
    idea: 'When frames have different columns, pd.concat keeps all the columns. A gap where a frame had no such column is NaN.',
    brief: 'a and b may have different columns. Stack their rows with a fresh index 0 to n-1. Return the DataFrame; it has every column from a and b.',
    fn: 'solution', sig: 'def solution(a, b)',
    starter: 'import pandas as pd\n\ndef solution(a, b):\n    # your code here\n    pass\n',
    setup: BASE + XY,
    examples: [{ in: 'list(solution(x, y).columns)', out: '["a", "b", "c"]' }],
    tests: [
      { call: 'solution(x, y)', expect: 'xy_abc' },
      { call: 'list(solution(x, y).columns)', expect: '["a", "b", "c"]', name: 'all columns kept' },
      { call: 'int(solution(x, y).isna().sum().sum())', expect: '3', name: 'three gaps are NaN' },
      { call: 'solution(x, y).index.tolist()', expect: '[0, 1, 2]', name: 'fresh index' },
      { call: 'list(solution(y, x).columns)', expect: '["b", "c", "a"]', name: 'order follows the first frame', hidden: true },
      { call: 'solution(x, x).shape', expect: '(4, 2)', name: 'same columns: no gaps', hidden: true }
    ],
    hint: 'pd.concat([a, b], ignore_index=True) does it all.',
    solution: 'import pandas as pd\n\ndef solution(a, b):\n    return pd.concat([a, b], ignore_index=True)\n',
    walk: 'concat never drops data. Column a is only in x, so the row from y gets NaN there; column c is only in y, so the rows from x get NaN. A column that gains NaN turns from int to float.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-16', title: 'Put the columns in order with reindex',
    idea: 'df.reindex(columns=cols) puts the columns in the order you list. A name that does not exist becomes an all-NaN column.',
    brief: 'a and b may have different columns. Stack their rows with a fresh index. Return a DataFrame whose columns are exactly cols, in that order.',
    fn: 'solution', sig: 'def solution(a, b, cols)',
    starter: 'import pandas as pd\n\ndef solution(a, b, cols):\n    # pd.concat([a, b], ignore_index=True) first\n    # your code here\n    pass\n',
    setup: BASE + XY,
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
    walk: 'The concat is the same as before. reindex(columns=cols) picks and orders the columns you ask for. A column not in cols is dropped; a name not in the frame is all NaN.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-17', title: 'join: merge on the index',
    idea: 'df.join(other) merges on the index labels, not on a column. By default it keeps every row of df, like a left merge.',
    brief: 'Set key as the index of both left and right. Then join them so every left row is kept. Return the joined DataFrame; its index is key.',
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
    walk: 'join is merge for frames whose key is the index. Two things differ from pd.merge: the default is a left join, and the key stays in the index. Use .reset_index() to get it back as a column.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-18', title: 'Merge, then aggregate',
    idea: 'A merge is often step one: bring the name onto each row, then groupby that name.',
    brief: 'invoices has cust_id and amount; customers has cust_id and name. Merge them on cust_id (inner). Return the total amount per name as a Series indexed by name, in sorted name order.',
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
    hint: 'pd.merge(invoices, customers, on="cust_id"), then .groupby("name")["amount"].sum().',
    solution: 'import pandas as pd\n\ndef solution(invoices, customers):\n    m = pd.merge(invoices, customers, on="cust_id")\n    return m.groupby("name")["amount"].sum()\n',
    walk: 'Invoices only know a cust_id. The merge borrows the name from customers and puts it on every invoice row. Then it is a plain groupby sum; the inner merge drops invoice 5 and Dee.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-19', title: 'Nearest earlier match: pd.merge_asof',
    idea: 'pd.merge_asof(left, right, on=key) matches each left row with the right row whose key is the closest value at or before it.',
    brief: 'left and right are both sorted by the column key (times). Return the merge_asof of left with right on key, as a DataFrame with all left rows. A left row with nothing at or before it gets NaN.',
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
    hint: 'pd.merge_asof(left, right, on=key); the default direction is backward.',
    solution: 'import pandas as pd\n\ndef solution(left, right, key):\n    return pd.merge_asof(left, right, on=key)\n',
    walk: 'A normal merge needs the exact same key, which is rare with times. merge_asof takes the last right row at or before each left time. The 08:59 trade has no earlier quote, so it gets NaN.',
    complexity: 'O(n + m)' },

  { topic: 'combine', id: 'combine-20', title: 'Capstone: top customers by order value',
    idea: 'df.nlargest(3, "total") keeps the 3 rows with the biggest total, biggest first. Use it after merging and grouping.',
    brief: 'customers has cust_id and name; orders has order_id, cust_id, prod_id and qty; products has prod_id and price. Each order is worth qty * price. Return a DataFrame with columns name and total: the top 3 customers by summed order value, highest first, with index 0, 1, 2 (fewer rows if fewer customers have orders; use inner merges).',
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
    hint: 'After the two merges: value = qty * price, groupby("name", as_index=False)["value"].sum(), rename, then .nlargest(3, "total").',
    solution: 'import pandas as pd\n\ndef solution(customers, orders, products):\n    m = pd.merge(orders, customers, on="cust_id")\n    m = pd.merge(m, products, on="prod_id")\n    m["value"] = m["qty"] * m["price"]\n    t = m.groupby("name", as_index=False)["value"].sum()\n    t = t.rename(columns={"value": "total"})\n    return t.nlargest(3, "total").reset_index(drop=True)\n',
    walk: 'Two merges put the name and the price on every order row. Multiply qty by price, then sum per name with as_index=False so name stays a column. nlargest(3, "total") sorts and trims; reset_index(drop=True) gives index 0, 1, 2.',
    complexity: 'O(n + m)', capstone: true }

  );
})();
