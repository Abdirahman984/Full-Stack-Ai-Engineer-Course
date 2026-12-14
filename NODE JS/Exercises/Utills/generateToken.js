import jwt from 'jsonwebtoken'

export const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.MONGODB_URL_INCOME_DEV, {
        expiresIn: '90'
    })

}