const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/welcome", (req, res) => {

const username = req.query.username;

res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Welcome</title>

<style>

body{
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #a8ff78, #78ffd6);
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    margin:0;
}

.card{
    background: #f0fff4;
    padding:35px;
    border-radius:12px;
    box-shadow:0 10px 20px rgba(0,0,0,0.15);
    text-align:center;
    width:320px;
}

h2{
    margin-bottom:20px;
    color:#2c3e50;
}

button{
    margin-top:20px;
    padding:12px;
    width:100%;
    border:none;
    background:#27ae60;
    color:white;
    border-radius:6px;
    cursor:pointer;
    font-size:16px;
}

button:hover{
    background:#1e8449;
    transition: 0.3s;
}

</style>
</head>

<body>

<div class="card">
<h2>Welcome ${username}</h2>

<button onclick="window.location.href='/'">
Go Back
</button>

</div>

</body>
</html>
`);
});

app.listen(3001, () => {
console.log("Server running on http://localhost:3001");
});