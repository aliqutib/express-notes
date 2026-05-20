import express from "express";
import auth from "./routers/auth.js";

const app = express();

app.use(express.json());
app.use('/', auth);

app.listen(5000, ()=>{
    console.log("App is running");
});