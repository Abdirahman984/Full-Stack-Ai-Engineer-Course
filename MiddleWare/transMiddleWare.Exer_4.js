import User from '../Module/UserTransaction.js'
import jwt from 'jsonwebtoken'

export const protect = async (req, res, next) => {
    const token = headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({ message: "token is not provided" })

    try {
        const decode = await jwt.verify(token, process.env.MONGODB_URL_INCOME)
        req.user = await User.findById(decode.id)
        next();
    }
    catch (erro) {
        res.status(401).json({ message: 'Invalid or expired token', erro });
    }
}