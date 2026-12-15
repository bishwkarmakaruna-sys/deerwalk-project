//ES6(ECMAScript 6) is a major update to JavaScript that includes new features and syntax improvements. Some of the key features introduced in ES6 include:

//1. Let and Const: ES6 introduced two new ways to declare variables: `let` and `const`. `let` allows you to declare block-scoped variables, while `const` is used for declaring constants that cannot be reassigned.

//product of object destructuring:
let product = {
  name: "Laptop",
  price: 1200,
  brand: "Hp",
  quantity: 5
};
let { name, price, brand, quantity } = product;
console.log(name);
console.log(price);
console.log(brand);
console.log(quantity);
