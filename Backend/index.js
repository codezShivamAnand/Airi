const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cookieParser = require("cookie-parser");
const cors = require('cors');
const authRouter = require("./src/routes/authRoutes");
const userRouter = require("./src/routes/userRoutes");

const geminiResponse = require("./src/config/gemini");

const app = express();
const connectDB = require("./src/config/db")
const port = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

app.get("/", async(req,res)=>{
    let {prompt} = req.query;
    let data = await geminiResponse({prompt});
    res.json(data);
});

app.listen(port, ()=>{
    connectDB();
    console.log("server started at",`${port}`);
})
