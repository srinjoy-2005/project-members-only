const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const signUpRoute=require('./routes/sign-up.js')
const loginRoute  = require('./routes/login.js')


PORT  = process.env.PORT || 6969

//TODO
// SIGN UP - done
//FORM VSLIDATION and bcrypt - done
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

//express-session loaded
// it is a dependency for passport setup
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: {
      maxAge: 1e9-1
    }
}))

//globally load passport js
//concerns separated!
const initializePassport = require('./helpers/passport-util.js');
initializePassport(passport);
// app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  if (req.user) console.log('logged in', req.user);
  else console.log('no user logged in');
  
  
  res.render("index")
});

app.use('/sign-up', signUpRoute);

app.use('/log-in', loginRoute);

app.get('/log-out',(req,res,next)=>{
    req.logout((err)=>{
        if (err) {
            return next(err);
        }

        console.log('Logged Out');
        res.redirect('/');
    })
    
})

app.all('{*splat}',(req,res)=>{
    res.status(404).send('Bad route')
})
app.listen(PORT,(err)=>{
    if (err){
        throw err;
    }
    console.log('App listening on port', PORT);
    
})
