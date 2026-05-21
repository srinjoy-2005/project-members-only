const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const { log } = require("node:console");
const LocalStrategy = require('passport-local').Strategy;
const bcrypt=require('bcryptjs')


PORT  = process.env.port || 6969

//TODO
//SIGN UP
//FORM VSLIDATION
// LOGIN
//LOGGED IN USERS CAN CREATE MSGS

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine' , 'ejs');


app.get("/", (req, res) => {
  res.render("index")
});


app.listen(PORT,(err)=>{
    if (err){
        throw err;
    }
    console.log('App listening on port ', PORT);
    
})
