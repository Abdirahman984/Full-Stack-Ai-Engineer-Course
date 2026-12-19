enum userRole {
    SUPERADMIN = "superAdmin",
    MODERATOR = "moderator",
    VIEWER = "viewer"
}

function cardEdit (role : userRole) {
    if(role === userRole.VIEWER){
        return false
    } else {
        return true
    }
}

console.log(cardEdit(userRole.SUPERADMIN))
console.log(cardEdit(userRole.MODERATOR))
console.log(cardEdit(userRole.VIEWER))

const btn = document.querySelector("button") as HTMLButtonElement;
console.log(btn.disabled = true);

