import User from "../Module/UserInfo.js";
import jwt from 'jsonwebtoken'

export const protect = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
    console.log('auth header:', req.headers.authorization)
    if (!token) return res.status(401).json({ message: "token is not provided" })

    try {
        const decode = await jwt.verify(token, process.env.JWT_SECRET)
        req.user = await User.findById(decode.id).select('-password')
        next();
    }
    catch (erro) {
        res.status(401).json({ message: 'Invalid or expired token', erro });
    }
}
