const { requiredSigninBody } = require("../types/types");
const { pool } = require("../src/db");
const jwt = require('jsonwebtoken')
const JWT_SECRET = 'SomeRandomString'
async function UserSignin(req, res) {
    const parsedWithSuccess = requiredSigninBody.safeParse(req.body)
    if (!parsedWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedDataWithSuccess.error.issues.map(e => e.message)
        })
    }
    const query1 = `
    SELECT * FROM users WHERE username='${parsedWithSuccess.data.username}' AND password='${parsedWithSuccess.data.password}'`
    const response = await pool.query(query1)
    if (response.rows.length == 0) {
        return res.status(400).json({
            success: false,
            data: "Inavalid Login Credentials!"
        })
    }
    const userId = response.rows[0].id;    
    let token = ''
    token = jwt.sign({
        userId: userId
    }, JWT_SECRET)
     res.status(200).json({
        success: true,
        token: token
    })

}

async function UserSignup(req, res) {
    console.log('in usrr')
    const parsedWithSuccess = requiredSigninBody.safeParse(req.body)
    if (!parsedWithSuccess.success) {
        return res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
    
    const query1 = `
    SELECT * FROM users WHERE username='${parsedWithSuccess.data.username}'`
    const response = await pool.query(query1)
    
    if (response.rows.length == 1) {
        return res.status(400).json({
            success: false,
            data: "User already exists!"
        })
    }

    const query2 = `
    INSERT INTO users (username, password)
    VALUES ('${parsedWithSuccess.data.username}', '${parsedWithSuccess.data.password}')`
    await pool.query(query2)
    res.status(200).json({
        success: true,
        data: "User added successfully!"
    })
}

module.exports = {
    UserSignin,
    UserSignup
};

