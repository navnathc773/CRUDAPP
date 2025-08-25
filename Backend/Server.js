import express from "express";
import cors from "cors";
import {authAllData, authDelete, authEdit, authLogin, authRegister, authUpdate } from "./controller/auth.controller.js";
const app=express();

const PORT=3000;

const corsoptions={
    origin:"http://localhost:5173",
    method:"GET,POST,PUT,DELETE,PATCH,HEAD",
}

app.use(cors(corsoptions));

app.use(express.json());

app.use('/api/register/',authRegister);

app.use('/api/login/',authLogin);

app.use('/api/logo/',authAllData);

app.use('/api/delete/',authDelete);

app.use('/api/edit',authEdit);

app.use('/api/update',authUpdate);



// app.use('/api/fetchone/',authFetch);

app.listen(PORT,()=>{
    console.log(`Server is listening on PORT ${PORT}`);
})