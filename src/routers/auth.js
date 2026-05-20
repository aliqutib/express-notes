import express from "express";
import { v4 } from "uuid";
const auth = express.Router();

let users = []
let id = 0;

//READ ALL
auth.get('/getusers', (req, res)=>{
    try {
        res.send(users);
    }
    catch (err) {
        res.status(500).send(err);
    }
})

//READ BY ID PARAM
auth.get('/getuser/:id', (req, res)=>{

    const user = users.find((user)=> user.id === parseInt(req.params.id));
    console.log(req.params.id);
    console.log(user);
    
    res.send(user);
})

//CREATE
auth.post('/save-user', (req, res)=> {

    
    console.log(req.body);
    const {name, email} = req.body;
    const user = {id: v4(), name, email}
    id++;

    users.push(user);
    
    res.status(200).send("User Added Sucessfully")
})

//DELETE
auth.delete('/delete', (req, res)=>{

    const {email} = req.body;

    users = users.filter((user) => user.email !== email)

    res.send(200).send("User deleted Successfully");
})

//UPDATE
auth.put('/update', (req, res)=>{

    const {name, email} = req.body

    users = users.map((user)=> {
        if (email===user.email)
            return {...user, name}
    })

    res.status(200).send("Use updated");
})

export default auth;