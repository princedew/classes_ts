# How Promise Execution Works

JavaScript divides promise behavior into two main parts:

The Executor Function (Synchronous):

The function you pass directly into new Promise((resolve, reject) => { ... }) runs immediately and synchronously during the creation of the promise.

In your code, console.log("2") is right inside this executor, which is why it prints immediately before console.log("3").

# The Handlers / Callbacks (Asynchronous):

Methods like .then(), .catch(), and .finally() are asynchronous.

Even if a promise is already resolved, code inside a .then() block is placed into the microtask queue and runs only after the current synchronous execution stack is completely finished.

# code_1
console.log("1");

new Promise((resolve) => { 
    return resolve(console.log("2"))
}).then(() => { return console.log("3")})

console.log("4");

# code_1
console.log("1");

new Promise((resolve) => { 
    return resolve(console.log("2"))
}).then(() => { return console.log("3")})

console.log("4");
