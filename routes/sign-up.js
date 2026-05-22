const express = require('express')
const router = express.Router()
const bcrypt=require('bcryptjs')

const salt=10;
const CODE = 123456

async function generateHash(password,salt=10) {
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log('hashed',hashedPassword); 
}

router.get('/',(req,res)=>{
    res.render('sign-up')
})

router.post('/',(req,res)=>{
    const body = req.body;
    console.log(body);

    const {username,fullname,password,confirmPassword,memcode}=body;

    //Validation
    //will keep modular

    
    const hashedPassword=generateHash(password,salt)
    res.redirect('/')
})

module.exports=router;