const {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
} = require('./from-scratch');

// Test your functions here!

// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  let area = width * height;
  return area;
  // TODO: Calculate and return the area of a rectangle
};
console.log(calculateArea(5, 3));

const isEven = (number) => {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
  // TODO: Return true if the number is even, false if odd
};
console.log(isEven(4));
console.log(isEven(7));

const convertToFahrenheit = (celsius) => {
  let fahrenheit = (celsius * 9 / 5) + 32
  return fahrenheit;
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
};
console.log(convertToFahrenheit(0));

// String & Variable Functions
const createGreeting = (name) => {
  return `Hello, ${name}!`;
  // TODO: Return a greeting string like "Hello, [name]!"
};
console.log(createGreeting("Alice"));

const getInitials = (firstName, lastName) => {
  return `${firstName[0]}${lastName[0]}`;
  // TODO: Return initials by taking first letter of each name
};
console.log(getInitials("Jane", "Doe"));

const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
};
console.log(formatPrice(5));
// Function Logic Functions
const getLarger = (num1, num2) => {
  return num1 > num2 ? num1 : num2;
  // TODO: Return the larger of the two numbers
};
console.log(getLarger(10, 20));

const isValidAge = (age) => {
  return age >= 0 && age <= 120;
  // TODO: Return true if age is between 0 and 120, false otherwise
};
console.log(isValidAge(-25));

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};