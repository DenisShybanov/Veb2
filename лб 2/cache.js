function getGreeting() {

    let lastName = null;
    let lastResult = null;

    return function(name) {

        if (name === lastName) {
            return lastResult;
        }

        lastName = name;
        lastResult = `Hello ${name}`;

        return lastResult;
    };
}

const greet = getGreeting();

console.log(greet("John"));
console.log(greet("John"));



function logCall(callback, ...args) {

    const time = new Date().toLocaleTimeString();

    console.log("Function:", callback.name);
    console.log("Arguments:", args);
    console.log("Time:", time);

    return callback(...args);
}

function multiply(a, b) {
    return a * b;
}

console.log("Result:", logCall(multiply, 5, 6));



function cacheFor10Seconds(fn) {

    let lastTime = 0;
    let lastResult;

    return function(...args) {

        const now = Date.now();

        if (now - lastTime < 10000) {
            return lastResult;
        }

        lastResult = fn(...args);
        lastTime = now;

        return lastResult;
    };
}

function slowFunction(x) {
    console.log("Calculating...");
    return x * 2;
}

const cached = cacheFor10Seconds(slowFunction);

console.log(cached(5));
console.log(cached(5));