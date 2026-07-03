const express = require('express');
const workRouter = require('../routes/routes');
const cors=require('cors')

const path=require('path')
const { fileURLToPath } = require("url");
const app = express();

app.use(express.json());
app.use(cors())
app.use(express.static(path.join(__dirname, '../../frontend')));


app.get('/signup', function(req, res) {
    res.sendFile(path.join(__dirname, '../../frontend/signup.html'));
});
app.get('/signin', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/signin.html"));
})
app.get('/dash', function(req,res){
    res.sendFile(path.join(__dirname, "../../frontend/dashboard_user.html"));
})
app.use('/user', workRouter);
app.listen(3000, () => {
    console.log('Tech Workspace app running at port 3000');
});