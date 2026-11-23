import User from "../Module/User.js";

// get all user 
export const getUser = async (req, res, next) => {
    try {
        const users = await User.find(req.body)
        res.json(users)
    } catch (erro) {
        next(erro)
    }

}

// get one user
export const getUserInfo = async (req, res, next) => {

    try {
        const userInfo = await User.findById(req.params.id)
        if (!userInfo) return res.status(401).json({ message: 'user is not found' })
        res.json(userInfo)
    } catch (erro) {
        next(erro)
    }

}

// register user 
export const regisetr = async (req, res, next) => {
    let { name, email, password, role } = req.body

    try {
        email = email.toLowerCase();
        const userExist = await User.findOne({ email })
        if (userExist) return res.status(404).json({ message: "email have already been taken" })

        const newUser = await User.create({ name, email, password, role })
        res.status(201).json(newUser)

        console.log("new user info", newUser)

    } catch (erro) {
        next(erro)
    }
}

// update user
export const upadate = async (req, res, next) => {
    let { id } = req.params
    try {
        const updateUser = await User.findByIdAndUpdate(id, req.body, { new: true })
        if (!updateUser) return res.status(404).json({ message: "user is not found" })
        res.json(updateUser)
    } catch (erro) {
        next(erro)
    }
}

// delete user
export const deleted = async (req, res, next) => {
    const { id } = req.params
    try {
        const deletedUser = await User.findByIdAndDelete(id)
        if (!deletedUser) return res.status(404).json({ message: "user you want delete is not found" })
        res.json(deletedUser)
    } catch (erro) {
        next(erro)
    }
}





