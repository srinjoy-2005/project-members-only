const router = require('express').Router()
const db = require('../store/queries.js')

router.post('/', async (req, res, next) => {
    try {
        if (!req.user) {
            return res.redirect('/log-in');
        }

        const messageText = req.body.messageText?.trim();

        if (!messageText) {
            return res.redirect('/');
        }

        await db.createMessage({
            username: req.user.username,
            messageText
        });

        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

router.post('/delete', async (req, res, next) => {
    try {
        if (!req.user || req.user.membership !== 2) {
            return res.status(403).send('Forbidden');
        }

        await db.deleteMessage({
            username: req.body.username,
            createdAt: req.body.createdAt
        });
        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

module.exports = router
