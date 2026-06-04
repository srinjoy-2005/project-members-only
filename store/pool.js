const { Pool } = require("pg");
const dotenv=require('dotenv')

dotenv.config()
// const pool = new Pool({
//     host:'localhost',
//     user:'iamsrinjoy',
//     database:'membersonly',
//     password:'700126',
//     port:5432
// });

const pool = new Pool({
    connectionString : process.env.NEON_CONNECTION
})


module.exports= pool