import express from 'express'
import { login, register } from '../Controllers/authController.js';
import { protect } from '../MiddleWare/authMiddleWare.js';

const router = express.Router();

router.post('/register', register)
router.post('/login', login)
router.get('/profile', protect, (req, res) => {
    console.log("req.user", req.user)
    res.json(req.user)
})

export default router