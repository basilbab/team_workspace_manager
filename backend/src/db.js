const { Pool } = require("pg");

const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_ahPrs4Lie1cQ@ep-wandering-feather-ad1ip27s-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
});

module.exports = {
    pool
};