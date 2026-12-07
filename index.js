const express = require("express")
const jwt = require("jsonwebtoken")
require("dotenv").config()

const app = express(); 

app.use(express.json())

const port = 3000;
const users = [{id:1, username:'lucas', password:1234}]

function authtoken(req,res, next){
    const authHeader = req.headers["authorization"]
    const token = authHeader?.split(' ')[1]
    
    if(!token) return res.sendStatus(401)
    
    jwt.verify(token, process.env.JWT_SECRET, (err, user)=>{
        if (err) return res.sendStatus(401)

        req.user = user
        next();
    })
}

app.post("/login" , (req,res)=>{
    const {username, password} = req.body
    const user = users.find(u=> u.username == username && u.password == password)


    if(!user) return res.status(401).json({message: "User inválido" })
        
        
    const token = jwt.sign({ id:user.id }, process.env.JWT_SECRET, {expiresIn: '1h'})
    res.json({token})
})

app.get("/protegida", authtoken, (req,res)=>{
    res.json({message: "voce acessou uma rota protegida"})
})

app.get("/compras", authtoken, (req,res)=>{
    res.json({message: "Essas são as suas compras: TATATA"})
})

app.get("/EmissãoNF", authtoken, (req,res)=>{
    res.json({message: "EmissãoNF"})
})

app.listen(port, ()=>console.log("servidor rodando"))