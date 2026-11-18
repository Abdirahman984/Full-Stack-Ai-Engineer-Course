import express from 'express'
import { deleted, getUser, getUserInfo, regisetr, upadate } from '../Controllers/userController.js';
const router = express.Router();

router.get('/', getUser)
router.get('/:id', getUserInfo)
router.post('/register', regisetr)
router.put('/update/:id', upadate)
router.delete('/delete/:id', deleted)



export default router