import express from 'express';

const app=express();

app.get('/', ()=>{
    console.log("HMS");
})

app.listen(3000, ()=>{
    console.log("server is running on server 3000");
    
})