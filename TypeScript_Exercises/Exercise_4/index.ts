interface user {
userName : string
email? : string 
password : string
}

function login (user : user) : void {
console.log(`welcome back ${user.userName}`)
console.log(`password ${user.password}`)
console.log(`user email ${user.email}`)
}

login({
    userName : "abdirahman",
    password : "123456",
    email : "abdirahmanali@gmail.com"
})


interface secretId {
    readonly isbn : string,
    title : string
}

const sec : secretId = {
    isbn : "123456",
    title : "success is a journey"
}

sec.title = "happy day"

console.log(sec)