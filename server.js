require("dotenv").config();
const express=require("express");
const app=express();
require("./config/db");
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("TODO api is running");
});
const port=process.env.port || 3000;
app.listen(port,()=>{
    console.log(`Server Running on Port ${port}`);
});

const authRoutes=require("./routes/authRoutes");
app.use("/api/auth",authRoutes);

const todoRoutes=require("./routes/todoRoutes");
app.use("/api/todos",todoRoutes);

const requestLogger = require("./middleware/requestLogger");
app.use(requestLogger);

// const loggerMiddleware = require("./middleware/LoggerMiddleware");
// app.use(loggerMiddleware);

const errorHandler =require("./middleware/errorMiddleware");
app.use(errorHandler);

const adminRoutes =require("./routes/adminRoutes");
app.use("/api/admin",adminRoutes);