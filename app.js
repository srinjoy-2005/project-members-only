const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");

const indexRoute = require('./routes/index.js')
const signUpRoute=require('./routes/sign-up.js')
const loginRoute  = require('./routes/login.js')
const messagesRoute = require('./routes/messages.js')


PORT  = process.env.PORT || 6969

//TODO
// SIGN UP - done
//FORM VSLIDATION and bcrypt - done
// LOGIN -done
// DIVIDE INDEX ROUTE INTO 3 PARTS - NO LOGIN, LOGIN, LOGIN WITH MEMBER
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


// //todo: move to separate handler
// const db = require('./store/queries.js')
// app.get("/", async (req, res) => {
//   if (req.user) console.log('logged in', req.user);
//   else console.log('no user logged in');
  
//   const messages = await     db.findAllMessages();
//   res.render("index",{messages:messages})
// });


app.use('/', indexRoute);

app.use('/sign-up', signUpRoute);

app.use('/log-in', loginRoute);

app.use('/messages', messagesRoute);

app.get('/log-out',(req,res,next)=>{
    req.logout((err)=>{
        if (err) {
            return next(err);
        }

        // console.log('Logged Out');
        res.redirect('/');
    })
})

app.all('{*splat}',(req,res)=>{
    res.status(404).render('error', {
        status: 404,
        message: 'Page not found'
    });
})

//error handler for server/db errors
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).render('error', {
        status: 500,
        message: 'Something went wrong'
    });
});

app.listen(PORT,(err)=>{
    if (err){
        throw err;
    }
    console.log('App listening on port', ':', PORT);
    console.log('App listening on port', ':', PORT);
    
})
