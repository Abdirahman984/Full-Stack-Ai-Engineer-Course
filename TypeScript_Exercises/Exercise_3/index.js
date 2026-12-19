"use strict";
// Convert this to TypeScript:
function fullName(first, last) {
    return first + " " + last;
}
fullName("abdirahman", "ali");
const register = (userName, isAdmin, language = "en") => {
    console.log(register("abdi", false, "so"));
};
function averageScore(...numbers) {
    return numbers.reduce((x, y) => x + y, 0);
}
averageScore(20, 30, 40, 50);
