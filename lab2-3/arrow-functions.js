// Regular function
function sayHello() {
    return "Hello, world!";
}

// arrow function
const sayHelloArrow = () => {
    return "Hello, world";
}

// Regular function
const double = (x) => {
    return x * 2;
}

// Regular function
const add = (x, y) => {
    return x + y;
}

// Regular function
const person = {
    name: "Alice",
    sayHi: () => {
        return "Hi, " + this.name + "!";
    }
};


// callback funtions
const numbers = [1, 2, 3, 4, 5];

const doubled = [];
numbers.forEach(num => {
  doubled.push(num * 2);
});

console.log(doubled)



