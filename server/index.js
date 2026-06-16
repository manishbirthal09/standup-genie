import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import session from "express-session";
import passport from './config/passport.js';
import authRoutes from './routes/auth.js';
import mongoose from "mongoose";


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;  

app.use(cors());
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());
app.use('/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI) 
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));


    app.get("/", (req, res) => {
        res.send("Hello, World!");
    });

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });