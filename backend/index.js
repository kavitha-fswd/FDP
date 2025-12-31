const cors=require('cors');
const express=require('express')
const mdb=require('mongoose');
const Signup=require('./models/signupSchema');
const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
mdb.connect("mongodb://localhost:27017/staffDB")
.then(()=>
{
    console.log("MongoDb Connected Successfully");
}).catch((err)=>{
    console.log("MongoDB connection unsuccessful",err);
})
app.get("/",(req,res)=>{
     res.send("Welcome VCET to Backend server");
});
app.get('/json',(req,res)=>{
     res.json({"name": "Rithu","role": "Student"})
});
app.get('/static',(req,res)=>{
    res.sendFile("D:/kavitha/fronte/index.html");
});
app.post('/signup',async(req,res)=>{
    console.log(req.body);
    const { username,email,password }=req.body;
    console.log(username,email,password);
    const newUser=new Signup({
        username:username,
        email:email,
        password:password
    })
    await newUser.save();
    res.json({"message":"Sign Up successful","isSignup":true});
});
app.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    console.log(email,password);
    const existingUser=await Signup.findOne({email:email});
    if(existingUser)
    {
        if(existingUser.password===password)
        {
            res.json({"message":"Login Successful","isLogin":true})
        }
        else
        {
        res.json({"message":"Invalid Password","isLogin":false});
        }
    }
    else
        {
        res.json({"message":"User Not Found","isLogin":false});
        }
    });
app.listen(3001,()=>{
    console.log("Back end VCET Server started successfully");
})