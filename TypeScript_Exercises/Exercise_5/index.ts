// 1. 🔁 Echo Function with Generics
function each<T>(input: T): T {
    return input
}
const eachString = each("abdirahman")
console.log(eachString)

const eachNumber = each(1000)
console.log(eachNumber)

const eachBoolean = each(false)
console.log(eachBoolean)


// 2. 📦 Generic Interface
interface apiResult<T> {
    stats: string
    data: T
}

const apiString: apiResult<string> = {
    stats: "success",
    data: "ok"
};

console.log(apiString)

const apiObject: apiResult<{ stats: string, data: number }> = {
    stats: "its working",
    data: {
        stats: "success",
        data: 201
    }
}

console.log(apiObject)

// First Element Function
function first<T>(items: T[]) {
    return items[0]

}

const firstNumbers = first ([9,6,5])
console.log(firstNumbers)

const firstString = first (["Hello"])
console.log(firstString)

const firstObject = first ([{name : "farah", id : 100}])
console.log(firstObject)



