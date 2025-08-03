import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors';
import UserRoute from "./routes/UserRoute.js";


const app = express();
mongoose.connect("mongodb://localhost:27017/crud",{
     useNewUrlParser : true,
     useUnifiedTopology : true
});

const db = mongoose.connection;
db.on("error", (error)=> console.log(error));
db.once("open", ()=> console.log("Dtabase Connected"));

app.use(cors());
app.use(express.json());
app.use(UserRoute);

//app.get("/" , (req, res) => {
//    res.send("hello world!");
//})

app.listen(5000, ()=> console.log("server is running.."));