"use strict";
function login(user) {
    console.log(`welcome back ${user.userName}`);
    console.log(`password ${user.password}`);
    console.log(`user email ${user.email}`);
}
login({
    userName: "abdirahman",
    password: "123456",
    email: "abdirahmanali@gmail.com"
});
const sec = {
    isbn: "123456",
    title: "success is a journey"
};
sec.title = "happy day";
console.log(sec);
