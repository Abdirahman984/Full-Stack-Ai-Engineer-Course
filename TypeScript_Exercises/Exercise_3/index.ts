// Convert this to TypeScript:
function fullName(first : string, last : string) : string {
    return first + " " + last;
}

fullName("abdirahman", "ali")


const register = (userName: string, isAdmin?: boolean, language: string = "en") => {
console.log(register("abdi", false, "so"))
}

function averageScore (...numbers : number[]) {
return numbers.reduce((x, y) => x + y, 0)
}

averageScore(20, 30, 40, 50)
