import express from 'express'
import { login, register } from '../Controllers/authControllerExe_3.js';
import { protect } from '../MiddleWare/authMiddleWareExe_3.js';

const router = express.Router();

router.post('/register', register)
router.post('/login', login)
router.get('/profile', protect, (req, res) => {
    console.log("req.user", req.user)
    res.json(req.user)
})

export default router