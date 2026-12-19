import express from 'express'
import { protect } from '../MiddleWare/authMiddleWareExe_3.js';
import { authorize } from '../MiddleWare/athorizeExe_3.js';

const router = express.Router();

router.get('/dashboard', protect, authorize ('admin'), (req, res) => {
    console.log("req.user", req.user)
    res.json({
        message: `welcome to the admin dashboard ${req.user.name}`
    })
})

export default router