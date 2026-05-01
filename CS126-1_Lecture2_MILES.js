const myName = "Mark";
const greet = (name) => {
    return `Hello there, ${name}! I'm ${myName}, we're in Liamson Integrated School`;
};
const schoolmates = ["Nicole", "Cathy", "Ridel", "Louise", "Sofia"];
schoolmates.map(name => greet(name));

console.log(schoolmates.map(name => greet(name)));