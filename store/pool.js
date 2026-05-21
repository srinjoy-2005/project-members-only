const { Pool } = require("pg");

const pool = new Pool({
    host:'localhost',
    user:'iamsrinjoy',
    database:'membersonly',
    password:'700126',
    port:5432
});

module.exports= pool