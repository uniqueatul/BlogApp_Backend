
const express = require('express');
const app = express();

require("dotenv").config( );
const PORT = process.env.PORT || 7000;

// middleWare

app.use(express.json());

const blog = require("./routes/blog")

// mount

app.use("/api/v1", blog);

const connectWithDatabase = require("./config/Database");
connectWithDatabase();

// start the surver

app.listen(PORT, () =>{
    console.log(`app is start at port no ${PORT}`);

});



app.get ('/',(req , res) =>{
    res.send(`<h1>Welcome to my Express Server</h1>`);    


});