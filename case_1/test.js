/*
You are going on a camping trip, but before you leave you need to buy groceries. To optimize your time spent in the store, instead of buying the items from your shopping list in order, you plan to buy everything you need from one department before moving to the next.

Given an unsorted list of products with their departments and a shopping list, return the time saved in terms of the number of department visits eliminated.

Example: 
products = [
    ["Cheese",          "Dairy"],
    ["Carrots",         "Produce"],
    ["Potatoes",        "Produce"],
    ["Canned Tuna",     "Pantry"],
    ["Romaine Lettuce", "Produce"],
    ["Chocolate Milk",  "Dairy"],
    ["Flour",           "Pantry"],
    ["Iceberg Lettuce", "Produce"],
    ["Coffee",          "Pantry"],
    ["Pasta",           "Pantry"],
    ["Milk",            "Dairy"],
    ["Blueberries",     "Produce"],
    ["Pasta Sauce",     "Pantry"]
]

list1 = ["Blueberries", "Milk", "Coffee", "Flour", "Cheese", "Carrots"]

Produce(Blueberries)->Dairy(Milk)->Pantry(Coffee/Flour)->Dairy(Cheese)->Produce(Carrots) = 5 department visits

take all the items from a given department before moving to another:

New: Produce(Blueberries/Carrots)->Pantry(Coffee/Flour)->Dairy(Milk/Cheese) = 3 department visits

5 department visits - 3 department visits = 2

shopping(products, list1) => 2

For example, buying the items from list1 in order would take 5 department visits, whereas your method would lead to only visiting 3 departments, a difference of 2 departments.

Produce(Blueberries)->Dairy(Milk)->Pantry(Coffee/Flour)->Dairy(Cheese)->Produce(Carrots) = 5 department visits
New: Produce(Blueberries/Carrots)->Pantry(Coffee/Flour)->Dairy(Milk/Cheese) = 3 department visits

list2 = ["Blueberries", "Carrots", "Coffee", "Milk", "Flour", "Cheese"] => 2
list3 = ["Blueberries", "Carrots", "Romaine Lettuce", "Iceberg Lettuce"] => 0
list4 = ["Milk", "Flour", "Chocolate Milk", "Pasta Sauce"] => 2
list5 = ["Cheese", "Potatoes", "Blueberries", "Canned Tuna"] => 0

All Test Cases:              Expected value returned from the function
shopping(products, list1) => 2
shopping(products, list2) => 2
shopping(products, list3) => 0
shopping(products, list4) => 2
shopping(products, list5) => 0

Complexity Variable:
n: number of products
*/

const products = [
  ['Cheese',          'Dairy'],
  ['Carrots',         'Produce'],
  ['Potatoes',        'Produce'],
  ['Canned Tuna',     'Pantry'],
  ['Romaine Lettuce', 'Produce'],
  ['Chocolate Milk',  'Dairy'],
  ['Flour',           'Pantry'],
  ['Iceberg Lettuce', 'Produce'],
  ['Coffee',          'Pantry'],
  ['Pasta',           'Pantry'],
  ['Milk',            'Dairy'],
  ['Blueberries',     'Produce'],
  ['Pasta Sauce',     'Pantry']
];

const list1 = ['Blueberries', 'Milk', 'Coffee', 'Flour', 'Cheese', 'Carrots'];
const list2 = ['Blueberries', 'Carrots', 'Coffee', 'Milk', 'Flour', 'Cheese'];
const list3 = ['Blueberries', 'Carrots', 'Romaine Lettuce', 'Iceberg Lettuce'];
const list4 = ['Milk', 'Flour', 'Chocolate Milk', 'Pasta Sauce'];
const list5 = ['Cheese', 'Potatoes', 'Blueberries', 'Canned Tuna'];

const shopping = (products, list) => {
  // O(n) Build lookup map: { itemName -> department }
  const deptMap = Object.fromEntries(products);

  // Map each list item to its department
  const departments = list.map(item => deptMap[item]);

  // Sequential visits: count dept changes + 1
  let sequentialVisits = 1;
  for (let i = 1; i < departments.length; i++) {
    if (departments[i] !== departments[i - 1]) sequentialVisits++;
  }

  // Optimized visits: count unique departments
  const optimizedVisits = new Set(departments).size;

  return sequentialVisits - optimizedVisits;
};

console.log(shopping(products, list1))
console.log(shopping(products, list2))
console.log(shopping(products, list3))
console.log(shopping(products, list4))
console.log(shopping(products, list5))
