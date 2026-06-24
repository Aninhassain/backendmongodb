const express = require('express');
const usermodel = require('./usermodel');
const app = express();
app.get('/', function(req,res){
    res.send("Anin ");
    
})
// CRUD operations
app.get('/create', async function(req,res){
    let createduser = await usermodel.create({
        name:"Anin",
        username:"mohdanin",
        email:"anin@gmail.com"
    })
    res.send(createduser);
    
})
app.get('/update', async (req,res) => {
    let updateduser = await usermodel.findOneAndUpdate({
        name:"Anin"},
        {username:"aninhassain"},
        {new:true});
        res.send(updateduser);
    
    
})
app.get('/read', async (req,res) => {
    let readuser = await usermodel.find();
    res.send(readuser);
})
app.get('/delete', async (req,res) => {
    let deleteduser = await usermodel.findOneAndDelete({
       name:"Anin"
    });
    console.log("you are deleted :",deleteduser.name);
    res.send(deleteduser);
})


app.listen(3000, function(err){
    if(err) console.log(err);
    else console.log("server is running on port 3000");
})