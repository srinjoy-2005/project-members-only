const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const { log } = require("node:console");
const LocalStrategy = require('passport-local').Strategy;
const bcrypt=require('bcryptjs')
const signUpRoute=require('./routes/sign-up.js')


PORT  = process.env.port || 6969

//TODO
// SIGN UP - done
//FORM VSLIDATION and bcrypt
// LOGIN
//LOGGED IN USERS CAN CREATE MSGS

const app = express();

//views path
app.set('views', path.join(__dirname, 'views'));
app.set('view engine' , 'ejs');

//assets path
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({extended:true}))

app.get("/", (req, res) => {
  res.render("index")
});

app.use('/sign-up', signUpRoute);

app.get('/log-out',()=>{
    console.log('Logged Out');
    
})

app.all('{*splat}',(req,res)=>{
    res.status(404).send('Bad route')
})
app.listen(PORT,(err)=>{
    if (err){
        throw err;
    }
    console.log('App listening on port ', PORT);
    
})
