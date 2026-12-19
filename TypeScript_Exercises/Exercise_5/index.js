"use strict";
// 1. 🔁 Echo Function with Generics
function each(input) {
    return input;
}
const eachString = each("abdirahman");
console.log(eachString);
const eachNumber = each(1000);
console.log(eachNumber);
const eachBoolean = each(false);
console.log(eachBoolean);
const apiString = {
    stats: "success",
    data: "ok"
};
console.log(apiString);
const apiObject = {
    stats: "its working",
    data: {
        stats: "success",
        data: 201
    }
};
console.log(apiObject);
// First Element Function
function first(items) {
    return items[0];
}
const firstNumbers = first([9, 6, 5]);
console.log(firstNumbers);
const firstString = first(["Hello"]);
console.log(firstString);
const firstObject = first([{ name: "farah", id: 100 }]);
console.log(firstObject);
