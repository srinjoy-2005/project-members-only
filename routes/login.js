const passport = require('passport');

const router = require('express').Router();

router.get('/',(req,res)=>{
    //serve login form
    res.render('login')
})

router.post('/',
    passport.authenticate('local', )
)
