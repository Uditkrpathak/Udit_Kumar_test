import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { dbConnect } from './config/db.js'
import authRouter from './routes/authRoutes.js'
import blogRouter from './routes/blogRoutes.js'

const app = express()
dotenv.config()

dbConnect();

const PORT = process.env.PORT || 6000



app.use(cors())
app.use(express.json())

app.get('', (req, res) => {
    res.send("api is running")
})

app.use('/api', authRouter);
app.use('/api', blogRouter);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);

})