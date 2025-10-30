
require("dotenv").config();
const express = require('express');
const connectMongoDB = require("./db/db");
const authRouter = require('./routes/auth-route');
const homeRouter = require('./routes/home-rute');
const adminRouter = require('./routes/admin-route');
const imageRouter = require('./routes/image-route');
const app = express();

// middlewears
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/home/", homeRouter);
app.use("/api/admin/", adminRouter);
app.use("/api/image/", imageRouter);

connectMongoDB();

app.get("/", (req, res)=>{
    res.send("this is home page");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});


