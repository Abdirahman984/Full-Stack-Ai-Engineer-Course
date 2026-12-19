"use strict";
var userRole;
(function (userRole) {
    userRole["SUPERADMIN"] = "superAdmin";
    userRole["MODERATOR"] = "moderator";
    userRole["VIEWER"] = "viewer";
})(userRole || (userRole = {}));
function cardEdit(role) {
    if (role === userRole.VIEWER) {
        return false;
    }
    else {
        return true;
    }
}
console.log(cardEdit(userRole.SUPERADMIN));
console.log(cardEdit(userRole.MODERATOR));
console.log(cardEdit(userRole.VIEWER));
const btn = document.querySelector("button");
console.log(btn.disabled = true);
