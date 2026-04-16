# What Is This Testing?

This tests your ability to:

1. **Transform data** — convert a 2D array into a usable lookup structure
2. **Detect transitions** — recognize when consecutive values change in a sequence
3. **Count unique values** — find distinct categories in an unsorted collection
4. **Combine those two counts** into a single meaningful metric (the difference)

---

## Core Concept: Department Visits

Imagine you're walking through a grocery store.

### Unplanned (Sequential)
You grab items in list order:

```
Blueberries(Produce) → Milk(Dairy) → Coffee(Pantry) → Flour(Pantry) → Cheese(Dairy) → Carrots(Produce)
```

Every time you switch departments, that's a new "visit":

| Transition | Result |
|---|---|
| Produce → Dairy | visit |
| Dairy → Pantry | visit |
| Pantry → Pantry | same |
| Pantry → Dairy | visit |
| Dairy → Produce | visit |

**Total: 5 visits** (you're zigzagging across the store).

### Planned (Optimized)
Group all items by department first, then sweep once per department:

```
Produce(Blueberries, Carrots) → Pantry(Coffee, Flour) → Dairy(Milk, Cheese)
```

**Total: 3 visits** (one pass per department).

---

## Complexity

`n` = number of products (rows in the products array)

### Time: O(n)

| Step | Cost |
|---|---|
| `Object.fromEntries(products)` | O(n) to build the map |
| `.map()` over the shopping list | O(L) where L ≤ n, so still O(n) |
| Single `for` loop for sequential count | O(L) |
| `new Set()` for unique dept count | O(L) |

All steps are linear (no nested loops, no sorting).

### Space: O(n)

| Structure | Cost |
|---|---|
| `deptMap` | O(n) — one entry per product |
| `departments` array | O(L) — one entry per list item |
| `Set` | O(D) — where D = number of unique departments |
