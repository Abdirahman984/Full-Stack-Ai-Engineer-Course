import User from "../Module/User.js";
import { generateToken } from "../Utills/generateToken.js";

// register 
export const register = async (req, res, next) => {
    let { name, email, password, role } = req.body
    try {
        email = email.toLowerCase();
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email already in use' })

        const newUser = await User.create({ name, email, password, role })
        if (!newUser) return res.status(404).json({ message: "user is not found" })

        console.log("new user info", newUser)
        const token = generateToken(newUser._id)
        console.log("token info", token)
        res.status(201).json({ token })

    } catch (erro) {
        next(erro)
    }
}

// login
export const login = async (req, res, next) => {
    let { email, password } = req.body
    try {
        const loginUser = await User.findOne({ email })
        if (!loginUser || !(await loginUser.comparePassword(password))) return res.status(401).json({ message: "invalid email or password !" })

        console.log("user login info", loginUser)

        const token = generateToken(loginUser._id)
        console.log("token info from the login user", token)
        res.status(201).json({ token })
        
    } catch (erro) {
        next(erro)
    }
}