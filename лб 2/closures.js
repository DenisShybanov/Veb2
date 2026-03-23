function createCounter() {

    let value = 0;

    return {
        increment() {
            value++;
        },
        getValue() {
            return value;
        }
    };
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log("Counter:", counter.getValue());


function add(a) {
    return function(b) {
        return a + b;
    };
}

console.log("Add:", add(5)(10));



function createChecker(array) {

    return function(text) {
        return array.includes(text);
    };
}

const fruits = ["apple", "banana", "orange"];
const checkFruit = createChecker(fruits);

console.log("Exists:", checkFruit("banana"));
console.log("Exists:", checkFruit("grape"));



function capitalizeProperty(arr, prop) {

    return arr.map(obj => ({
        ...obj,
        [prop]: obj[prop].toUpperCase()
    }));
}

const users = [
    { name: "john", city: "boston" },
    { name: "anna", city: "chicago" }
];

console.log(capitalizeProperty(users, "name"));