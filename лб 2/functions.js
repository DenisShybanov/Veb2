
function average(...numbers) {
    const sum = numbers.reduce((a, b) => a + b, 0);
    return sum / numbers.length;
}

console.log("Average:", average(10, 20, 30, 40));



function values(f, low, high) {
    const result = [];

    for (let i = low; i <= high; i++) {
        result.push(f(i));
    }

    return result;
}

const square = x => x * x;

console.log("Values:", values(square, 1, 5));