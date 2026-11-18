import express from 'express'
const app = express();
import mongoose from 'mongoose';
import dotenv from 'dotenv'

dotenv.config();

import userRoutes from './Routes/UserRouter.js'
import authRoutes from './Routes/authRouter.js'
import adminRoutes from './Routes/adminRouter.js'
import { errorHandler } from './MiddleWare/errorHandler.js';

app.use(express.json())

app.get('/', (req, res) => {
    res.send("its working !")
})

app.use('/users', userRoutes)
app.use('/auth', authRoutes)
app.use('/admin', adminRoutes)

app.use(errorHandler)

mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log('✅ mongoose is connected successfully !'))
    .catch((erro) => console.log('❌ mongoose is not connected !', erro))

app.listen(3000, () => {
    console.log('✅server is running at //localhost/:3000')
})