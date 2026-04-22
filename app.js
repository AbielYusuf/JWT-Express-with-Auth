import express from 'express';
import userRouter from './routes/userRoute.js';
import authRouter from './routes/authRoute.js';

const app = express();
const port = 6767;

app.use(express.json());

app.use("/api/login", authRouter);
app.use("/api/users", userRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


