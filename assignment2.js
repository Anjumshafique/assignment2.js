// Task 1: Student Report Card

const students = [
    { name: "Ali", marks: 75 },
    { name: "Sara", marks: 45 },
    { name: "Usman", marks: 88 },
    { name: "Hina", marks: 60 },
    { name: "Bilal", marks: 30 }
];

// map creates a new array with grades
const gradedStudents = students.map(({ name, marks }) => {
    let grade;

    if (marks >= 80) {
        grade = "A";
    } else if (marks >= 60) {
        grade = "B";
    } else {
        grade = "C";
    }

    return { name, marks, grade };
});

// filter selects passing students
const passedStudents = gradedStudents.filter(({ marks }) => marks >= 50);

// Template literals print result
passedStudents.forEach(({ name, marks, grade }) => {
    console.log(`${name} scored ${marks} and got grade ${grade}`);
});
// Task 2: Shopping Cart Total

const cart = [
    { item: "Notebook", price: 150, stock: 5 },
    { item: "Pen", price: 30, stock: 0 },
    { item: "Bag", price: 1200, stock: 2 },
    { item: "Eraser", price: 20, stock: 8 }
];

// Calculate total price
const total = cart.reduce((sum, product) => sum + product.price, 0);

console.log(`Total price is ${total}`);

// Find out of stock item
const outOfStock = cart.find(({ stock }) => stock === 0);

if (outOfStock) {
    console.log(`Warning: ${outOfStock.item} is out of stock`);
}

// Spread operator creates new cart
const newCart = [...cart, { item: "Pencil", price: 10, stock: 20 }];

console.log(newCart);
// Task 3: Team Builder

const developers = [
    { name: "Ahmed", role: "Developer" },
    { name: "Zara", role: "Developer" }
];

const designers = [
    { name: "Nida", role: "Designer" },
    { name: "Omar", role: "Designer" }
];

// Spread operator merges arrays
const team = [...developers, ...designers];

team.forEach(({ name, role }) => {
    console.log(`${role}: ${name}`);
});
// Task 4: TDZ Trap

/*
Snippet A:

console.log(x);
var x = 10;

Output: undefined

Reason:
var variables are hoisted and initialized with undefined.


Snippet B:

console.log(y);
let y = 10;

Output: ReferenceError

Reason:
let variables are hoisted but cannot be accessed before declaration.


Temporal Dead Zone (TDZ):

TDZ starts from the beginning of the block where y is declared
and ends when y is initialized at:

let y = 10;


Correct versions:

let x = 10;
console.log(x);


const y = 10;
console.log(y);


var is avoided because it has function scope and causes problems
with hoisting. Modern JavaScript uses let and const for safer code.
*/
