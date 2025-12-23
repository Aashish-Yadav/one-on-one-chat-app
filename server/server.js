const express = require('express');
const mongoose = require('mongoose');
const http = require('http')
const cors = require('cors')
require('dotenv').config()
const {Server} = require('socket.io');
const app = express();

const server = http.createServer(app)

const io = new Server(server,{
    cors : {
        origin:"*"
    }
})

server.listen(process.env.PORT,() => {
    console.log("port",process.env.PORT);
})

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Database is connected")
})
.catch((error) => {
    console.log(error)
})


