const express=require("express")
const cors=require("cors")


const app=express()

app.use(cors())

var username="ahamed@gmail.com"
var password=12345

app.use(express.urlencoded({extended:true}))

app.get("/login",function(req,res){
    // console.log(req.query.username)
    if(req.query.username === username && req.query.password == password)
    {
        res.send(true)
    }
    else{
        res.send(false)
    }
    
})

app.listen(5000,function(){
    console.log("Server Started...")
})