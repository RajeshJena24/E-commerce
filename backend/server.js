import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './lib/db.js';
import UserValidation from './routes/userRoute.js'
import ProductInfo from './routes/productRoute.js'
import cors from 'cors'
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
app.use(cookieParser());
app.use(express.json())


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/user",UserValidation);
app.use("/product",ProductInfo);

const PORT = process.env.PORT || 5000

app.listen(PORT,()=> {
    connectDB();
    console.log(`App is on Port ${PORT}`)
})