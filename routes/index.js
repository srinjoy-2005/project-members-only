const router = require('express').Router()

const db  = require('../store/queries.js')

router.get('/',async (req,res,next)=>{
    try {
        //logged in verified
        const messages = await db.findAllMessages();
        const user = req.user || null;
        const isMember = user && user.membership >= 1;
        const isAdmin = user && user.membership === 2;

        res.render('index', {
            messages,
            user,
            isMember,
            isAdmin
        });
    } catch (err) {
        next(err);
    }
})

module.exports = router;
