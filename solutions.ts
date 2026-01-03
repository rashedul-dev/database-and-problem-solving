// Problem 1: Array Filtering and Mapping
console.log("=== Problem 1: Filter Females and Map Names ===");

interface Person {
  name: string;
  age: number;
  gender: string;
}

const people: Person[] = [
  { name: "Rashedul", age: 25, gender: "male" },
  { name: "Rima", age: 30, gender: "female" },
  { name: "Rajon", age: 22, gender: "male" },
  { name: "Mina", age: 28, gender: "female" },
  { name: "Fuad", age: 35, gender: "male" },
];

function filterAndMapNames(peopleArray: Person[]): string[] {
  return peopleArray.filter((person) => person.gender !== "female").map((person) => person.name);
}

const maleNames = filterAndMapNames(people);
console.log("Male names:", maleNames);
console.log("\n");

// Problem 2: Object Manipulation - Extract Book Titles
console.log("=== Problem 2: Extract Book Titles ===");

interface Book {
  title: string;
  author: string;
  year: number;
}

const books: Book[] = [
  { title: "Pather Panchali", author: "Bibhutibhushan Bandyopadhyay", year: 1929 },
  { title: "Devdas", author: "Sarat Chandra Chattopadhyay", year: 1917 },
  { title: "Gora", author: "Rabindranath Tagore", year: 1910 },
  { title: "Shesher Kobita", author: "Rabindranath Tagore", year: 1929 },
  { title: "Himur Ache Jol", author: "Humayun Ahmed", year: 1994 },
];

function getBookTitles(bookArray: Book[]): string[] {
  return bookArray.map((book) => book.title);
}

const titles = getBookTitles(books);
console.log("Book titles:", titles);
console.log("\n");

// Problem 3: Function Composition
console.log("=== Problem 3: Function Composition ===");

const square = (num: number): number => num * num;
const double = (num: number): number => num * 2;
const addFive = (num: number): number => num + 5;

// Compose function that chains all three operations
function composedFunction(num: number): number {
  return addFive(double(square(num)));
}

const testNumber = 3;
console.log(`Input: ${testNumber}`);
console.log(`Square: ${square(testNumber)}`);
console.log(`After doubling: ${double(square(testNumber))}`);
console.log(`Final result: ${composedFunction(testNumber)}`);
console.log("\n");

// Problem 4: Sorting Objects - Cars by Year
console.log("=== Problem 4: Sort Cars by Year ===");

interface Car {
  make: string;
  model: string;
  year: number;
}

const cars: Car[] = [
  { make: "Toyota", model: "corola", year: 2015 },
  { make: "Honda", model: "Civic", year: 2018 },
  { make: "Ford", model: "Mustang", year: 2012 },
  { make: "Tesla", model: "Model 3", year: 2020 },
  { make: "BMW", model: "X5", year: 2017 },
];

function sortCarsByYear(carArray: Car[]): Car[] {
  return carArray.sort((a, b) => a.year - b.year);
}

const sortedCars = sortCarsByYear([...cars]); // spread to avoid mutating original
console.log("Cars sorted by year:");
sortedCars.forEach((car) => {
  console.log(`${car.year} ${car.make} ${car.model}`);
});
console.log("\n");

// Problem 5: Find and Modify
console.log("=== Problem 5: Find and Modify Person's Age ===");

interface PersonWithAge {
  name: string;
  age: number;
}

const persons: PersonWithAge[] = [
  { name: "Rashedul", age: 25 },
  { name: "Rajon", age: 30 },
  { name: "Mita", age: 35 },
  { name: "Rajib", age: 28 },
];

function findAndModifyAge(personArray: PersonWithAge[], nameToFind: string, newAge: number): PersonWithAge[] {
  const person = personArray.find((p) => p.name === nameToFind);
  if (person) {
    person.age = newAge;
    console.log(`Updated ${nameToFind}'s age to ${newAge}`);
  } else {
    console.log(`Person named ${nameToFind} not found`);
  }
  return personArray;
}

const updatedPersons = findAndModifyAge(persons, "Bob", 31);
console.log("Updated array:", updatedPersons);
console.log("\n");

// Problem 6: Array Reduction - Sum of Even Numbers
console.log("=== Problem 6: Sum of Even Numbers ===");

const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumOfEvenNumbers(numArray: number[]): number {
  return numArray.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
}

const evenSum = sumOfEvenNumbers(numbers);
console.log("Numbers:", numbers);
console.log("Sum of even numbers:", evenSum);
console.log("\n");

// Problem 7: Leap Year Checker
console.log("=== Problem 7: Leap Year Checker ===");

function isLeapYear(year: number): boolean {
  // A year is a leap year if:
  // 1. It's divisible by 4 AND not divisible by 100
  // OR
  // 2. It's divisible by 400
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  }
  return false;
}

// Test with some years including 2025 (Happy New Year!)
const testYears: number[] = [2024, 2025, 2000, 1900, 2026];
console.log("Leap year test results:");
testYears.forEach((year) => {
  console.log(`${year}: ${isLeapYear(year) ? "Leap Year ✓" : "Not a Leap Year ✗"}`);
});
console.log("\n");
