import express from 'express'
const app = express();

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '../Utills/swagger.js';

import mongoose from 'mongoose';
import helmet from 'helmet';
import { limiter } from '../MiddleWare/rateLimit.js';
import dotenv from 'dotenv'
dotenv.config();

import authRouter from '../Routes/autheRouterExer_4.js'
import transactionRouter from '../Routes/transactionRouter.js'
import uploadRouter from '../Routes/uploadRouter.js'

import { errorHandler } from '../MiddleWare/errorHandlerExer_4.js';

app.use(express.json());

app.set('trust proxy', 1)

app.use(helmet());
app.use(limiter);
app.use(express.json());

app.get('/', (req, res) => {
    res.json("its working")
})

app.use('/auth', authRouter)
app.use('/transactions', transactionRouter)
app.use('/upload', uploadRouter)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
console.log('Swagger paths:', Object.keys(swaggerSpec.paths || {}));

app.use(errorHandler)

mongoose.connect(process.env.NODE_ENV == 'development' ? process.env.MONGODB_URL_INCOME_DEV : process.env.MONGODB_URL_INCOME_PRO)
    .then(() => console.log("✅ mongodb is connected successfully"))
    .catch((err) => console.log("❌ mongoDb is not connected", err))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log('✅ server is running http//localhost/:3000')
})