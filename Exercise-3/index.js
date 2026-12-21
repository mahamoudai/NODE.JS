import express from 'express'
const app = express();
const PORT = process.env.PORT || 3000;

import adminRoutes from './routes/admin.js'
import authRoutes from './routes/auth.js'

import dotenv from 'dotenv'
dotenv.config();
import cors from 'cors'
import morgan  from 'morgan';
import mongoose from 'mongoose';


app.use(express.json());
app.use(morgan('combined'))
app.use(cors(
    {
        origin:["http://localhost:5173/", "tajir.com"]
    }
))

//diiwaan galinta routes ka
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);



// nect to mongoose

mongoose.connect(process.env.MONGO_URI)
.then(() =>console.log("✅ mongodb connected locally"))
.catch((err) =>("❌ connection err"))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
